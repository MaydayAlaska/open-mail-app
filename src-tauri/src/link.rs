//! Apertura nel browser dei collegamenti di un messaggio.

use tauri::AppHandle;

use crate::{confirm, external};

/// Il collegamento è ammesso solo se è un indirizzo web senza caratteri di controllo.
fn allowed(url: &str) -> bool {
    let lower = url.to_ascii_lowercase();
    (lower.starts_with("https://") || lower.starts_with("http://")) && !url.chars().any(char::is_control)
}

fn is_plain_http(url: &str) -> bool {
    url.to_ascii_lowercase().starts_with("http://")
}

/// Apre un collegamento di un messaggio nel browser. Un indirizzo `http://` non è cifrato: chi è sulla
/// stessa rete può leggere o cambiare la pagina, perciò prima si chiede conferma, con l'indirizzo intero.
#[tauri::command]
pub async fn open_link(app: AppHandle, url: String) -> Result<(), String> {
    if !allowed(&url) {
        return Err("Collegamento non ammesso.".into());
    }
    if is_plain_http(&url) {
        let shown: String = url.chars().filter(|c| !crate::is_invisible(*c)).take(300).collect();
        let message = format!(
            "Questo collegamento non è cifrato (http://): chi è sulla tua rete potrebbe leggere o modificare la pagina.\n\n{shown}"
        );
        // Chi annulla ha deciso: non è un errore da mostrare.
        if confirm::ask(app, "Aprire un collegamento non cifrato?", message).await.is_err() {
            return Ok(());
        }
    }
    external::open(&url).map_err(|e| format!("Impossibile aprire il collegamento: {e}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_web_addresses_are_allowed() {
        assert!(allowed("https://esempio.it/a?b=1"));
        assert!(allowed("HTTP://esempio.it"));
        for bad in ["javascript:x()", "file:///etc/passwd", "data:text/html,x", "https://a.it/\nb", "ftp://a.it", ""] {
            assert!(!allowed(bad), "{bad}");
        }
    }

    #[test]
    fn only_plain_http_asks_for_confirmation() {
        assert!(is_plain_http("http://esempio.it"));
        assert!(is_plain_http("HTTP://esempio.it"));
        assert!(!is_plain_http("https://esempio.it"));
    }
}
