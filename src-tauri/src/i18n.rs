//! I testi che il backend mostra da sé: un file per lingua in `locales/`.
//! La lingua la decide il frontend con `set_language`.

use std::collections::HashMap;
use std::fmt::Display;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::OnceLock;

use tauri::AppHandle;

include!(concat!(env!("OUT_DIR"), "/locales.rs"));

/// Il testo di una chiave nella lingua attiva: `tr!("mail.chiave", e = errore)`.
macro_rules! tr {
    ($key:literal $(, $name:ident = $value:expr)* $(,)?) => {
    {
        // In un `let`: i riferimenti ai valori non devono sopravvivere (le attese chiedono `Send`).
        let text = $crate::i18n::translate($key, &[$((stringify!($name), &$value as &dyn std::fmt::Display)),*]);
        text
    }};
}

struct Catalog {
    code: &'static str,
    texts: HashMap<String, String>,
}

fn catalogs() -> &'static [Catalog] {
    static CATALOGS: OnceLock<Vec<Catalog>> = OnceLock::new();
    CATALOGS.get_or_init(|| {
        LOCALES
            .iter()
            .map(|(code, json)| Catalog {
                code,
                texts: serde_json::from_str(json).expect("locales/: JSON non valido"),
            })
            .collect()
    })
}

const UNSET: usize = usize::MAX;
static ACTIVE: AtomicUsize = AtomicUsize::new(UNSET);

fn position(code: &str) -> Option<usize> {
    let language = |c: &str| c.split(['-', '_', '.']).next().unwrap_or("").to_ascii_lowercase();
    let all = catalogs();
    all.iter()
        .position(|c| c.code.eq_ignore_ascii_case(code))
        .or_else(|| all.iter().position(|c| language(c.code) == language(code)))
}

/// Finché il frontend non sceglie vale la lingua del sistema, o l'inglese.
fn initial() -> usize {
    // I test controllano i testi di riferimento.
    let system = if cfg!(test) {
        "it".to_string()
    } else {
        std::env::var("LC_ALL")
            .or_else(|_| std::env::var("LANG"))
            .unwrap_or_default()
    };
    position(&system).or_else(|| position("en")).unwrap_or(0)
}

fn active() -> &'static Catalog {
    let mut index = ACTIVE.load(Ordering::Relaxed);
    if index == UNSET {
        index = initial();
        ACTIVE.store(index, Ordering::Relaxed);
    }
    &catalogs()[index]
}

/// Il codice completo della lingua attiva, ad esempio `it-IT`.
pub fn locale() -> &'static str {
    let catalog = active();
    catalog.texts.get("_locale").map_or(catalog.code, String::as_str)
}

pub fn translate(key: &str, args: &[(&str, &dyn Display)]) -> String {
    fill(active().texts.get(key).map_or(key, String::as_str), args)
}

/// Un solo passaggio: le graffe dentro i valori restano come sono.
fn fill(text: &str, args: &[(&str, &dyn Display)]) -> String {
    let mut out = String::with_capacity(text.len());
    let mut rest = text;
    while let Some(start) = rest.find('{') {
        out.push_str(&rest[..start]);
        rest = &rest[start..];
        let found = rest.find('}').and_then(|end| {
            let (_, value) = args.iter().find(|(name, _)| *name == &rest[1..end])?;
            Some((end, value))
        });
        match found {
            Some((end, value)) => {
                out.push_str(&value.to_string());
                rest = &rest[end + 1..];
            }
            None => {
                out.push('{');
                rest = &rest[1..];
            }
        }
    }
    out.push_str(rest);
    out
}

/// Un codice sconosciuto lascia la lingua com'è.
fn select(code: &str) -> bool {
    let previous = active().code;
    if let Some(index) = position(code) {
        ACTIVE.store(index, Ordering::Relaxed);
    }
    previous != active().code
}

#[tauri::command]
pub fn set_language(app: AppHandle, code: String) {
    if select(&code) {
        crate::tray::refresh(&app);
        crate::desktop_extras::refresh_spell_checking(&app);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::BTreeSet;

    fn placeholders(text: &str) -> BTreeSet<&str> {
        text.split('{')
            .skip(1)
            .filter_map(|part| part.split_once('}').map(|(name, _)| name))
            .collect()
    }

    #[test]
    fn every_language_has_the_same_texts() {
        let reference = &catalogs()[position("it").unwrap()].texts;
        for catalog in catalogs() {
            let keys: BTreeSet<_> = catalog.texts.keys().collect();
            assert_eq!(keys, reference.keys().collect(), "{}", catalog.code);
            for (key, text) in &catalog.texts {
                assert_eq!(placeholders(text), placeholders(&reference[key]), "{} {key}", catalog.code);
            }
        }
    }

    #[test]
    fn every_key_in_the_code_exists() {
        fn visit(dir: &std::path::Path, missing: &mut Vec<String>) {
            for entry in std::fs::read_dir(dir).unwrap() {
                let path = entry.unwrap().path();
                if path.is_dir() {
                    visit(&path, missing);
                } else if path.file_name().is_some_and(|n| n != "i18n.rs") {
                    let source = std::fs::read_to_string(&path).unwrap();
                    let parts: Vec<&str> = source.split("tr!(").collect();
                    for pair in parts.windows(2) {
                        // Non `include_str!(`, che finisce allo stesso modo.
                        let part = pair[1];
                        if pair[0].ends_with(|c: char| c.is_alphanumeric() || c == '_') {
                            continue;
                        }
                        if let Some(key) = part.trim_start().strip_prefix('"').and_then(|p| p.split('"').next()) {
                            if !catalogs()[0].texts.contains_key(key) {
                                missing.push(key.to_string());
                            }
                        }
                    }
                }
            }
        }
        let mut missing = Vec::new();
        visit(&std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("src"), &mut missing);
        assert!(missing.is_empty(), "{missing:?}");
    }

    #[test]
    fn values_fill_the_placeholders_once() {
        assert_eq!(fill("{a} {b} {c}", &[("a", &"{b}"), ("b", &2)]), "{b} 2 {c}");
    }

    #[test]
    fn a_language_is_found_from_its_system_code() {
        assert_eq!(position("en_US.UTF-8"), position("en"));
        assert_eq!(position("xx"), None);
    }
}
