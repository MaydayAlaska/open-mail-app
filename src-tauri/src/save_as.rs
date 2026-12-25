//! "Salva allegato…": il posto lo sceglie l'utente nella finestra di sistema.

use crate::{attachment_parts, safe_name, AccountRef, MailState};
use tauri::{AppHandle, State};
use tauri_plugin_dialog::DialogExt;

/// Torna il percorso scelto, o niente se l'utente annulla.
#[tauri::command]
pub async fn mail_attachment_save_as(
    app: AppHandle,
    state: State<'_, MailState>,
    account: AccountRef,
    id: String,
    index: usize,
) -> Result<Option<String>, String> {
    let parts = attachment_parts(&state, &account, &id).await?;
    let (name, _, data) = parts.get(index).ok_or(tr!("save_as.attachment_not_found"))?;
    choose_and_write(&app, name, data)
}

pub fn choose_and_write(app: &AppHandle, name: &str, data: &[u8]) -> Result<Option<String>, String> {
    let Some(chosen) = app.dialog().file().set_file_name(safe_name(name)).blocking_save_file() else {
        return Ok(None);
    };
    let path = chosen.into_path().map_err(|e| e.to_string())?;
    // La finestra di sistema ha già chiesto conferma prima di sovrascrivere.
    std::fs::write(&path, data).map_err(|e| tr!("save_as.could_not_save_the_attachment", e = e))?;
    Ok(Some(path.to_string_lossy().into_owned()))
}
