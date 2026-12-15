//! Finestra di conferma del sistema, per le azioni che l'utente deve approvare di persona.

use tauri::AppHandle;
use tauri_plugin_dialog::{DialogExt, MessageDialogButtons, MessageDialogKind};

/// Chiede conferma con una finestra di sistema, che uno script nella pagina non può premere.
/// `Ok` se l'utente sceglie "Continua", errore se annulla.
pub async fn ask(app: AppHandle, title: &'static str, message: String) -> Result<(), String> {
    let allowed = tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .message(message)
            .title(title)
            .kind(MessageDialogKind::Warning)
            .buttons(MessageDialogButtons::OkCancelCustom("Continua".into(), "Annulla".into()))
            .blocking_show()
    })
    .await
    .map_err(|e| e.to_string())?;
    if allowed {
        Ok(())
    } else {
        Err("Operazione annullata.".into())
    }
}
