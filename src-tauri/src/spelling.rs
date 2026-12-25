//! La lingua in cui si scrive: riconoscimento locale (nessun testo esce) e dizionari del correttore.

use std::collections::BTreeSet;
use std::path::PathBuf;

use serde::Serialize;
use tauri::WebviewWindow;
use whatlang::{Detector, Lang};

/// I codici di whatlang accanto a quelli a due lettere usati dall'app.
const CODES: &[(Lang, &str)] = &[
    (Lang::Ara, "ar"), (Lang::Bel, "be"), (Lang::Bul, "bg"), (Lang::Cat, "ca"), (Lang::Ces, "cs"),
    (Lang::Dan, "da"), (Lang::Deu, "de"), (Lang::Ell, "el"), (Lang::Eng, "en"), (Lang::Est, "et"),
    (Lang::Fin, "fi"), (Lang::Fra, "fr"), (Lang::Heb, "he"), (Lang::Hin, "hi"), (Lang::Hrv, "hr"),
    (Lang::Hun, "hu"), (Lang::Ind, "id"), (Lang::Ita, "it"), (Lang::Jpn, "ja"), (Lang::Kor, "ko"),
    (Lang::Lit, "lt"), (Lang::Lav, "lv"), (Lang::Nld, "nl"), (Lang::Nob, "nb"), (Lang::Pol, "pl"),
    (Lang::Por, "pt"), (Lang::Ron, "ro"), (Lang::Rus, "ru"), (Lang::Slk, "sk"), (Lang::Slv, "sl"),
    (Lang::Spa, "es"), (Lang::Srp, "sr"), (Lang::Swe, "sv"), (Lang::Tur, "tr"), (Lang::Ukr, "uk"),
    (Lang::Vie, "vi"), (Lang::Cmn, "zh"),
];

/// Sotto queste lettere non si decide niente.
const SHORTEST: usize = 12;
/// Con pochi candidati, sotto questa confidenza il risultato è un tiro a caso.
const CONFIDENCE: f64 = 0.1;

/// La lingua del testo. Con dei candidati sceglie fra quelli; senza, risponde solo se è sicuro.
fn detect(text: &str, candidates: &[String]) -> Option<&'static str> {
    if text.chars().filter(|c| c.is_alphabetic()).count() < SHORTEST {
        return None;
    }
    let allowed: Vec<Lang> = CODES
        .iter()
        .filter(|(_, code)| candidates.iter().any(|c| c == code))
        .map(|(lang, _)| *lang)
        .collect();
    let info = if candidates.is_empty() {
        Detector::new().detect(text).filter(|i| i.is_reliable())?
    } else {
        Detector::with_allowlist(allowed).detect(text).filter(|i| i.confidence() >= CONFIDENCE)?
    };
    CODES.iter().find(|(lang, _)| *lang == info.lang()).map(|(_, code)| *code)
}

#[tauri::command]
pub fn detect_language(text: String, candidates: Vec<String>) -> Option<&'static str> {
    let text: String = text.chars().take(4_000).collect();
    detect(&text, &candidates)
}

/// Dove Enchant cerca i dizionari Hunspell.
fn dictionary_dirs() -> Vec<PathBuf> {
    let home = std::env::var_os("HOME").map(PathBuf::from);
    let config = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from).or_else(|| home.map(|h| h.join(".config")));
    let data = std::env::var("XDG_DATA_DIRS").unwrap_or_else(|_| "/usr/local/share:/usr/share".into());
    config
        .map(|c| c.join("enchant/hunspell"))
        .into_iter()
        .chain(data.split(':').flat_map(|d| {
            ["hunspell", "myspell", "myspell/dicts"].map(|sub| PathBuf::from(d).join(sub))
        }))
        .collect()
}

/// I dizionari installati, col loro nome (`it_IT`).
fn dictionaries() -> BTreeSet<String> {
    dictionary_dirs()
        .iter()
        .filter_map(|dir| std::fs::read_dir(dir).ok())
        .flatten()
        .filter_map(|entry| {
            let path = entry.ok()?.path();
            let name = path.file_stem()?.to_str()?;
            // I `hyph_*.dic` servono a sillabare, non a correggere.
            (path.extension()? == "dic" && !name.starts_with("hyph")).then(|| name.to_string())
        })
        .collect()
}

/// Il dizionario per una lingua: quello del paese preferito, altrimenti il primo.
fn dictionary_for<'a>(all: &'a BTreeSet<String>, code: &str, preferred: &str) -> Option<&'a String> {
    let preferred = preferred.replace('-', "_");
    let of_language = |name: &&String| name.split(['_', '-']).next() == Some(code);
    all.iter()
        .find(|name| of_language(name) && **name == preferred)
        .or_else(|| all.iter().find(of_language))
}

#[derive(Serialize)]
pub struct SpellInfo {
    /// Solo su Linux il correttore si sceglie da qui; altrove fa il sistema.
    supported: bool,
    dictionaries: Vec<String>,
}

#[tauri::command]
pub fn spell_info() -> SpellInfo {
    SpellInfo {
        supported: cfg!(target_os = "linux"),
        dictionaries: dictionaries().into_iter().collect(),
    }
}

/// Imposta il correttore sulla lingua in cui si scrive; `None` torna alla scelta di partenza.
/// Risponde `false` se manca il dizionario.
#[tauri::command]
pub fn set_spell_language(window: WebviewWindow, code: Option<String>) -> bool {
    let Some(code) = code else {
        crate::desktop_extras::enable_spell_checking(&window);
        return true;
    };
    let all = dictionaries();
    let Some(dictionary) = dictionary_for(&all, &code, crate::i18n::locale()) else {
        return false;
    };
    crate::desktop_extras::check_spelling_in(&window, &[dictionary]);
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    fn codes(list: &[&str]) -> Vec<String> {
        list.iter().map(|c| c.to_string()).collect()
    }

    #[test]
    fn short_mail_sentences_are_recognised_among_the_candidates() {
        let candidates = codes(&["it", "en"]);
        for (want, text) in [
            ("it", "Ciao Marco, ci vediamo domani"),
            ("it", "ti mando il file in allegato"),
            ("it", "Buongiorno, confermo la riunione di venerdì alle dieci."),
            ("en", "Hi John, see you tomorrow"),
            ("en", "please find the file attached"),
            ("en", "Thanks a lot, talk soon"),
        ] {
            assert_eq!(detect(text, &candidates), Some(want), "{text}");
        }
    }

    #[test]
    fn too_little_text_decides_nothing() {
        assert_eq!(detect("ok, ciao", &codes(&["it", "en"])), None);
    }

    #[test]
    fn the_preferred_country_wins_then_the_first() {
        let all: BTreeSet<String> = ["en_GB", "en_US", "it_IT"].map(String::from).into();
        assert_eq!(dictionary_for(&all, "en", "en-US").unwrap(), "en_US");
        assert_eq!(dictionary_for(&all, "en", "it-IT").unwrap(), "en_GB");
        assert_eq!(dictionary_for(&all, "fr", "fr-FR"), None);
    }
}
