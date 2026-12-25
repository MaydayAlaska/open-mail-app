//! Linux: `StatusNotifierItem` tramite `ksni`, che a differenza di libappindicator riceve i clic.
//! GNOME (estensione AppIndicator) apre il menu anche col clic singolo: lì si riapre col doppio.

use std::sync::Mutex;

use ksni::blocking::{Handle, TrayMethods};
use ksni::menu::StandardItem;
use tauri::image::Image;
use tauri::AppHandle;

struct MailTray {
    app: AppHandle,
    unread: bool,
}

static ICON: Mutex<Option<Handle<MailTray>>> = Mutex::new(None);

/// La finestra si tocca dal thread principale: da qui, riaprendola, si bloccherebbe il servizio.
fn open(app: &AppHandle) {
    let handle = app.clone();
    let _ = app.run_on_main_thread(move || super::show(&handle));
}

/// Il protocollo vuole i pixel in ordine ARGB.
fn pixmap(image: &Image) -> ksni::Icon {
    ksni::Icon {
        width: image.width() as i32,
        height: image.height() as i32,
        data: image.rgba().chunks_exact(4).flat_map(|p| [p[3], p[0], p[1], p[2]]).collect(),
    }
}

impl ksni::Tray for MailTray {
    fn id(&self) -> String {
        "mail-linux".into()
    }

    fn title(&self) -> String {
        "Mail".into()
    }

    fn tool_tip(&self) -> ksni::ToolTip {
        ksni::ToolTip { title: "Mail".into(), ..Default::default() }
    }

    fn icon_pixmap(&self) -> Vec<ksni::Icon> {
        let image = if self.unread { super::UNREAD } else { super::PLAIN };
        vec![pixmap(&image)]
    }

    fn activate(&mut self, _x: i32, _y: i32) {
        open(&self.app);
    }

    fn menu(&self) -> Vec<ksni::MenuItem<Self>> {
        vec![
            StandardItem {
                label: crate::i18n::text().tray_open.into(),
                activate: Box::new(|tray: &mut Self| open(&tray.app)),
                ..Default::default()
            }
            .into(),
            StandardItem {
                label: crate::i18n::text().tray_quit.into(),
                activate: Box::new(|tray: &mut Self| tray.app.exit(0)),
                ..Default::default()
            }
            .into(),
        ]
    }
}

/// Fallisce se il desktop non ha un'area di notifica.
pub fn show_icon(app: &AppHandle) -> Result<(), String> {
    let mut icon = ICON.lock().map_err(|e| e.to_string())?;
    if icon.as_ref().is_some_and(|handle| !handle.is_closed()) {
        return Ok(());
    }
    let tray = MailTray { app: app.clone(), unread: false };
    // Nel Flatpak il nome D-Bus previsto dal protocollo non si può possedere.
    let sandboxed = std::path::Path::new("/.flatpak-info").exists();
    *icon = Some(tray.disable_dbus_name(sandboxed).spawn().map_err(|e| e.to_string())?);
    Ok(())
}

/// `ksni` richiede il menu a ogni aggiornamento: basta chiederne uno.
pub fn refresh(_app: &AppHandle) {
    if let Ok(icon) = ICON.lock() {
        if let Some(handle) = icon.as_ref() {
            handle.update(|_| {});
        }
    }
}

pub fn mark_unread(_app: &AppHandle) {
    if let Ok(icon) = ICON.lock() {
        if let Some(handle) = icon.as_ref() {
            handle.update(|tray| tray.unread = true);
        }
    }
}

pub fn mark_read(_app: &AppHandle) {
    if let Ok(icon) = ICON.lock() {
        if let Some(handle) = icon.as_ref() {
            handle.update(|tray| tray.unread = false);
        }
    }
}
