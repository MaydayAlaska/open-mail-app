//! Gli allegati della demo stanno dentro il programma: la pagina ne sceglie solo il nome.

use crate::{hand_over, save_as::choose_and_write};
use tauri::AppHandle;

const FILES: [(&str, &[u8]); 3] = [
    ("Programma-weekend.pdf", include_bytes!("../../public/demo/Programma-weekend.pdf")),
    ("Ordine-del-giorno.pdf", include_bytes!("../../public/demo/Ordine-del-giorno.pdf")),
    ("squadra.jpg", include_bytes!("../../public/demo/squadra.jpg")),
];

/// `mode`: "open", "download" o "saveAs".
#[tauri::command]
pub async fn demo_attachment(app: AppHandle, name: String, mode: String) -> Result<Option<String>, String> {
    let (name, data) = FILES.iter().find(|(n, _)| *n == name).ok_or(tr!("demo.attachment_not_found"))?;
    if mode == "saveAs" {
        return choose_and_write(&app, name, data);
    }
    hand_over(&app, name, data, mode == "download").map(Some)
}
