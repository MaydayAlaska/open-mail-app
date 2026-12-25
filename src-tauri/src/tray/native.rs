//! Windows e macOS: l'area di notifica di Tauri.

use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{AppHandle, Wry};

const ID: &str = "mail";

fn menu(app: &AppHandle) -> tauri::Result<Menu<Wry>> {
    let text = crate::i18n::text();
    let open = MenuItem::with_id(app, "open", text.tray_open, true, None::<&str>)?;
    let quit = MenuItem::with_id(app, "quit", text.tray_quit, true, None::<&str>)?;
    Menu::with_items(app, &[&open, &quit])
}

fn create(app: &AppHandle) -> tauri::Result<()> {
    TrayIconBuilder::with_id(ID)
        // Su macOS il colore segue la barra dei menu.
        .icon_templated(super::PLAIN)
        .tooltip("Mail")
        .menu(&menu(app)?)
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
        Some(_) => Ok(()),
        None => create(app),
    };
    result.map_err(|e| e.to_string())
}

pub fn refresh(app: &AppHandle) {
    if let (Some(tray), Ok(menu)) = (app.tray_by_id(ID), menu(app)) {
        let _ = tray.set_menu(Some(menu));
    }
}

pub fn mark_unread(app: &AppHandle) {
    if let Some(tray) = app.tray_by_id(ID) {
        let _ = tray.set_icon(Some(super::UNREAD));
    }
}

pub fn mark_read(app: &AppHandle) {
    if let Some(tray) = app.tray_by_id(ID) {
        let _ = tray.set_icon(Some(super::PLAIN));
    }
}
