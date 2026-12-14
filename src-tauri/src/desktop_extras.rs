//! Funzioni della scrivania richieste dai menu: finestra di un messaggio, correttore, voce.

use std::process::Command;
use std::sync::atomic::{AtomicU64, Ordering};

use tauri::{AppHandle, WebviewUrl, WebviewWindow, WebviewWindowBuilder};

/// Apre un messaggio in una finestra a sé, in sola lettura.
#[tauri::command]
pub async fn open_message_window(app: AppHandle, title: String, data: serde_json::Value) -> Result<(), String> {
    static NEXT: AtomicU64 = AtomicU64::new(1);
    let label = format!("message-{}", NEXT.fetch_add(1, Ordering::Relaxed));
    let window = WebviewWindowBuilder::new(&app, label, WebviewUrl::App("index.html".into()))
        .title(title)
        .inner_size(760.0, 640.0)
        .initialization_script(&format!("window.__OPEN_MESSAGE__ = {data};"))
        .build()
        .map_err(|e| format!("Impossibile aprire la finestra: {e}"))?;
    enable_spell_checking(&window);
    Ok(())
}

/// Il correttore di WebKitGTK va acceso; quali campi controllare lo decide la pagina.
pub fn enable_spell_checking(window: &WebviewWindow) {
    #[cfg(target_os = "linux")]
    let _ = window.with_webview(|webview| {
        use webkit2gtk::{WebContextExt, WebViewExt};
        if let Some(context) = webview.inner().context() {
            context.set_spell_checking_enabled(true);
            context.set_spell_checking_languages(&["it_IT", "en_US"]);
        }
    });
    #[cfg(not(target_os = "linux"))]
    let _ = window;
}

/// Legge un testo con la sintesi vocale di sistema (speech-dispatcher).
#[tauri::command]
pub fn speak(text: String) -> Result<(), String> {
    stop_speaking();
    let text: String = text.chars().take(20_000).collect();
    let mut child = Command::new("spd-say")
        .args(["--wait", "--language", "it", "--"])
        .arg(text)
        .spawn()
        .map_err(|_| "La lettura vocale richiede speech-dispatcher (comando spd-say).".to_string())?;
    // Raccolto a fine lettura, per non lasciare processi a metà.
    std::thread::spawn(move || child.wait());
    Ok(())
}

#[tauri::command]
pub fn stop_speaking() {
    let _ = Command::new("spd-say").arg("--cancel").status();
}
