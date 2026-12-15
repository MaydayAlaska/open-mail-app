//! Finestra chiusa ma app attiva: resta un'icona nell'area di notifica, finché non si riapre.

use tauri::image::Image;
use tauri::menu::{Menu, MenuItem};
use tauri::tray::TrayIconBuilder;
use tauri::{AppHandle, Manager};

const ID: &str = "mail";
// Le icone `mail` e `mail-dot` di Lucide, rese in PNG dagli SVG accanto.
const PLAIN: Image<'static> = tauri::include_image!("icons/tray/mail.png");
const UNREAD: Image<'static> = tauri::include_image!("icons/tray/mail-dot.png");

/// Senza un'area di notifica (GNOME privo di estensione) la finestra nascosta non si ritroverebbe.
#[cfg(target_os = "linux")]
fn host_available() -> bool {
    use gtk::gio;
    use gtk::glib::prelude::ToVariant;

    let Ok(bus) = gio::bus_get_sync(gio::BusType::Session, gio::Cancellable::NONE) else {
        return false;
    };
    bus.call_sync(
        Some("org.freedesktop.DBus"),
        "/org/freedesktop/DBus",
        "org.freedesktop.DBus",
        "NameHasOwner",
        Some(&("org.kde.StatusNotifierWatcher",).to_variant()),
        None,
        gio::DBusCallFlags::NONE,
        1000,
        gio::Cancellable::NONE,
    )
    .ok()
    .and_then(|reply| reply.child_value(0).get::<bool>())
    .unwrap_or(false)
}

#[cfg(not(target_os = "linux"))]
fn host_available() -> bool {
    true
}

fn create(app: &AppHandle) -> tauri::Result<()> {
    let open = MenuItem::with_id(app, "open", "Apri Mail", true, None::<&str>)?;
    let quit = MenuItem::with_id(app, "quit", "Esci da Mail", true, None::<&str>)?;
    TrayIconBuilder::with_id(ID)
        // Su macOS il colore segue la barra dei menu.
        .icon_templated(PLAIN)
        .tooltip("Mail")
        .menu(&Menu::with_items(app, &[&open, &quit])?)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "open" => show(app),
            "quit" => app.exit(0),
            _ => {}
        })
        .build(app)
        .map(drop)
}

/// Riporta la finestra principale davanti e toglie l'icona.
pub fn show(app: &AppHandle) {
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_focus();
    }
    if let Some(tray) = app.tray_by_id(ID) {
        let _ = tray.set_icon(Some(PLAIN));
        let _ = tray.set_visible(false);
    }
}

/// Nasconde la finestra. Se l'icona non si può mostrare torna un errore e la finestra resta.
#[tauri::command]
pub fn hide_to_tray(app: AppHandle) -> Result<(), String> {
    const UNAVAILABLE: &str = "L’area di notifica non è disponibile.";
    if !host_available() {
        return Err(UNAVAILABLE.into());
    }
    match app.tray_by_id(ID) {
        Some(tray) => tray.set_visible(true).map_err(|e| e.to_string())?,
        // Senza libayatana-appindicator la libreria va in panico invece di tornare un errore.
        None => std::panic::catch_unwind(std::panic::AssertUnwindSafe(|| create(&app)))
            .map_err(|_| UNAVAILABLE.to_string())?
            .map_err(|e| e.to_string())?,
    }
    let window = app.get_webview_window("main").ok_or(UNAVAILABLE)?;
    window.hide().map_err(|e| e.to_string())
}

/// Posta arrivata a finestra nascosta: l'icona lo segnala fino alla riapertura.
#[tauri::command]
pub fn tray_new_mail(app: AppHandle) {
    let hidden = app.get_webview_window("main").is_some_and(|w| !w.is_visible().unwrap_or(true));
    if let Some(tray) = app.tray_by_id(ID).filter(|_| hidden) {
        let _ = tray.set_icon(Some(UNREAD));
    }
}

#[tauri::command]
pub fn quit_app(app: AppHandle) {
    app.exit(0);
}
