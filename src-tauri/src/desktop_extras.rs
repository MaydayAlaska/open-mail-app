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
        .map_err(|e| tr!("desktop_extras.could_not_open_the_window", e = e))?;
    enable_spell_checking(&window);
    Ok(())
}

/// Il correttore di WebKitGTK va acceso; quali campi controllare lo decide la pagina.
pub fn enable_spell_checking(window: &WebviewWindow) {
    // La lingua dell'app, e l'inglese che si mescola spesso.
    let own = crate::i18n::locale().replace('-', "_");
    check_spelling_in(window, &[&own, "en_US"]);
}

/// Accende il correttore con questi dizionari.
pub fn check_spelling_in<S: AsRef<str>>(window: &WebviewWindow, languages: &[S]) {
    #[cfg(target_os = "linux")]
    {
        let languages: Vec<String> = languages.iter().map(|l| l.as_ref().to_string()).collect();
        let _ = window.with_webview(move |webview| {
            use webkit2gtk::{WebContextExt, WebViewExt};
            if let Some(context) = webview.inner().context() {
                context.set_spell_checking_enabled(true);
                let names: Vec<&str> = languages.iter().map(String::as_str).collect();
                context.set_spell_checking_languages(&names);
            }
        });
    }
    #[cfg(not(target_os = "linux"))]
    let _ = (window, languages);
}

/// Il correttore segue la lingua dell'app anche nelle finestre già aperte.
pub fn refresh_spell_checking(app: &tauri::AppHandle) {
    use tauri::Manager;
    app.webview_windows().values().for_each(enable_spell_checking);
}

/// Legge un testo con la sintesi vocale di sistema (speech-dispatcher).
#[tauri::command]
pub fn speak(text: String) -> Result<(), String> {
    stop_speaking();
    let text: String = text.chars().take(20_000).collect();
    let language = crate::i18n::locale().split('-').next().unwrap_or("en");
    let mut child = Command::new("spd-say")
        .args(["--wait", "--language", language, "--"])
        .arg(text)
        .spawn()
        .map_err(|_| tr!("speech.needs_dispatcher"))?;
    // Raccolto a fine lettura, per non lasciare processi a metà.
    std::thread::spawn(move || child.wait());
    Ok(())
}

#[tauri::command]
pub fn stop_speaking() {
    let _ = Command::new("spd-say").arg("--cancel").status();
}
