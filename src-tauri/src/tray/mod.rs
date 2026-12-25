//! Icona nell'area di notifica, presente per tutta la vita dell'app, con la finestra aperta o no.
//! Il clic sull'icona riapre la finestra, il clic destro mostra il menu. L'icona cambia da un
//! sistema all'altro (`platform`); qui c'è ciò che vale per tutti.

#[cfg_attr(target_os = "linux", path = "linux.rs")]
#[cfg_attr(not(target_os = "linux"), path = "native.rs")]
mod platform;

use tauri::image::Image;
use tauri::{AppHandle, Manager};

// Le icone `mail` e `mail-dot` di Lucide, rese in PNG dagli SVG in `icons/tray`.
const PLAIN: Image<'static> = tauri::include_image!("icons/tray/mail.png");
const UNREAD: Image<'static> = tauri::include_image!("icons/tray/mail-dot.png");

/// Mette l'icona all'avvio. Se l'area di notifica non c'è ancora, ci riprova `hide_to_tray`.
pub fn init(app: &AppHandle) {
    let _ = platform::show_icon(app);
}

/// Riscrive il menu dell'icona, dopo un cambio di lingua.
pub fn refresh(app: &AppHandle) {
    platform::refresh(app);
}

/// Riporta la finestra principale davanti e segna la posta come vista.
pub fn show(app: &AppHandle) {
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_focus();
    }
    platform::mark_read(app);
}

/// Nasconde la finestra. Se l'icona non si può mostrare torna un errore e la finestra resta.
#[tauri::command]
pub fn hide_to_tray(app: AppHandle) -> Result<(), String> {
    let unavailable = crate::i18n::text().tray_unavailable;
    platform::show_icon(&app).map_err(|_| unavailable.to_string())?;
    let window = app.get_webview_window("main").ok_or(unavailable)?;
    window.hide().map_err(|e| e.to_string())
}

/// Posta arrivata a finestra nascosta: l'icona lo segnala fino alla riapertura.
#[tauri::command]
pub fn tray_new_mail(app: AppHandle) {
    let hidden = app.get_webview_window("main").is_some_and(|w| !w.is_visible().unwrap_or(true));
    if hidden {
        platform::mark_unread(&app);
    }
}

#[tauri::command]
pub fn quit_app(app: AppHandle) {
    app.exit(0);
}
