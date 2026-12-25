//! Comandi per OAuth2, OpenPGP, inviti, rubrica e diagnosi.

use serde::Serialize;
use tauri::State;

use crate::mail::{self, parse_message, RemoteMessage};
use crate::{contacts, deliver, invite, oauth, outbox, pgp, pop3, sync, AccountRef, MailState, SendResult};

/// Ripulisce ciò che si incolla nell'editor, come ciò che si spedisce.
#[tauri::command]
pub fn sanitize_html(html: String) -> String {
    crate::html::for_editing(&html)
}

/// Ripulisce una firma HTML: la tiene con le immagini, ma senza nulla di attivo.
#[tauri::command]
pub fn sanitize_signature(html: String) -> String {
    crate::html::for_signature(&html)
}

#[tauri::command]
pub async fn oauth_login(
    account_id: String,
    provider: String,
    client_id: String,
    client_secret: String,
    email: String,
) -> Result<(), String> {
    oauth::login(&account_id, &provider, client_id.trim(), client_secret.trim(), &email).await
}

#[tauri::command]
pub fn oauth_reopen() -> Result<(), String> {
    oauth::reopen()
}

#[tauri::command]
pub fn oauth_cancel() {
    oauth::cancel();
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Opened {
    /// Il contenuto decifrato; assente per i messaggi solo firmati. Non viene salvato.
    message: Option<RemoteMessage>,
    signature: Option<pgp::Signature>,
}

#[tauri::command]
pub async fn pgp_open(state: State<'_, MailState>, account: AccountRef, id: String) -> Result<Opened, String> {
    let stored = state.store.message(&account.account_id, &id)?.ok_or("Messaggio non trovato.")?;
    let raw = state.raw(&account, &id).await?;
    let sender = stored.from_email.clone();
    tauri::async_runtime::spawn_blocking(move || open_protected(&raw, &sender, stored))
        .await
        .map_err(|e| e.to_string())?
}

fn open_protected(raw: &[u8], sender: &str, stored: RemoteMessage) -> Result<Opened, String> {
    if stored.pgp.as_deref() == Some("encrypted") {
        let block = pgp::encrypted_block(raw).ok_or("Il blocco cifrato non è leggibile.")?;
        let (plain, mut signature) = pgp::decrypt(block, sender)?;
        // PGP/MIME contiene un messaggio completo; il blocco nel testo solo il testo.
        let mime = mail::is_multipart_encrypted(raw);
        let mut message = stored;
        message.html = None;
        message.attachments = vec![];
        if mime {
            let inner = parse_message(&plain, "pgp", "inbox", 0, false, false, None)
                .ok_or("Il contenuto decifrato non è leggibile.")?;
            if signature.is_none() {
                signature = check_signed(&plain, sender);
            }
            message.body = inner.body;
            message.html = inner.html;
            message.attachments = inner.attachments;
        } else {
            message.body = String::from_utf8_lossy(&plain).trim().to_string();
        }
        return Ok(Opened { message: Some(message), signature });
    }
    let signature = check_signed(raw, sender).ok_or("Impossibile verificare la firma.")?;
    Ok(Opened { message: None, signature: Some(signature) })
}

fn check_signed(raw: &[u8], sender: &str) -> Option<pgp::Signature> {
    let boundary = mail::signed_boundary(raw)?;
    let (content, detached) = pgp::signed_parts(raw, &boundary)?;
    let mut signature = pgp::verify(content, detached, sender).ok()?;
    if signature.status == "valid" && mail::signed_extra_parts(raw) {
        signature.status = "partial";
    }
    Some(signature)
}

/// Risponde a un invito; `status` è ACCEPTED, TENTATIVE o DECLINED.
#[tauri::command]
pub async fn invite_reply(
    state: State<'_, MailState>,
    account: AccountRef,
    outgoing: mail::Endpoint,
    id: String,
    status: String,
    from_name: String,
    from_email: String,
) -> Result<SendResult, String> {
    let raw = state.raw(&account, &id).await?;
    let ics = mail::calendar_text(&raw).ok_or("Il messaggio non contiene un invito.")?;
    let details = invite::parse(&ics).ok_or("L’invito non è leggibile.")?;
    let reply = invite::reply(&ics, &from_email, &status).ok_or("Risposta non valida.")?;
    let verb = match status.as_str() {
        "ACCEPTED" => "Accettato",
        "TENTATIVE" => "Forse",
        _ => "Rifiutato",
    };
    let mail = mail::OutgoingMail {
        from_name: from_name.clone(),
        from_email,
        to: vec![details.organizer],
        subject: format!("{verb}: {}", details.summary),
        body: format!("{from_name}: {verb} “{}”.", details.summary),
        calendar: Some(reply),
        ..Default::default()
    };
    deliver(&state, &outbox::Job { account, outgoing, mail, draft_id: None }).await
}

/// La password della rubrica sta nel keyring, alla voce "carddav".
/// La password di una rubrica, rilasciata solo per il server a cui è stata legata.
fn book_password(book: &str, url: &str) -> Result<String, String> {
    let host = reqwest::Url::parse(url)
        .ok()
        .and_then(|u| u.host_str().map(str::to_string))
        .ok_or("Indirizzo della rubrica non valido.")?;
    mail::password_for(&crate::carddav::keyring_id(book)?, Some(&host), None)
}

#[tauri::command]
pub async fn contacts_fetch(
    app: tauri::AppHandle,
    book: String,
    url: String,
    username: String,
) -> Result<Vec<contacts::Contact>, String> {
    let password = book_password(&book, &url)?;
    let (contacts, photos) = contacts::fetch(&url, &username, &password).await?;
    crate::avatar::save_contact_photos(&app, &book, &photos)?;
    Ok(contacts)
}

#[tauri::command]
pub async fn contacts_add(
    book: String,
    url: String,
    username: String,
    name: String,
    email: String,
    details: contacts::Details,
    photo: Option<String>,
) -> Result<(), String> {
    let photo = photo.map(|p| crate::photo::decode(&p).and_then(|b| crate::photo::to_jpeg(&b))).transpose()?;
    let password = book_password(&book, &url)?;
    crate::carddav::add(&url, &username, &password, &name, &email, &details, photo.as_deref()).await
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub async fn contacts_update(
    book: String,
    url: String,
    username: String,
    href: String,
    etag: String,
    old_email: String,
    name: String,
    email: String,
    details: contacts::Details,
    photo: Option<String>,
    photo_changed: bool,
) -> Result<(), String> {
    use crate::vcard_edit::{Change, Picture};
    let picture = match photo {
        _ if !photo_changed => Picture::Keep,
        Some(data) => Picture::Replace(crate::photo::to_jpeg(&crate::photo::decode(&data)?)?),
        None => Picture::Remove,
    };
    let password = book_password(&book, &url)?;
    let change = Change { old_email: &old_email, name: &name, email: &email, details: &details, picture };
    crate::carddav::update(&url, &username, &password, &href, &etag, change).await
}

#[tauri::command]
pub async fn contacts_delete(book: String, url: String, username: String, href: String, etag: String) -> Result<(), String> {
    let password = book_password(&book, &url)?;
    crate::carddav::delete(&url, &username, &password, &href, &etag).await
}

/// I server su cui si cercherebbe la rubrica: la pagina li mostra prima di chiedere conferma.
#[tauri::command]
pub fn contacts_servers(email: String, incoming: String) -> Vec<String> {
    crate::carddav::candidates(&email, &incoming)
}

/// Usa la password della posta, col consenso dell'utente, anche per la rubrica dell'account.
/// `None` se l'utente annulla.
/// La password non passa dalla pagina e i server li sceglie il backend; torna l'indirizzo trovato.
#[tauri::command]
pub async fn contacts_enable(
    app: tauri::AppHandle,
    book: String,
    email: String,
    username: String,
    incoming: String,
) -> Result<Option<String>, String> {
    let key = crate::carddav::keyring_id(&book)?;
    let servers = crate::carddav::candidates(&email, &incoming);
    if servers.is_empty() {
        return Err("Questo account può usare solo la rubrica locale.".into());
    }
    // I server dipendono da ciò che passa la pagina: li approva l'utente, in una finestra di sistema.
    let message = crate::carddav::consent(&email, &incoming, &servers);
    if crate::confirm::ask(app, "Usare la password anche per la rubrica?", message).await.is_err() {
        return Ok(None);
    }
    let password = mail::password_for(&book, Some(&incoming), None)?;
    let mut failure = "Questo account può usare solo la rubrica locale.".to_string();
    for server in servers {
        match crate::carddav::discover(&server, &username, &password).await {
            Ok(url) => {
                let host = reqwest::Url::parse(&url)
                    .ok()
                    .and_then(|u| u.host_str().map(str::to_string))
                    .ok_or("Indirizzo della rubrica non valido.")?;
                mail::seal_password(&key, &password, &host, None)?;
                return Ok(Some(url));
            }
            Err(e) => failure = e,
        }
    }
    Err(failure)
}

#[derive(Serialize)]
pub struct Check {
    name: &'static str,
    ok: bool,
    detail: String,
}

fn check(name: &'static str, result: Result<String, String>) -> Check {
    match result {
        Ok(detail) => Check { name, ok: true, detail },
        Err(detail) => Check { name, ok: false, detail },
    }
}

/// Prova una per una le parti del collegamento e, se il server lo dice, lo spazio occupato.
#[tauri::command]
pub async fn mail_diagnose(account: AccountRef, outgoing: mail::Endpoint) -> Vec<Check> {
    let secret = match account.secret_for(Some(&outgoing)).await {
        Ok(s) => s,
        Err(e) => return vec![check("Credenziali", Err(e))],
    };
    let ep = &account.incoming;
    let incoming = if account.is_pop() {
        pop3::test(ep, &account.username, &secret).await
    } else {
        mail::test_imap(ep, &account.username, &secret, account.is_oauth()).await
    };
    let mut out = vec![
        check("Posta in entrata", incoming.map(|_| format!("{}:{}", ep.host, ep.port))),
        check(
            "Posta in uscita",
            mail::test_smtp(&outgoing, &account.username, &secret, account.is_oauth())
                .await
                .map(|_| format!("{}:{}", outgoing.host, outgoing.port)),
        ),
    ];
    if !account.is_pop() {
        match sync::quota(&account.creds(&secret)).await {
            Ok(Some((used, limit))) if limit > 0 => out.push(check(
                "Spazio",
                Ok(format!("{} MB su {} MB ({}%)", used / 1024, limit / 1024, used * 100 / limit)),
            )),
            Ok(_) => out.push(check("Spazio", Ok("Il server non indica una quota.".into()))),
            Err(e) => out.push(check("Spazio", Err(e))),
        }
    }
    out
}
