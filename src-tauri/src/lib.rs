// Primo: definisce la macro `tr!` per i moduli che seguono.
#[macro_use]
mod i18n;
mod avatar;
mod blocklist;
mod carddav;
#[cfg(all(debug_assertions, feature = "bridge"))]
mod bridge;
mod code;
mod confirm;
mod contacts;
mod desktop_extras;
mod message_ops;
mod crypt;
mod desktop;
mod extras;
mod html;
mod invite;
mod link;
mod oauth;
mod pgp;
mod demo;
mod external;
mod updater;
mod save_as;
mod sender_check;
mod local;
mod mail;
mod mcp;
mod outbox;
mod photo;
mod vcard_edit;
mod pop3;
mod profile;
mod startup;
mod store;
mod smtp_limit;
mod spelling;
mod words;
mod sync;
mod tray;
mod unsubscribe;
mod utf7;

use std::collections::HashMap;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};

use base64::engine::general_purpose::STANDARD as BASE64;
use base64::Engine;

use serde::{Deserialize, Serialize};
use tauri::async_runtime::JoinHandle;
use tauri::{AppHandle, Emitter, Manager, State};
use tokio::sync::{Mutex as AsyncMutex, OwnedMutexGuard};

use store::Store;
use sync::{Creds, Delta};

/// Archivio locale, un turno per account e le connessioni in ascolto.
struct MailState {
    store: Store,
    locks: Mutex<HashMap<String, Arc<AsyncMutex<()>>>>,
    watchers: Mutex<HashMap<String, JoinHandle<()>>>,
    /// Perché l'archivio su disco non è disponibile, da mostrare all'avvio.
    warning: Option<String>,
    /// Distingue i messaggi accodati nello stesso millisecondo.
    counter: AtomicU64,
}

impl MailState {
    /// Il messaggio intero, dall'archivio locale o dal server.
    async fn raw(&self, account: &AccountRef, id: &str) -> Result<Vec<u8>, String> {
        let _turn = self.turn(&account.account_id).await;
        if account.is_pop() {
            return local::raw(&self.store, id);
        }
        let secret = account.secret().await?;
        sync::fetch_raw(&account.creds(&secret), &self.store, id).await
    }

    /// Scaricamento e modifiche dello stesso account non si sovrappongono.
    async fn turn(&self, account_id: &str) -> OwnedMutexGuard<()> {
        let lock = self
            .locks
            .lock()
            .unwrap_or_else(|p| p.into_inner())
            .entry(account_id.to_string())
            .or_default()
            .clone();
        lock.lock_owned().await
    }

    fn unwatch(&self, account_id: &str) {
        if let Some(task) = self.watchers.lock().unwrap_or_else(|p| p.into_inner()).remove(account_id) {
            task.abort();
        }
    }
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub(crate) struct AccountRef {
    account_id: String,
    incoming: mail::Endpoint,
    username: String,
    /// "pop" per gli account POP; assente vuol dire IMAP.
    #[serde(default)]
    protocol: Option<String>,
    /// Solo POP: quando togliere i messaggi dal server.
    #[serde(default)]
    remove_after: Option<String>,
    /// "oauth2" per l'accesso con token; assente vuol dire password.
    #[serde(default)]
    auth: Option<String>,
}

impl AccountRef {
    fn is_pop(&self) -> bool {
        self.protocol.as_deref() == Some("pop")
    }

    fn is_oauth(&self) -> bool {
        self.auth.as_deref() == Some("oauth2")
    }

    /// La password dal keyring, oppure un token di accesso valido, per il server in entrata.
    async fn secret(&self) -> Result<String, String> {
        self.secret_for(None).await
    }

    /// Come `secret`, quando serve anche per spedire.
    async fn secret_for(&self, outgoing: Option<&mail::Endpoint>) -> Result<String, String> {
        let incoming = self.incoming.host.as_str();
        let outgoing = outgoing.map(|e| e.host.as_str());
        if self.is_oauth() {
            let hosts: Vec<&str> = [Some(incoming), outgoing].into_iter().flatten().collect();
            oauth::access_token(&self.account_id, &hosts).await
        } else {
            mail::password_for(&self.account_id, Some(incoming), outgoing)
        }
    }

    fn creds<'a>(&'a self, password: &'a str) -> Creds<'a> {
        Creds {
            account_id: &self.account_id,
            ep: &self.incoming,
            username: &self.username,
            password,
            oauth: self.is_oauth(),
        }
    }
}

fn emit(app: &AppHandle) -> impl Fn(Delta) + Send + Sync + '_ {
    move |delta| {
        let _ = app.emit("mail-delta", delta);
    }
}

#[tauri::command]
async fn mail_test_connection(
    incoming: mail::Endpoint,
    outgoing: mail::Endpoint,
    username: String,
    password: String,
    protocol: Option<String>,
    auth: Option<String>,
    account_id: Option<String>,
) -> Result<(), String> {
    let oauth = auth.as_deref() == Some("oauth2");
    let password = match &account_id {
        Some(id) if oauth => oauth::access_token(id, &[&incoming.host, &outgoing.host]).await?,
        _ => password,
    };
    if protocol.as_deref() == Some("pop") {
        if oauth {
            return Err(tr!("lib.oauth2_is_available_with_imap_only").into());
        }
        pop3::test(&incoming, &username, &password).await?;
    } else {
        mail::test_imap(&incoming, &username, &password, oauth).await?;
    }
    mail::test_smtp(&outgoing, &username, &password, oauth).await
}

#[tauri::command]
async fn mail_store_password(
    account_id: String,
    password: String,
    incoming: String,
    outgoing: Option<String>,
) -> Result<(), String> {
    // Le voci con ":" sono dei token OAuth2: non si scrivono da qui.
    if account_id.contains(':') {
        return Err(tr!("lib.invalid_account").into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        mail::seal_password(&account_id, &password, &incoming, outgoing.as_deref())
    })
        .await
        .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn mail_forget_password(state: State<'_, MailState>, account_id: String) -> Result<(), String> {
    // Tra le voci con ":" c'è la chiave dell'archivio.
    if account_id.contains(':') {
        return Err(tr!("lib.invalid_account").into());
    }
    state.unwatch(&account_id);
    // Si aspetta lo scaricamento in corso, che altrimenti riscriverebbe la copia locale.
    let _turn = state.turn(&account_id).await;
    state.store.forget_account(&account_id)?;
    oauth::forget(&account_id);
    tauri::async_runtime::spawn_blocking(move || mail::forget_password(&account_id))
        .await
        .map_err(|e| e.to_string())?
}

/// Con XWayland l'app sa dove si trova la finestra, e quindi se sopra c'è posto per la barra
/// a comparsa; con Wayland non può saperlo.
#[cfg(target_os = "linux")]
fn prefer_movable_window() {
    let data = std::env::var_os("XDG_DATA_HOME")
        .map(std::path::PathBuf::from)
        .or_else(|| std::env::var_os("HOME").map(|home| std::path::Path::new(&home).join(".local/share")));
    let hover_menu = data
        .and_then(|dir| std::fs::read(dir.join("com.loris.mail-linux/profile.json")).ok())
        .and_then(|bytes| serde_json::from_slice::<serde_json::Value>(&bytes).ok())
        .is_some_and(|profile| profile["profile"]["settings"]["menuBar"] == "hover");
    if hover_menu {
        gtk::gdk::set_allowed_backends("x11,wayland");
    }
}

/// La barra a comparsa vive in una striscia invisibile sopra la finestra, così per mostrarla
/// non si sposta né si ridimensiona nulla. Il sistema non la conta come parte della finestra
/// (affiancamento, ingrandimento) e, finché la barra è chiusa, i clic la attraversano.
/// `height` è in pixel fisici; restituisce se la striscia è attiva.
#[tauri::command]
fn menu_strip(window: tauri::WebviewWindow, height: f64, open: bool) -> Result<bool, String> {
    #[cfg(target_os = "linux")]
    {
        use gtk::prelude::*;
        let frame = window.gtk_window().map_err(|err| err.to_string())?;
        let Some(surface) = frame.window() else { return Ok(false) };
        // Ingrandita o a tutto schermo non c'è un «sopra»: niente striscia.
        let full = frame.is_maximized() || surface.state().contains(gtk::gdk::WindowState::FULLSCREEN);
        let strip = if full { 0 } else { (height / f64::from(frame.scale_factor())).round() as i32 };
        surface.set_shadow_width(0, 0, strip, 0);
        let below = gtk::cairo::Region::create_rectangle(&gtk::cairo::RectangleInt::new(0, strip, 32767, 32767));
        frame.input_shape_combine_region((strip > 0 && !open).then_some(&below));
        Ok(strip > 0)
    }
    #[cfg(not(target_os = "linux"))]
    {
        let _ = (window, height, open);
        Ok(false)
    }
}

#[tauri::command]
fn mail_store_warning(state: State<'_, MailState>) -> Option<String> {
    state.warning.clone()
}

/// Rubrica, firme, regole e simili stanno nell'archivio cifrato, non nel file del profilo.
#[tauri::command]
fn private_load(state: State<'_, MailState>) -> Result<Option<String>, String> {
    state.store.private_data()
}

#[tauri::command]
/// `false` se si lavora in memoria: la pagina deve conservare i dati altrove.
fn private_save(state: State<'_, MailState>, json: String) -> Result<bool, String> {
    state.store.set_private_data(json)?;
    Ok(state.store.is_persistent())
}

/// La copia locale, senza contattare il server.
#[tauri::command]
async fn mail_load(state: State<'_, MailState>, account_id: String) -> Result<Delta, String> {
    Ok(Delta {
        upserted: state.store.messages(&account_id)?,
        folders: Some(state.store.folders(&account_id)?),
        ..Delta::new(&account_id)
    })
}

/// Le novità arrivano come eventi `mail-delta`, man mano che vengono scaricate.
#[tauri::command]
async fn mail_sync(app: AppHandle, state: State<'_, MailState>, account: AccountRef) -> Result<(), String> {
    let _turn = state.turn(&account.account_id).await;
    let password = account.secret().await?;
    let creds = account.creds(&password);
    if account.is_pop() {
        let removal = pop3::Removal::parse(account.remove_after.as_deref());
        pop3::sync(&creds, &state.store, removal, &emit(&app)).await
    } else {
        sync::sync_account(&creds, &state.store, &emit(&app)).await
    }
}

#[tauri::command]
async fn mail_set_flags(
    state: State<'_, MailState>,
    account: AccountRef,
    ids: Vec<String>,
    seen: Option<bool>,
    flagged: Option<bool>,
) -> Result<Delta, String> {
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        return local::set_flags(&state.store, &account.account_id, &ids, seen, flagged);
    }
    let password = account.secret().await?;
    sync::set_flags(&account.creds(&password), &state.store, &ids, seen, flagged).await
}

#[tauri::command]
async fn mail_transfer(
    state: State<'_, MailState>,
    account: AccountRef,
    ids: Vec<String>,
    mailbox: String,
    copy: bool,
) -> Result<Delta, String> {
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        return local::transfer(&state.store, &account.account_id, &ids, &mailbox, copy);
    }
    let password = account.secret().await?;
    sync::transfer(&account.creds(&password), &state.store, &ids, &mailbox, copy).await
}

#[tauri::command]
async fn mail_delete(
    state: State<'_, MailState>,
    account: AccountRef,
    ids: Vec<String>,
) -> Result<Delta, String> {
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        return local::delete(&state.store, &account.account_id, &ids);
    }
    let password = account.secret().await?;
    sync::delete(&account.creds(&password), &state.store, &ids).await
}

#[tauri::command]
async fn mail_folder(
    app: AppHandle,
    state: State<'_, MailState>,
    account: AccountRef,
    action: sync::FolderOp,
) -> Result<(), String> {
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        return local::folder_op(&state.store, &account.account_id, action, &emit(&app));
    }
    let password = account.secret().await?;
    sync::folder_op(&account.creds(&password), &state.store, action, &emit(&app)).await
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct SendResult {
    /// Il messaggio è partito, ma qualcosa sul server non è andato a buon fine.
    warning: Option<String>,
    delta: Option<Delta>,
}

/// Gmail e Outlook salvano da sé la copia inviata: aggiungerla la duplicherebbe.
fn keeps_sent_copy(smtp_host: &str) -> bool {
    let host = smtp_host.to_ascii_lowercase();
    ["gmail.com", "googlemail.com", "office365.com", "outlook.com"]
        .iter()
        .any(|d| host == *d || host.ends_with(&format!(".{d}")))
}

/// Deposita un messaggio in Inviati o Bozze, sul server o nell'archivio locale.
async fn add_message(
    state: &MailState,
    account: &AccountRef,
    mailbox: &str,
    raw: Option<&[u8]>,
    replace: Option<&str>,
) -> Result<Delta, String> {
    if account.is_pop() {
        return local::append(&state.store, &account.account_id, mailbox, raw, replace);
    }
    let password = account.secret().await?;
    sync::append(&account.creds(&password), &state.store, mailbox, raw, replace).await
}

/// Spedisce e aggiorna Inviati e bozze sul server.
pub(crate) async fn deliver(state: &MailState, job: &outbox::Job) -> Result<SendResult, String> {
    let account = &job.account;
    let secret = account.secret_for(Some(&job.outgoing)).await?;
    mail::send_mail(&job.outgoing, &account.username, &secret, account.is_oauth(), &job.mail).await?;
    // Da qui il messaggio è partito: un errore non deve far credere che vada rispedito.
    let _turn = state.turn(&account.account_id).await;
    let copy = async {
        let raw = if keeps_sent_copy(&job.outgoing.host) && !account.is_pop() {
            None
        } else {
            Some(mail::build_stored_copy(&job.mail, false)?)
        };
        add_message(state, account, "sent", raw.as_deref(), job.draft_id.as_deref()).await
    };
    Ok(match copy.await {
        Ok(delta) => SendResult { warning: None, delta: Some(delta) },
        Err(e) => SendResult {
            warning: Some(tr!("lib.message_sent_but_the_copy_on", e = e)),
            delta: None,
        },
    })
}

#[tauri::command]
async fn mail_send(state: State<'_, MailState>, job: outbox::Job) -> Result<SendResult, String> {
    deliver(&state, &job).await
}

/// Mette il messaggio in "In uscita": partirà a `send_at` (millisecondi Unix).
#[tauri::command]
async fn mail_queue(app: AppHandle, state: State<'_, MailState>, job: outbox::Job, send_at: i64) -> Result<String, String> {
    // Gli errori di indirizzo o allegato si vedono subito, mentre il messaggio è ancora aperto.
    mail::build_message(&job.mail)?;
    let id = format!("out-{}-{}", outbox::now_ms(), state.counter.fetch_add(1, Ordering::Relaxed));
    state.store.queue(&id, send_at, &job)?;
    let _ = app.emit("mail-outbox", ());
    Ok(id)
}

#[tauri::command]
fn mail_outbox(state: State<'_, MailState>) -> Result<Vec<outbox::Item>, String> {
    let mut items = state.store.outbox()?;
    // Il contenuto degli allegati non serve all'elenco.
    for item in &mut items {
        for a in &mut item.job.mail.attachments {
            a.data.clear();
        }
    }
    Ok(items)
}

#[tauri::command]
fn mail_outbox_cancel(app: AppHandle, state: State<'_, MailState>, id: String) -> Result<outbox::Job, String> {
    let job = state.store.cancel(&id);
    let _ = app.emit("mail-outbox", ());
    job
}

#[tauri::command]
fn mail_outbox_retry(app: AppHandle, state: State<'_, MailState>, id: String) -> Result<(), String> {
    state.store.retry(&id, outbox::now_ms())?;
    let _ = app.emit("mail-outbox", ());
    Ok(())
}

async fn dispatch_outbox(app: AppHandle) {
    loop {
        tokio::time::sleep(std::time::Duration::from_secs(1)).await;
        let state = app.state::<MailState>();
        for item in state.store.claim_due(outbox::now_ms()).unwrap_or_default() {
            let _ = app.emit("mail-outbox", ());
            let result = deliver(&state, &item.job).await;
            let error = result.as_ref().err().map(String::as_str);
            let _ = state.store.finish(&item.id, error);
            let _ = app.emit("mail-outbox", ());
            if let Ok(sent) = result {
                if let Some(delta) = sent.delta {
                    let _ = app.emit("mail-delta", delta);
                }
                if let Some(warning) = sent.warning {
                    let _ = app.emit("mail-warning", warning);
                }
            }
        }
    }
}

// ───────────────────────── Allegati ─────────────────────────

async fn attachment_parts(
    state: &MailState,
    account: &AccountRef,
    id: &str,
) -> Result<Vec<(String, String, Vec<u8>)>, String> {
    let mut raw = state.raw(account, id).await?;
    // Gli allegati di un messaggio cifrato stanno dentro la cifratura.
    if mail::is_multipart_encrypted(&raw) {
        let block = pgp::encrypted_block(&raw).ok_or(tr!("lib.the_encrypted_block_cannot_be_read"))?;
        raw = pgp::decrypt(block, "")?.0;
    }
    mail::extract_attachments(&raw)
}

/// Caratteri che non si vedono o invertono la lettura.
fn is_invisible(c: char) -> bool {
    matches!(c, '\u{200B}'..='\u{200F}' | '\u{202A}'..='\u{202E}' | '\u{2066}'..='\u{2069}')
}

/// Il nome viene dal mittente: non deve uscire dalla cartella né nascondere il file.
fn safe_name(name: &str) -> String {
    let cleaned: String = name
        .chars()
        .map(|c| if c.is_control() || "/\\:*?\"<>|".contains(c) { '_' } else { c })
        .collect();
    // Fuori anche i caratteri che invertono la lettura e mascherano l'estensione.
    let cleaned: String = cleaned
        .chars()
        .filter(|c| !is_invisible(*c))
        .collect();
    let cleaned = cleaned.trim_start_matches(['.', ' ']).trim_end_matches(['.', ' ']);
    let mut out: String = cleaned.chars().take(120).collect();
    if cleaned.chars().count() > 120 {
        if let Some((_, ext)) = cleaned.rsplit_once('.') {
            out = format!("{out}.{ext}");
        }
    }
    if out.is_empty() { tr!("mail.unnamed_attachment") } else { out }
}

/// Si aprono solo i documenti comuni; programmi e script si possono soltanto salvare.
fn can_open(name: &str) -> bool {
    const SAFE: [&str; 23] = [
        "pdf", "png", "jpg", "jpeg", "gif", "webp", "bmp", "txt", "md", "csv", "rtf", "odt", "ods", "odp",
        "docx", "xlsx", "pptx", "mp3", "ogg", "wav", "mp4", "webm", "ics",
    ];
    name.rsplit_once('.').is_some_and(|(_, e)| SAFE.contains(&e.to_ascii_lowercase().as_str()))
}

/// Scrive senza mai sovrascrivere: "nome (2).ext".
fn write_new(dir: &Path, name: &str, data: &[u8]) -> Result<PathBuf, String> {
    let fail = |e: std::io::Error| tr!("lib.could_not_save_the_attachment", e = e);
    std::fs::create_dir_all(dir).map_err(fail)?;
    let (stem, ext) = match name.rsplit_once('.') {
        Some((s, e)) if !s.is_empty() => (s, format!(".{e}")),
        _ => (name, String::new()),
    };
    for n in 1..1000 {
        let path = dir.join(if n == 1 { name.to_string() } else { format!("{stem} ({n}){ext}") });
        match std::fs::OpenOptions::new().write(true).create_new(true).open(&path) {
            Ok(mut file) => {
                file.write_all(data).map_err(fail)?;
                return Ok(path);
            }
            Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => {}
            Err(e) => return Err(fail(e)),
        }
    }
    Err(tr!("lib.too_many_files_with_the_same").into())
}

/// Apre l'allegato, o lo salva nei Download; torna il percorso del file.
#[tauri::command]
async fn mail_attachment(
    app: AppHandle,
    state: State<'_, MailState>,
    account: AccountRef,
    id: String,
    index: usize,
    save: bool,
) -> Result<String, String> {
    let parts = attachment_parts(&state, &account, &id).await?;
    let (name, _, data) = parts.get(index).ok_or(tr!("lib.attachment_not_found"))?;
    hand_over(&app, name, data, save)
}

/// Scrive l'allegato nei Download, oppure in cache per aprirlo con l'applicazione di sistema.
fn hand_over(app: &AppHandle, name: &str, data: &[u8], save: bool) -> Result<String, String> {
    let name = safe_name(name);
    if !save && !can_open(&name) {
        return Err(tr!("lib.for_safety_cannot_be_opened_from", name = name));
    }
    let dir = if save {
        app.path().download_dir()
    } else {
        app.path().app_cache_dir().map(|d| d.join("allegati"))
    }
    .map_err(|e| e.to_string())?;
    let path = write_new(&dir, &name, data)?;
    if !save {
        external::open(&path).map_err(|e| tr!("lib.no_application_to_open_the_file", e = e))?;
    }
    Ok(path.to_string_lossy().into_owned())
}

/// Oltre questa dimensione un PDF non si mostra in anteprima.
const PREVIEW_LIMIT: usize = 25 * 1024 * 1024;

/// I byte di un allegato PDF o immagine, per l'anteprima sotto il messaggio.
#[tauri::command]
async fn mail_preview(
    state: State<'_, MailState>,
    account: AccountRef,
    id: String,
    index: usize,
) -> Result<tauri::ipc::Response, String> {
    let mut parts = attachment_parts(&state, &account, &id).await?;
    if index >= parts.len() {
        return Err(tr!("lib.attachment_not_found").into());
    }
    let (name, _, data) = parts.swap_remove(index);
    let lower = name.to_ascii_lowercase();
    if ![".pdf", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"].iter().any(|e| lower.ends_with(e)) {
        return Err(tr!("lib.this_attachment_has_no_preview").into());
    }
    if data.len() > PREVIEW_LIMIT {
        return Err(tr!("lib.the_attachment_is_too_large_to").into());
    }
    Ok(tauri::ipc::Response::new(data))
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Content {
    /// HTML adatto all'editor.
    html: Option<String>,
    attachments: Vec<mail::OutgoingAttachment>,
}

/// Il contenuto di un messaggio per riaprire una bozza o inoltrarlo.
#[tauri::command]
async fn mail_content(state: State<'_, MailState>, account: AccountRef, id: String) -> Result<Content, String> {
    let message = state.store.message(&account.account_id, &id)?.ok_or(tr!("lib.message_not_found"))?;
    let html = message.html.as_deref().map(html::for_body);
    let attachments = if message.attachments.is_empty() {
        vec![]
    } else {
        attachment_parts(&state, &account, &id)
            .await?
            .into_iter()
            .map(|(name, content_type, data)| mail::OutgoingAttachment {
                name,
                content_type,
                data: BASE64.encode(data),
            })
            .collect()
    };
    Ok(Content { html, attachments })
}

#[tauri::command]
async fn mail_save_draft(
    state: State<'_, MailState>,
    account: AccountRef,
    mail: mail::OutgoingMail,
    replace_id: Option<String>,
) -> Result<Delta, String> {
    let _turn = state.turn(&account.account_id).await;
    let raw = mail::build_stored_copy(&mail, true)?;
    add_message(&state, &account, "drafts", Some(&raw), replace_id.as_deref()).await
}

/// Ascolta la posta in arrivo e avvisa con `mail-changed`.
#[tauri::command]
fn mail_watch(app: AppHandle, state: State<'_, MailState>, account: AccountRef) {
    state.unwatch(&account.account_id);
    // POP non ha modo di segnalare la posta nuova.
    if account.is_pop() {
        return;
    }
    let id = account.account_id.clone();
    let task = tauri::async_runtime::spawn(async move {
        let mut pause = 15;
        loop {
            let Ok(password) = account.secret().await else { return };
            let changed = || {
                let _ = app.emit("mail-changed", &account.account_id);
            };
            let started = std::time::Instant::now();
            match sync::watch(&account.creds(&password), &changed).await {
                Ok(()) => return,
                Err(_) => {
                    // Dopo una connessione durata a lungo si riprova subito.
                    if started.elapsed().as_secs() > 300 {
                        pause = 15;
                    }
                    tokio::time::sleep(std::time::Duration::from_secs(pause)).await;
                    pause = (pause * 2).min(600);
                }
            }
        }
    });
    state.watchers.lock().unwrap_or_else(|p| p.into_inner()).insert(id, task);
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    #[cfg(target_os = "linux")]
    prefer_movable_window();

    tauri::Builder::default()
        // Va registrato per primo: un secondo avvio passa i suoi argomenti a questo.
        .plugin(tauri_plugin_single_instance::init(|app, args, cwd| {
            // L'avvio all'accesso con l'app già aperta non deve portarla davanti.
            if !args.iter().any(|a| a == startup::ARG) {
                desktop::launched(app, &args, std::path::Path::new(&cwd), true);
            }
        }))
        .plugin(tauri_plugin_autostart::Builder::new().arg(startup::ARG).build())
        // Solo dal codice Rust: la pagina non riceve permessi sulle finestre di dialogo.
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            private_folders(app.handle());
            updater::clean_leftovers();
            tray::init(app.handle());
            let path = app.path().app_data_dir()?.join("mail.db");
            // Se il file è illeggibile si lavora in memoria: la posta si riscarica.
            let mut warning = None;
            let store = match Store::open(&path, crypt::Vault::from_keyring) {
                // Senza chiave nel portachiavi non si scrive posta in chiaro su disco.
                Ok(s) if s.is_persistent() && !s.is_encrypted() => {
                    warning = Some(tr!("lib.the_system_keyring_is_not_available").into());
                    Store::in_memory()?
                }
                Ok(s) => s,
                Err(e) => {
                    eprintln!("{e}");
                    warning = Some(tr!("lib.the_mail_saved_on_this_computer", e = e));
                    Store::in_memory()?
                }
            };
            app.manage(MailState {
                store,
                locks: Mutex::default(),
                watchers: Mutex::default(),
                warning,
                counter: AtomicU64::new(0),
            });
            app.state::<MailState>().store.recover_outbox()?;
            app.manage(desktop::Launch::default());
            app.manage(sender_check::Learned::default());
            app.manage(blocklist::Blocklists::default());
            if let Some(window) = app.get_webview_window("main") {
                desktop_extras::enable_spell_checking(&window);
            }
            let args: Vec<String> = std::env::args().collect();
            desktop::launched(app.handle(), &args, &std::env::current_dir().unwrap_or_default(), false);
            startup::open_window(app.handle(), &args);
            #[cfg(all(debug_assertions, feature = "bridge"))]
            bridge::start(app.handle())?;
            // Allegati aperti in precedenza: non servono più.
            remove_opened_attachments(app.handle());
            tauri::async_runtime::spawn(dispatch_outbox(app.handle().clone()));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            mcp::mcp_stdio_tools,
            smtp_limit::mail_size_limit,
            spelling::detect_language,
            spelling::spell_info,
            spelling::set_spell_language,
            mcp::mcp_http_tools,
            updater::update_install_supported,
            updater::update_install,
            updater::update_restart,
            avatar::sender_photo,
            avatar::clear_photos,
            avatar::chosen_photo,
            avatar::set_chosen_photo,
            photo::photo_from_file,
            photo::photo_from_link,
            mail_test_connection,
            sender_check::check_sender,
            sender_check::learn_senders,
            unsubscribe::unsubscribe,
            code::find_code,
            sender_check::inspect_link,
            blocklist::blocklist_sync,
            blocklist::blocklist_status,
            blocklist::blocklist_set_key,
            mail_store_password,
            mail_forget_password,
            mail_store_warning,
            menu_strip,
            profile::profile_load,
            profile::profile_save,
            private_load,
            private_save,
            mail_load,
            message_ops::mail_redirect,
            message_ops::mail_strip_attachments,
            message_ops::mail_rebuild,
            desktop_extras::open_message_window,
            desktop_extras::speak,
            desktop_extras::stop_speaking,
            mail_sync,
            mail_set_flags,
            mail_transfer,
            mail_delete,
            mail_folder,
            mail_send,
            mail_save_draft,
            mail_queue,
            mail_outbox,
            mail_outbox_cancel,
            mail_outbox_retry,
            mail_attachment,
            mail_preview,
            save_as::mail_attachment_save_as,
            demo::demo_attachment,
            mail_content,
            link::open_link,
            extras::sanitize_html,
            extras::sanitize_signature,
            extras::oauth_login,
            extras::oauth_reopen,
            extras::oauth_cancel,
            extras::pgp_open,
            extras::invite_reply,
            extras::contacts_fetch,
            extras::contacts_add,
            extras::contacts_update,
            extras::contacts_delete,
            extras::contacts_enable,
            extras::contacts_servers,
            extras::mail_diagnose,
            desktop::notify,
            desktop::set_badge,
            desktop::take_launch_targets,
            desktop::mail_export,
            desktop::mail_source,
            desktop::mail_import,
            mail_watch,
            tray::hide_to_tray,
            tray::tray_new_mail,
            tray::quit_app,
            i18n::set_language,
            startup::autostart_enabled,
            startup::autostart_set
        ])
        .build(tauri::generate_context!())
        .expect("error while running tauri application")
        .run(|app, event| {
            // Anche alla chiusura: possono essere allegati di messaggi cifrati.
            if let tauri::RunEvent::Exit = event {
                remove_opened_attachments(app);
            }
        });
}

fn remove_opened_attachments(app: &AppHandle) {
    if let Ok(cache) = app.path().app_cache_dir() {
        let _ = std::fs::remove_dir_all(cache.join("allegati"));
    }
}

/// Posta, profilo, rubrica e allegati stanno in cartelle leggibili solo dal proprietario.
fn private_folders(app: &AppHandle) {
    let paths = app.path();
    for dir in [paths.app_data_dir(), paths.app_config_dir(), paths.app_cache_dir()].into_iter().flatten() {
        let _ = std::fs::create_dir_all(&dir);
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            let _ = std::fs::set_permissions(&dir, std::fs::Permissions::from_mode(0o700));
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Shelly e altri gestori di AppImage leggono la versione da qui: va aggiornata a ogni release.
    #[test]
    fn desktop_file_carries_the_current_version() {
        // L'app mostra le novità della versione installata: devono esserci.
        let notes = format!("## {}\n", env!("CARGO_PKG_VERSION").replace('-', ""));
        assert!(include_str!("../../CHANGELOG.md").contains(&notes), "descrivi la versione in CHANGELOG.md");
        let line = format!("X-AppImage-Version={}", env!("CARGO_PKG_VERSION").replace('-', ""));
        assert!(include_str!("../Mail.desktop").lines().any(|l| l == line), "aggiorna Mail.desktop: {line}");
        let release = format!("<release version=\"{}\"", env!("CARGO_PKG_VERSION").replace('-', ""));
        let metainfo = include_str!("../../flatpak/com.loris.OpenMailApp.metainfo.xml");
        assert!(metainfo.contains(&release), "aggiorna il metainfo del Flatpak: {release}");
    }

    #[test]
    fn attachment_names_stay_inside_the_folder() {
        assert_eq!(safe_name("../../.bashrc"), "_.._.bashrc");
        assert_eq!(safe_name(".desktop"), "desktop");
        assert_eq!(safe_name("foto\u{202E}gpj.exe"), "fotogpj.exe");
        assert_eq!(safe_name(""), "allegato");
        assert!(can_open("a.PDF") && !can_open("a.desktop") && !can_open("a.sh") && !can_open("a.html") && !can_open("senza"));
        // Possono contenere macro o programmi: si salvano, non si aprono.
        assert!(["a.doc", "a.XLS", "a.ppt", "a.zip"].iter().all(|n| !can_open(n)));
        assert!(["a.docx", "a.xlsx", "a.pptx"].iter().all(|n| can_open(n)));
    }
}
