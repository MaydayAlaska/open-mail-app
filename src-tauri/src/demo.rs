//! Gli allegati della demo stanno dentro il programma: la pagina ne sceglie solo il nome.

use crate::{hand_over, save_as::choose_and_write};
use tauri::AppHandle;

include!(concat!(env!("OUT_DIR"), "/demo.rs"));

/// `mode`: "open", "download" o "saveAs".
#[tauri::command]
pub async fn demo_attachment(app: AppHandle, name: String, mode: String) -> Result<Option<String>, String> {
    let (path, data) = FILES.iter().find(|(path, _)| *path == name).ok_or(tr!("demo.attachment_not_found"))?;
    let name = path.rsplit('/').next().unwrap_or(path);
    if mode == "saveAs" {
        return choose_and_write(&app, name, data);
    }
    hand_over(&app, name, data, mode == "download").map(Some)
}
