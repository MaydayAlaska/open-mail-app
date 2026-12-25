//! Elenchi di siti malevoli scelti dall'utente. Si scaricano interi e il confronto avviene qui:
//! nessun indirizzo o collegamento dei messaggi esce dal computer.

use std::collections::hash_map::DefaultHasher;
use std::collections::{HashMap, HashSet};
use std::hash::{Hash, Hasher};
use std::path::{Path, PathBuf};
use std::sync::{LazyLock, RwLock};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use reqwest::Url;
use serde::Serialize;
use tauri::Manager;

use crate::sender_check::{is_shared, owned};

#[derive(Clone, Copy)]
enum Format {
    /// Un dominio per riga.
    Domains,
    /// Un collegamento per riga.
    Links,
    /// CSV di URLhaus: il collegamento è il primo campo che ne ha l'aspetto.
    Csv,
}

struct Source {
    id: &'static str,
    name: &'static str,
    description: &'static str,
    /// Ciò che l'utente accetta attivandolo.
    terms: &'static str,
    terms_url: &'static str,
    /// `{key}` è la chiave personale.
    files: &'static [(&'static str, Format)],
    needs_key: bool,
    /// Ogni quanto riscaricare, in ore.
    hours: u64,
}

const SOURCES: &[Source] = &[
    Source {
        id: "phishing-database",
        name: "Phishing.Database",
        description: "Domini e collegamenti di phishing.",
        terms: "Distribuito con licenza MIT.",
        terms_url: "https://github.com/Phishing-Database/Phishing.Database",
        files: &[
            ("https://phish.co.za/latest/phishing-domains-ACTIVE.txt", Format::Domains),
            ("https://phish.co.za/latest/phishing-links-ACTIVE.txt", Format::Links),
        ],
        needs_key: false,
        hours: 24,
    },
    Source {
        id: "phishing-army",
        name: "Phishing Army",
        description: "Domini di phishing raccolti da più fonti.",
        terms: "Gratuito, ma l’uso commerciale, la ridistribuzione e l’automazione possono essere limitati dalle condizioni delle fonti da cui attinge.",
        terms_url: "https://phishing.army/license/",
        files: &[("https://phishing.army/download/phishing-army-domains.txt", Format::Domains)],
        needs_key: false,
        hours: 12,
    },
    Source {
        id: "openphish",
        name: "OpenPhish (feed gratuito)",
        description: "Collegamenti di phishing, aggiornati ogni 12 ore.",
        terms: "Solo per uso personale: sono esclusi gli scopi commerciali, anche di sicurezza e rilevamento, e la cessione dei dati a terzi.",
        terms_url: "https://openphish.com/terms.html",
        files: &[("https://raw.githubusercontent.com/openphish/public_feed/refs/heads/main/feed.txt", Format::Links)],
        needs_key: false,
        hours: 12,
    },
    Source {
        id: "urlhaus",
        name: "URLhaus (abuse.ch)",
        description: "Collegamenti che distribuiscono malware. Serve una chiave personale di auth.abuse.ch.",
        terms: "Gratuito secondo l’uso corretto e per scopi non di lucro; l’uso commerciale può richiedere un abbonamento Spamhaus.",
        terms_url: "https://abuse.ch/terms-of-use/",
        files: &[("https://urlhaus-api.abuse.ch/v2/files/exports/{key}/recent.csv", Format::Csv)],
        needs_key: true,
        hours: 6,
    },
];

/// Un sito che non può esistere, sempre segnalato: serve a mostrare l'avviso nella demo.
static SAMPLE: LazyLock<Entries> = LazyLock::new(|| Entries::read("d sito-pericoloso.example"));

/// Oltre questa misura un file non è un elenco plausibile.
const LARGEST: usize = 80 * 1024 * 1024;
/// Anche chiedendolo a mano non si riscarica più spesso di così.
const FLOOR: u64 = 300;

/// Le voci di un elenco, ridotte a impronte: sono centinaia di migliaia.
#[derive(Default)]
struct Entries(HashSet<u64>);

fn print(kind: char, value: &str) -> u64 {
    let mut hasher = DefaultHasher::new();
    (kind, value).hash(&mut hasher);
    hasher.finish()
}

/// Le righe normalizzate: `d` dominio con i sottodomini, `s` un solo sito, `u` un solo collegamento.
impl Entries {
    fn read(lines: &str) -> Self {
        Self(lines.lines().filter_map(|l| l.split_once(' ')).filter_map(|(k, v)| Some(print(k.chars().next()?, v))).collect())
    }

    fn has(&self, kind: char, value: &str) -> bool {
        self.0.contains(&print(kind, value))
    }

    fn has_host(&self, host: &str) -> bool {
        let host = host.trim_end_matches('.').to_ascii_lowercase();
        if !is_shared(&host) && self.has('s', &host) {
            return true;
        }
        let root = owned(&host).len();
        let mut part = host.as_str();
        while part.len() >= root {
            if !is_shared(part) && self.has('d', part) {
                return true;
            }
            match part.split_once('.') {
                Some((_, rest)) => part = rest,
                None => break,
            }
        }
        false
    }

    fn has_link(&self, link: &str) -> bool {
        link_of(link).is_some_and(|(host, whole)| self.has('u', &whole) || self.has_host(&host))
    }
}

/// Il sito di un collegamento e il collegamento senza ciò che non cambia la pagina.
fn link_of(link: &str) -> Option<(String, String)> {
    let url = Url::parse(link.trim()).ok().filter(|u| matches!(u.scheme(), "http" | "https"))?;
    let host = url.host_str()?.trim_end_matches('.').to_string();
    let port = url.port().map(|p| format!(":{p}")).unwrap_or_default();
    let query = url.query().map(|q| format!("?{q}")).unwrap_or_default();
    let whole = format!("{host}{port}{}{query}", url.path());
    Some((host, whole))
}

/// La riga normalizzata di una voce, se la si capisce.
fn entry(line: &str, format: Format) -> Option<String> {
    let line = line.trim();
    if line.is_empty() || line.starts_with(['#', '!']) {
        return None;
    }
    let link = match format {
        // Nei file di domini capita qualche indirizzo intero: vale come collegamento.
        Format::Domains if !line.starts_with("http://") && !line.starts_with("https://") => {
            let host = line.trim_end_matches('.').to_ascii_lowercase();
            let plain = host.contains('.') && !host.contains(|c: char| c.is_whitespace() || "/:@<>\"".contains(c));
            return plain.then(|| format!("d {}", idna::domain_to_ascii(&host).unwrap_or(host)));
        }
        Format::Domains | Format::Links => line,
        Format::Csv => line.split('"').find(|f| f.starts_with("http://") || f.starts_with("https://"))?,
    };
    let (host, whole) = link_of(link)?;
    // Un collegamento al solo sito dice che è malevolo il sito intero.
    Some(if whole == format!("{host}/") { format!("s {host}") } else { format!("u {whole}") })
}

fn parse(text: &str, format: Format) -> String {
    text.lines().filter_map(|l| entry(l, format)).map(|l| l + "\n").collect()
}

struct Loaded {
    entries: Entries,
    count: usize,
    /// Secondi dal 1970.
    updated: u64,
}

#[derive(Default)]
pub struct Blocklists {
    loaded: RwLock<HashMap<&'static str, Loaded>>,
    errors: RwLock<HashMap<&'static str, String>>,
    /// Un aggiornamento alla volta.
    busy: tokio::sync::Mutex<()>,
}

impl Blocklists {
    fn find(&self, hit: impl Fn(&Entries) -> bool) -> Option<&'static str> {
        let loaded = self.loaded.read().unwrap_or_else(|p| p.into_inner());
        let listed = SOURCES.iter().find(|s| loaded.get(s.id).is_some_and(|l| hit(&l.entries))).map(|s| s.name);
        listed.or_else(|| hit(&SAMPLE).then_some("dimostrativo"))
    }

    /// Il nome dell'elenco che segnala il dominio di un indirizzo di posta.
    pub fn sender(&self, address: &str) -> Option<&'static str> {
        let (_, host) = address.trim().rsplit_once('@')?;
        let host = idna::domain_to_ascii(host).ok()?;
        self.find(|e| e.has_host(&host))
    }

    pub fn link(&self, url: &str) -> Option<&'static str> {
        self.find(|e| e.has_link(url))
    }

    fn keep(&self, id: &'static str, lines: &str, updated: u64) {
        let entries = Entries::read(lines);
        let loaded = Loaded { count: entries.0.len(), entries, updated };
        self.loaded.write().unwrap_or_else(|p| p.into_inner()).insert(id, loaded);
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Status {
    id: &'static str,
    name: &'static str,
    description: &'static str,
    terms: &'static str,
    terms_url: &'static str,
    needs_key: bool,
    has_key: bool,
    entries: usize,
    updated: Option<u64>,
    error: Option<String>,
}

fn key_account(source: &Source) -> String {
    format!("blocklist:{}", source.id)
}

fn key_of(source: &Source) -> Option<String> {
    crate::mail::find_password(&key_account(source)).ok().flatten()
}

fn statuses(lists: &Blocklists) -> Vec<Status> {
    let loaded = lists.loaded.read().unwrap_or_else(|p| p.into_inner());
    let errors = lists.errors.read().unwrap_or_else(|p| p.into_inner());
    SOURCES
        .iter()
        .map(|s| Status {
            id: s.id,
            name: s.name,
            description: s.description,
            terms: s.terms,
            terms_url: s.terms_url,
            needs_key: s.needs_key,
            has_key: s.needs_key && key_of(s).is_some(),
            entries: loaded.get(s.id).map_or(0, |l| l.count),
            updated: loaded.get(s.id).map(|l| l.updated),
            error: errors.get(s.id).cloned(),
        })
        .collect()
}

fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs())
}

fn file_of(dir: &Path, source: &Source) -> PathBuf {
    dir.join(format!("{}.txt", source.id))
}

fn saved(path: &Path) -> Option<(String, u64)> {
    let text = std::fs::read_to_string(path).ok()?;
    let changed = std::fs::metadata(path).ok()?.modified().ok()?;
    Some((text, changed.duration_since(UNIX_EPOCH).ok()?.as_secs()))
}

async fn fetch(client: &reqwest::Client, url: &str) -> Result<String, String> {
    // L'indirizzo può contenere la chiave: negli errori non deve comparire.
    let failed = |e: reqwest::Error| format!("Scaricamento non riuscito: {}", e.without_url());
    let mut response = client.get(url).send().await.map_err(failed)?;
    if !response.status().is_success() {
        return Err(format!("Il servizio ha risposto con un errore ({}).", response.status().as_u16()));
    }
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(failed)? {
        if body.len() + chunk.len() > LARGEST {
            return Err("Il file è troppo grande.".into());
        }
        body.extend_from_slice(&chunk);
    }
    Ok(String::from_utf8_lossy(&body).into_owned())
}

async fn download(source: &Source) -> Result<String, String> {
    let key = match source.needs_key {
        true => key_of(source).ok_or("Manca la chiave.")?,
        false => String::new(),
    };
    let client = reqwest::Client::builder()
        .user_agent("open-mail-app")
        .timeout(Duration::from_secs(120))
        .build()
        .map_err(|e| e.to_string())?;
    let mut lines = String::new();
    for (url, format) in source.files {
        let parsed = parse(&fetch(&client, &url.replace("{key}", &key)).await?, *format);
        // Una pagina di errore o un file vuoto non devono cancellare l'elenco buono.
        if parsed.is_empty() {
            return Err("La risposta non contiene un elenco.".into());
        }
        lines.push_str(&parsed);
    }
    Ok(lines)
}

/// Allinea gli elenchi a quelli scelti: scarica quelli scaduti e cancella quelli disattivati.
/// `force` è l'elenco da aggiornare subito.
#[tauri::command]
pub async fn blocklist_sync(
    app: tauri::AppHandle,
    lists: tauri::State<'_, Blocklists>,
    enabled: Vec<String>,
    force: Option<String>,
) -> Result<Vec<Status>, String> {
    let _busy = lists.busy.lock().await;
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?.join("blocklists");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    for source in SOURCES {
        let path = file_of(&dir, source);
        if !enabled.iter().any(|id| id == source.id) {
            let _ = std::fs::remove_file(&path);
            lists.loaded.write().unwrap_or_else(|p| p.into_inner()).remove(source.id);
            lists.errors.write().unwrap_or_else(|p| p.into_inner()).remove(source.id);
            continue;
        }
        let known = lists.loaded.read().unwrap_or_else(|p| p.into_inner()).get(source.id).map(|l| l.updated);
        let updated = known.or_else(|| {
            let (text, updated) = saved(&path)?;
            lists.keep(source.id, &text, updated);
            Some(updated)
        });
        let wait = if force.as_deref() == Some(source.id) { FLOOR } else { source.hours * 3600 };
        if updated.is_some_and(|at| now().saturating_sub(at) < wait) {
            continue;
        }
        let result = download(source).await.and_then(|lines| {
            // Si scrive a parte e si rinomina: un'interruzione non lascia un elenco a metà.
            let part = path.with_extension("part");
            std::fs::write(&part, &lines).and_then(|_| std::fs::rename(&part, &path)).map_err(|e| e.to_string())?;
            lists.keep(source.id, &lines, now());
            Ok(())
        });
        let mut errors = lists.errors.write().unwrap_or_else(|p| p.into_inner());
        match result {
            Ok(()) => errors.remove(source.id),
            Err(e) => errors.insert(source.id, e),
        };
    }
    Ok(statuses(&lists))
}

#[tauri::command]
pub fn blocklist_status(lists: tauri::State<'_, Blocklists>) -> Vec<Status> {
    statuses(&lists)
}

/// Salva nel portachiavi la chiave di un servizio; vuota la toglie.
#[tauri::command]
pub fn blocklist_set_key(id: String, key: String) -> Result<(), String> {
    let source = SOURCES.iter().find(|s| s.id == id && s.needs_key).ok_or("Servizio sconosciuto.")?;
    let key = key.trim();
    if key.is_empty() {
        return crate::mail::forget_password(&key_account(source));
    }
    if !key.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_') {
        return Err("La chiave contiene caratteri non validi.".into());
    }
    crate::mail::store_password(&key_account(source), key)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn list() -> Entries {
        let domains = parse("# testata\nbad.example\nsites.google.com\ngmail.com\nx.pages.dev\nnot a domain\n", Format::Domains);
        let links = parse("http://solo.example\nhttps://github.com/a/b.exe\nhttps://drive.google.com/u?id=1#x\n", Format::Links);
        Entries::read(&(domains + &links))
    }

    #[test]
    fn finds_listed_sites_and_links() {
        let list = list();
        for link in [
            "https://bad.example/login",
            "http://www.BAD.example./x",
            "https://x.pages.dev/",
            "https://solo.example/qualsiasi",
            "https://github.com/a/b.exe",
            "https://drive.google.com/u?id=1",
        ] {
            assert!(list.has_link(link), "{link}");
        }
    }

    #[test]
    fn one_abuse_does_not_flag_a_shared_service() {
        let list = list();
        for link in [
            "https://gmail.com/",
            "https://sites.google.com/view/a",
            "https://github.com/a/c",
            "https://drive.google.com/u?id=2",
            "https://y.pages.dev/",
            "https://altro.solo.example/",
            "https://notbad.example/",
            "mailto:a@bad.example",
        ] {
            assert!(!list.has_link(link), "{link}");
        }
    }

    #[test]
    fn reads_the_csv_and_refuses_what_is_not_a_list() {
        let csv = "# id,dateadded,url\n\"1\",\"2026-01-01\",\"http://203.0.113.9/a.sh\",\"online\"\n";
        assert_eq!(parse(csv, Format::Csv), "u 203.0.113.9/a.sh\n");
        assert_eq!(parse("http://bad.example/a.php\n", Format::Domains), "u bad.example/a.php\n");
        assert_eq!(parse("<html>\n<body>Errore</body>\n</html>", Format::Domains), "");
        assert_eq!(parse("<html><a href=\"/\">no</a></html>", Format::Links), "");
    }
}
