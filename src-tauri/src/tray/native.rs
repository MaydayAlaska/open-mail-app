//! Windows e macOS: l'area di notifica di Tauri.

use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::AppHandle;

const ID: &str = "mail";

fn create(app: &AppHandle) -> tauri::Result<()> {
    let open = MenuItem::with_id(app, "open", super::OPEN_LABEL, true, None::<&str>)?;
    let quit = MenuItem::with_id(app, "quit", super::QUIT_LABEL, true, None::<&str>)?;
    TrayIconBuilder::with_id(ID)
        // Su macOS il colore segue la barra dei menu.
        .icon_templated(super::PLAIN)
        .tooltip("Mail")
        .menu(&Menu::with_items(app, &[&open, &quit])?)
        // Il clic sinistro riapre; il menu resta al destro.
        .show_menu_on_left_click(false)
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click { button: MouseButton::Left, button_state: MouseButtonState::Up, .. } = event {
                super::show(tray.app_handle());
            }
        })
        .on_menu_event(|app, event| match event.id().as_ref() {
            "open" => super::show(app),
            "quit" => app.exit(0),
            _ => {}
        })
        .build(app)
        .map(drop)
}

pub fn show_icon(app: &AppHandle) -> Result<(), String> {
    let result = match app.tray_by_id(ID) {
        Some(tray) => tray.set_visible(true),
        None => create(app),
    };
    result.map_err(|e| e.to_string())
}

pub fn mark_unread(app: &AppHandle) {
    if let Some(tray) = app.tray_by_id(ID) {
        let _ = tray.set_icon(Some(super::UNREAD));
    }
}

pub fn remove(app: &AppHandle) {
    if let Some(tray) = app.tray_by_id(ID) {
        let _ = tray.set_icon(Some(super::PLAIN));
        let _ = tray.set_visible(false);
    }
}
