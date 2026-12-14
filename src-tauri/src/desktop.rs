//! Integrazione con il desktop Linux: notifiche, numero sull'icona, `mailto:`, `.eml` e mbox.

use std::path::{Path, PathBuf};
use std::sync::Mutex;

use base64::Engine as _;
use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager, State};

use crate::mail::{parse_message, RemoteMessage};
use crate::sync::{self, Delta};
use crate::{local, safe_name, write_new, AccountRef, MailState};

/// Oltre questa dimensione un file non si legge.
const MAX_FILE: u64 = 100 * 1024 * 1024;

/// Indirizzi e file con cui l'app è stata avviata, in attesa che l'interfaccia li chieda.
#[derive(Default)]
pub struct Launch(Mutex<Vec<String>>);

/// Tiene solo ciò che l'app sa aprire: collegamenti `mailto:` e file `.eml`.
fn targets(args: &[String], cwd: &Path) -> Vec<String> {
    args.iter()
        .skip(1)
        .filter_map(|a| {
            if a.to_ascii_lowercase().starts_with("mailto:") {
                return Some(a.clone());
            }
            let path = a.strip_prefix("file://").map(percent_decode).unwrap_or_else(|| a.clone());
            let path = cwd.join(path);
            path.extension()
                .is_some_and(|e| e.eq_ignore_ascii_case("eml"))
                .then(|| path.to_string_lossy().into_owned())
        })
        .collect()
}

fn percent_decode(s: &str) -> String {
    let bytes = s.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        let hex = bytes.get(i + 1..i + 3).and_then(|h| std::str::from_utf8(h).ok());
        match hex.and_then(|h| u8::from_str_radix(h, 16).ok()) {
            Some(b) if bytes[i] == b'%' => {
                out.push(b);
                i += 3;
            }
            _ => {
                out.push(bytes[i]);
                i += 1;
            }
        }
    }
    String::from_utf8_lossy(&out).into_owned()
}

/// Registra gli argomenti di un avvio; per quelli successivi porta avanti la finestra.
pub fn launched(app: &AppHandle, args: &[String], cwd: &Path, again: bool) {
    let found = targets(args, cwd);
    if let Ok(mut pending) = app.state::<Launch>().0.lock() {
        pending.extend(found);
    }
    if again {
        if let Some(window) = app.get_webview_window("main") {
            let _ = window.unminimize();
            let _ = window.set_focus();
        }
        let _ = app.emit("launch-target", ());
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Target {
    mailto: Option<String>,
    message: Option<RemoteMessage>,
    error: Option<String>,
}

fn read_eml(path: &str) -> Result<RemoteMessage, String> {
    let fail = |e: std::io::Error| format!("Impossibile leggere {path}: {e}");
    let meta = std::fs::metadata(path).map_err(fail)?;
    if !meta.is_file() || meta.len() > MAX_FILE {
        return Err(format!("{path} non è un messaggio leggibile."));
    }
    let raw = std::fs::read(path).map_err(fail)?;
    parse_message(&raw, "file", "inbox", 0, false, false, None)
        .ok_or_else(|| format!("{path} non è un messaggio leggibile."))
}

#[tauri::command]
pub fn take_launch_targets(launch: State<'_, Launch>) -> Vec<Target> {
    let pending = launch.0.lock().map(|mut p| std::mem::take(&mut *p)).unwrap_or_default();
    pending
        .into_iter()
        .map(|t| {
            if t.to_ascii_lowercase().starts_with("mailto:") {
                return Target { mailto: Some(t), message: None, error: None };
            }
            match read_eml(&t) {
                Ok(m) => Target { mailto: None, message: Some(m), error: None },
                Err(e) => Target { mailto: None, message: None, error: Some(e) },
            }
        })
        .collect()
}

#[tauri::command]
pub async fn notify(title: String, body: String) -> Result<(), String> {
    // Il corpo può essere interpretato come markup dal server delle notifiche.
    let body = body.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;");
    tauri::async_runtime::spawn_blocking(move || {
        let mut notification = notify_rust::Notification::new();
        notification.appname("Mail").icon("mail-unread").summary(&title).body(&body);
        // Il suono di sistema si può chiedere solo ai desktop Linux.
        #[cfg(all(unix, not(target_os = "macos")))]
        notification.hint(notify_rust::Hint::SoundName("message-new-email".into()));
        notification
            .show()
            .map(drop)
            .map_err(|e| format!("Notifica non riuscita: {e}"))
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub fn set_badge(app: AppHandle, count: u32) {
    // Non tutti i desktop mostrano il numero sull'icona: in quel caso non succede nulla.
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.set_badge_count((count > 0).then_some(i64::from(count)));
    }
}

// ───────────────────────── mbox ─────────────────────────

/// `From ` a inizio riga separa i messaggi: nel contenuto si protegge con `>` (mboxrd).
fn is_from_line(line: &[u8]) -> bool {
    let start = line.iter().position(|b| *b != b'>').unwrap_or(line.len());
    line[start..].starts_with(b"From ")
}

fn write_mbox(messages: &[Vec<u8>]) -> Vec<u8> {
    let mut out = Vec::new();
    for raw in messages {
        out.extend_from_slice(b"From MAILER-DAEMON Thu Jan  1 00:00:00 1970\n");
        for line in raw.split_inclusive(|b| *b == b'\n') {
            if is_from_line(line) {
                out.push(b'>');
            }
            out.extend_from_slice(line.strip_suffix(b"\r\n").unwrap_or(line));
            if line.ends_with(b"\r\n") {
                out.push(b'\n');
            }
        }
        if !out.ends_with(b"\n") {
            out.push(b'\n');
        }
        out.push(b'\n');
    }
    out
}

/// Un file mbox o un singolo messaggio, sempre con righe CRLF come vuole IMAP.
fn split_messages(data: &[u8]) -> Vec<Vec<u8>> {
    let mbox = data.starts_with(b"From ");
    let mut messages: Vec<Vec<u8>> = vec![Vec::new()];
    for line in data.split_inclusive(|b| *b == b'\n') {
        let mut line = line.strip_suffix(b"\n").unwrap_or(line);
        line = line.strip_suffix(b"\r").unwrap_or(line);
        if mbox && line.starts_with(b"From ") {
            messages.push(Vec::new());
            continue;
        }
        if mbox && line.starts_with(b">") && is_from_line(line) {
            line = &line[1..];
        }
        if let Some(current) = messages.last_mut() {
            current.extend_from_slice(line);
            current.extend_from_slice(b"\r\n");
        }
    }
    for m in &mut messages {
        // La riga vuota prima del separatore non fa parte del messaggio.
        if mbox && m.ends_with(b"\r\n\r\n") {
            m.truncate(m.len() - 2);
        }
    }
    messages.retain(|m| !m.is_empty());
    messages
}

/// Salva nei Download un messaggio (`.eml`) o un gruppo (`.mbox`) e torna il percorso.
#[tauri::command]
pub async fn mail_export(
    app: AppHandle,
    state: State<'_, MailState>,
    account: AccountRef,
    ids: Vec<String>,
    name: String,
    mbox: bool,
) -> Result<String, String> {
    let raws = {
        let _turn = state.turn(&account.account_id).await;
        if account.is_pop() {
            ids.iter().map(|id| local::raw(&state.store, id)).collect::<Result<Vec<_>, _>>()?
        } else {
            let password = account.secret().await?;
            sync::fetch_raws(&account.creds(&password), &state.store, &ids).await?
        }
    };
    let (data, extension) = match (mbox, raws.first()) {
        (true, _) => (write_mbox(&raws), "mbox"),
        (false, Some(raw)) => (raw.clone(), "eml"),
        (false, None) => return Err("Nessun messaggio da salvare.".into()),
    };
    let dir: PathBuf = app.path().download_dir().map_err(|e| e.to_string())?;
    let path = write_new(&dir, &safe_name(&format!("{name}.{extension}")), &data)?;
    Ok(path.to_string_lossy().into_owned())
}

/// Il messaggio originale intero, in base64: serve a inoltrarlo come allegato.
#[tauri::command]
pub async fn mail_source(state: State<'_, MailState>, account: AccountRef, id: String) -> Result<String, String> {
    let raw = state.raw(&account, &id).await?;
    Ok(base64::engine::general_purpose::STANDARD.encode(raw))
}

/// Aggiunge a una casella i messaggi di un file `.eml` o `.mbox`.
#[tauri::command]
pub async fn mail_import(
    state: State<'_, MailState>,
    account: AccountRef,
    mailbox: String,
    data: String,
) -> Result<Delta, String> {
    let data = base64::engine::general_purpose::STANDARD
        .decode(data)
        .map_err(|_| "Il file non è leggibile.".to_string())?;
    let messages = split_messages(&data);
    if messages.is_empty() {
        return Err("Il file non contiene messaggi.".into());
    }
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        let mut delta = Delta::new(&account.account_id);
        for raw in &messages {
            let d = local::append(&state.store, &account.account_id, &mailbox, Some(raw), None)?;
            delta.upserted.extend(d.upserted);
        }
        Ok(delta)
    } else {
        let password = account.secret().await?;
        sync::append_many(&account.creds(&password), &state.store, &mailbox, &messages).await
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mbox_round_trip() {
        let a = b"Subject: uno\r\n\r\nFrom qui\r\n>From la\r\n".to_vec();
        let b = b"Subject: due\r\n\r\nfine\r\n".to_vec();
        let mbox = write_mbox(&[a.clone(), b.clone()]);
        assert_eq!(split_messages(&mbox), vec![a.clone(), b]);
        assert_eq!(split_messages(&a), vec![a]);
    }

    #[test]
    fn only_mail_links_and_eml_files_are_opened() {
        let args: Vec<String> = ["mail", "MAILTO:a@b.it", "/etc/passwd", "nota.EML", "file:///tmp/a%20b.eml", "--x"]
            .map(String::from)
            .to_vec();
        assert_eq!(targets(&args, Path::new("/home/u")), vec!["MAILTO:a@b.it", "/home/u/nota.EML", "/tmp/a b.eml"]);
    }
}
