//! I testi che il backend mostra da sé. La lingua la decide il frontend con `set_language`.

use std::sync::atomic::{AtomicUsize, Ordering};

use tauri::AppHandle;

/// Un campo per testo: una lingua a cui ne manca uno non compila.
pub struct Catalog {
    pub tray_open: &'static str,
    pub tray_quit: &'static str,
    pub tray_unavailable: &'static str,
}

const IT: Catalog = Catalog {
    tray_open: "Apri Mail",
    tray_quit: "Esci da Mail",
    tray_unavailable: "L’area di notifica non è disponibile.",
};

const EN: Catalog = Catalog {
    tray_open: "Open Mail",
    tray_quit: "Quit Mail",
    tray_unavailable: "The notification area is not available.",
};

/// Il primo è quello di partenza, finché il frontend non sceglie.
const CATALOGS: [(&str, &Catalog); 2] = [("it", &IT), ("en", &EN)];

static ACTIVE: AtomicUsize = AtomicUsize::new(0);

pub fn text() -> &'static Catalog {
    CATALOGS[ACTIVE.load(Ordering::Relaxed)].1
}

/// Un codice sconosciuto lascia la lingua com'è.
fn select(code: &str) -> bool {
    let found = CATALOGS.iter().position(|(c, _)| *c == code);
    found.is_some_and(|i| ACTIVE.swap(i, Ordering::Relaxed) != i)
}

#[tauri::command]
pub fn set_language(app: AppHandle, code: String) {
    if select(&code) {
        crate::tray::refresh(&app);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_chosen_language_changes_the_texts() {
        assert!(select("en"));
        assert_eq!(text().tray_quit, "Quit Mail");
        assert!(!select("xx"));
        assert_eq!(text().tray_quit, "Quit Mail");
        assert!(select("it"));
        assert_eq!(text().tray_quit, "Esci da Mail");
    }
}
