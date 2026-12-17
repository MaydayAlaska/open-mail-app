//! Avvio all'accesso al computer e, solo in quel caso, avvio nell'area di notifica.

use std::time::Duration;

use tauri::{AppHandle, Manager};
use tauri_plugin_autostart::ManagerExt;

/// Lo aggiunge la voce di avvio automatico: distingue l'accesso dall'apertura a mano.
pub const ARG: &str = "--autostart";

/// All'accesso l'area di notifica può non essere ancora pronta: si riprova per mezzo minuto.
const ATTEMPTS: u32 = 60;
/// Attesa all'accesso prima di mostrare la finestra.
const LOGIN_DELAY: Duration = Duration::from_millis(2500);
const PAUSE: Duration = Duration::from_millis(500);

/// Nel Flatpak la voce di avvio punterebbe a un programma che esiste solo dentro la sandbox.
fn supported() -> bool {
    !std::path::Path::new("/.flatpak-info").exists()
}

fn wants_hidden(app: &AppHandle, args: &[String]) -> bool {
    if !args.iter().any(|a| a == ARG) {
        return false;
    }
    let Ok(dir) = app.path().app_data_dir() else {
        return false;
    };
    let Ok(Some(profile)) = crate::profile::read(&dir) else {
        return false;
    };
    // Con la configurazione iniziale da fare la finestra serve subito.
    profile["onboardingCompleted"] == true && profile["settings"]["startMinimized"] == true
}

/// La finestra nasce invisibile: qui si decide se mostrarla o lasciarla nell'area di notifica.
pub fn open_window(app: &AppHandle, args: &[String]) {
    if !wants_hidden(app, args) {
        if args.iter().any(|a| a == ARG) {
            // All'accesso il compositore e la pagina non sono pronti: mostrata subito la
            // finestra (trasparente) resta vuota finché non la si clicca.
            let app = app.clone();
            std::thread::spawn(move || {
                std::thread::sleep(LOGIN_DELAY);
                let handle = app.clone();
                let _ = app.run_on_main_thread(move || crate::tray::show(&handle));
            });
            return;
        }
        return crate::tray::show(app);
    }
    let app = app.clone();
    std::thread::spawn(move || {
        for _ in 0..ATTEMPTS {
            let (done, result) = std::sync::mpsc::channel();
            let handle = app.clone();
            // L'icona si crea solo dal thread principale.
            let queued = app.run_on_main_thread(move || {
                // Se intanto è stata aperta a mano, resta aperta.
                let opened = handle.get_webview_window("main").is_some_and(|w| w.is_visible().unwrap_or(false));
                let _ = done.send(opened || crate::tray::hide_to_tray(handle.clone()).is_ok());
            });
            if queued.is_err() || result.recv() == Ok(true) {
                return;
            }
            std::thread::sleep(PAUSE);
        }
        // Senza area di notifica: ridotta nella barra, altrimenti non si ritroverebbe.
        if let Some(window) = app.get_webview_window("main") {
            let _ = window.minimize();
            let _ = window.show();
        }
    });
}

/// `None` dove l'avvio all'accesso non si può offrire.
#[tauri::command]
pub fn autostart_enabled(app: AppHandle) -> Option<bool> {
    supported().then(|| app.autolaunch().is_enabled().ok()).flatten()
}

#[tauri::command]
pub fn autostart_set(app: AppHandle, enabled: bool) -> Result<(), String> {
    let manager = app.autolaunch();
    let done = if enabled { manager.enable() } else { manager.disable() };
    done.map_err(|e| format!("Avvio all’accesso non modificato: {e}"))
}
