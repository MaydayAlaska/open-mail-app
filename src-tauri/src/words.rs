//! Le parole che riconoscono il contenuto della posta: un file per lingua in `words/`.
//! Valgono tutte insieme: la posta arriva in qualsiasi lingua, qualunque sia quella dell'app.

use std::sync::OnceLock;

use serde::{de::IgnoredAny, Deserialize};

include!(concat!(env!("OUT_DIR"), "/words.rs"));

#[derive(Deserialize, Default)]
#[serde(default, deny_unknown_fields)]
pub struct Words {
    pub folders: Folders,
    pub code: Code,
    pub sender: Sender,
    /// Categorie e urgenza: le usa il frontend.
    pub categories: IgnoredAny,
}

/// Nomi di cartella, in minuscolo, per i server che non dicono a che servono.
#[derive(Deserialize, Default)]
#[serde(default, deny_unknown_fields)]
pub struct Folders {
    pub sent: Vec<String>,
    pub drafts: Vec<String>,
    pub trash: Vec<String>,
    pub junk: Vec<String>,
    pub archive: Vec<String>,
}

/// I codici di accesso: come si chiamano, a cosa servono, e cosa invece non lo è.
#[derive(Deserialize, Default)]
#[serde(default, deny_unknown_fields)]
pub struct Code {
    pub called: Vec<String>,
    pub lets_in: Vec<String>,
    pub other: Vec<String>,
}

/// I mittenti: parole che suonano ufficiali, sigle di risposta e inoltro, posta spedita per conto d'altri.
#[derive(Deserialize, Default)]
#[serde(default, deny_unknown_fields)]
pub struct Sender {
    pub official: Vec<String>,
    pub claims: Vec<String>,
    pub passed_on: Vec<String>,
    pub on_behalf: Vec<String>,
}

fn merged() -> Words {
    let mut all = Words::default();
    for (code, json) in WORDS {
        let one: Words = serde_json::from_str(json).unwrap_or_else(|e| panic!("words/{code}.json: {e}"));
        all.folders.sent.extend(one.folders.sent);
        all.folders.drafts.extend(one.folders.drafts);
        all.folders.trash.extend(one.folders.trash);
        all.folders.junk.extend(one.folders.junk);
        all.folders.archive.extend(one.folders.archive);
        all.code.called.extend(one.code.called);
        all.code.lets_in.extend(one.code.lets_in);
        all.code.other.extend(one.code.other);
        all.sender.official.extend(one.sender.official);
        all.sender.claims.extend(one.sender.claims);
        all.sender.passed_on.extend(one.sender.passed_on);
        all.sender.on_behalf.extend(one.sender.on_behalf);
    }
    all
}

pub fn words() -> &'static Words {
    static ALL: OnceLock<Words> = OnceLock::new();
    ALL.get_or_init(merged)
}
