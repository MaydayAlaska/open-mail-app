//! Controllo del mittente e dei collegamenti di un messaggio: tutto in locale, nessun dato esce.
//! Si avvisa solo con un buon motivo, perché un avviso frequente non viene più letto.
//!
//! Adattato da mailwoot (https://github.com/blackshrub/mailwoot, `engine/src/doubt.rs` e
//! `guard.rs`), GPL-3.0 (testo in LICENSE-GPL-3.0). Modificato per Open Mail App il 25/12/2026.

use std::collections::{HashMap, HashSet};
use std::sync::RwLock;

use serde::{Deserialize, Serialize};

use crate::blocklist::Blocklists;

/// Nomi spesso abusati, con i domini che gli appartengono oltre a quelli che ne portano il nome.
const COMPANIES: &[(&str, &[&str])] = &[
    ("PayPal", &[]),
    ("Microsoft", &["microsoftonline.com", "office.com", "office365.com", "outlook.com", "live.com", "sharepointonline.com", "azure.com"]),
    ("Google", &["youtube.com", "googlemail.com", "android.com"]),
    ("Apple", &["icloud.com", "itunes.com", "me.com"]),
    ("Amazon", &["amazonaws.com", "aws.com"]),
    ("Netflix", &[]),
    ("Facebook", &["facebookmail.com", "fb.com", "meta.com", "metamail.com"]),
    ("Instagram", &["facebookmail.com", "meta.com"]),
    ("WhatsApp", &["facebookmail.com", "meta.com"]),
    ("LinkedIn", &[]),
    ("Dropbox", &["dropboxmail.com"]),
    ("Docusign", &["docusign.net"]),
    ("Adobe", &["adobesign.com"]),
    ("eBay", &[]),
    ("Spotify", &[]),
    ("Vinted", &[]),
    ("Coinbase", &[]),
    ("Binance", &[]),
    ("Booking.com", &["booking.com"]),
    ("Revolut", &[]),
    ("N26", &[]),
    ("Poste Italiane", &["posteitaliane.it", "poste.it", "postepay.it"]),
    ("Poste", &["poste.it", "posteitaliane.it", "postepay.it"]),
    ("PostePay", &["poste.it", "posteitaliane.it"]),
    ("Intesa Sanpaolo", &["intesasanpaolo.com"]),
    ("UniCredit", &["unicredit.it", "unicredit.eu", "unicreditgroup.eu"]),
    ("Fineco", &["finecobank.com", "fineco.it"]),
    ("BNL", &["bnl.it"]),
    ("BPER", &["bper.it"]),
    ("Nexi", &[]),
    ("Findomestic", &[]),
    ("Agenzia delle Entrate", &["agenziaentrate.gov.it", "agenziaentrate.it", "agenziaentrateriscossione.gov.it"]),
    ("Agenzia Entrate", &["agenziaentrate.gov.it", "agenziaentrate.it", "agenziaentrateriscossione.gov.it"]),
    ("INPS", &["inps.gov.it"]),
    ("Aruba", &["arubapec.it", "aruba.cloud"]),
    ("BRT", &[]),
    ("Bartolini", &["brt.it"]),
    ("GLS", &["gls-italy.com", "gls-group.eu", "gls-group.com"]),
    ("SDA", &["sda.it", "poste.it"]),
    ("DHL", &[]),
    ("FedEx", &[]),
    ("UPS", &["upsemail.com"]),
    ("Enel", &[]),
    ("Telepass", &[]),
    ("Vodafone", &[]),
    ("Fastweb", &[]),
];

/// Parole che possono stare accanto al nome di un'azienda in un messaggio che vuole sembrare ufficiale.
const OFFICIAL: &[&str] = &[
    "account", "admin", "alert", "alerts", "billing", "care", "center", "centre", "customer", "help", "id", "info",
    "notification", "notifications", "official", "payment", "payments", "security", "service", "services", "support",
    "team", "update", "verification", "no", "reply", "noreply", "inc", "ltd", "llc", "corp", "group", "the", "contact",
    "online", "secure", "helpdesk", "express", "promo", "it", "com", "italia", "italy", "europe", "spa", "srl", "s", "p",
    "a", "assistenza", "cliente", "clienti", "servizio", "servizi", "sicurezza", "notifica", "notifiche", "avviso",
    "avvisi", "supporto", "area", "di", "il", "ufficiale", "verifica", "pagamenti", "banca", "logo",
];

/// Il loro marchio compare nei messaggi di tutti: chi si può seguire o pagare lì.
const EVERYWHERE: &[&str] = &["Google", "Apple", "Amazon", "Facebook", "Instagram", "WhatsApp", "LinkedIn", "Spotify", "UPS", "Booking.com"];

/// Chi inoltra o risponde mostra le immagini del messaggio di partenza.
const PASSED_ON: &[&str] = &["fwd:", "fw:", "re:", "r:", "i:", "aw:", "wg:", "tr:", "rv:", "enc:"];

/// Parole con cui un nome si presenta come una banca o un ufficio.
const CLAIMS: &[&str] = &[
    "bank", "banca", "security", "sicurezza", "billing", "official", "ufficiale", "verification", "verifica", "helpdesk",
    "refund", "rimborso",
];

/// Domini dove chiunque può avere un indirizzo.
const FREE: &[&str] = &[
    "gmail.com", "googlemail.com", "outlook.com", "outlook.it", "hotmail.com", "hotmail.it", "live.com", "live.it",
    "msn.com", "yahoo.com", "yahoo.it", "icloud.com", "me.com", "aol.com", "gmx.com", "gmx.net", "mail.com", "mail.ru",
    "yandex.com", "proton.me", "protonmail.com", "libero.it", "virgilio.it", "tiscali.it", "alice.it", "tin.it",
    "email.it", "fastwebnet.it",
];

/// Siti dove chiunque pubblica o condivide: un abuso non li rende malevoli per intero.
const SHARED: &[&str] = &[
    "google.com", "sites.google.com", "docs.google.com", "drive.google.com", "forms.gle", "storage.googleapis.com",
    "github.com", "github.io", "raw.githubusercontent.com", "gitlab.com", "pages.dev", "workers.dev", "r2.dev",
    "vercel.app", "netlify.app", "web.app", "firebaseapp.com", "weebly.com", "wixsite.com", "wordpress.com",
    "blogspot.com", "dropbox.com", "onedrive.live.com", "1drv.ms", "sharepoint.com", "bit.ly", "t.co", "tinyurl.com",
    "amazonaws.com", "blob.core.windows.net", "web.core.windows.net", "azurewebsites.net", "discordapp.com", "t.me",
];

/// Vero per i grandi servizi comuni, che un elenco non può segnalare per intero.
pub(crate) fn is_shared(host: &str) -> bool {
    FREE.contains(&host)
        || SHARED.contains(&host)
        || COUNTERS.contains(&host)
        || COMPANIES.iter().any(|(name, places)| places.contains(&host) || host == format!("{}.com", plain(name)))
}

/// Parametri dei collegamenti che servono solo a seguire chi clicca.
const FOLLOW: &[&str] = &[
    "fbclid", "gclid", "dclid", "gbraid", "wbraid", "msclkid", "yclid", "igshid", "mc_eid", "mkt_tok", "_hsenc",
    "_hsmi", "vero_id", "oly_anon_id", "oly_enc_id", "ck_subscriber_id",
];

/// Servizi di invio attraverso cui passano i collegamenti di mittenti veri.
const COUNTERS: &[&str] = &[
    "sendgrid.net", "list-manage.com", "mandrillapp.com", "mailgun.org", "sparkpostmail.com", "awstrack.me",
    "klaviyomail.com", "exct.net", "exacttarget.com", "rs6.net", "hubspotemail.net", "hubspotlinks.com",
    "customeriomail.com", "sendinblue.com", "brevo.com", "mailchimp.com", "createsend.com", "cmail19.com",
    "cmail20.com", "safelinks.protection.outlook.com", "urldefense.com", "urldefense.proofpoint.com", "google.com",
    "mimecast.com", "mailup.com",
];

/// Da quanti messaggi in su un dominio a cui non si è mai scritto è comunque noto.
const REGULAR: u32 = 10;

/// Inizio degli indirizzi che scrivono da soli: non sono persone.
const MACHINES: &[&str] = &["noreply", "no-reply", "no_reply", "donotreply", "do-not-reply", "notification", "notifications", "notify", "mailer-daemon", "newsletter"];

/// Una persona o un mittente dell'archivio.
#[derive(Deserialize, Debug)]
pub struct Contact {
    name: String,
    address: String,
    /// Messaggi che le sono stati scritti, e ricevuti da lei.
    sent: u32,
    received: u32,
}

/// Ciò che la propria posta dice su chi è chi. Vuoto finché non si impara.
#[derive(Default)]
struct Known {
    /// Domini noti e indirizzi a cui si scrive.
    own: HashSet<String>,
    /// Domini noti, per la forma del nome che portano.
    places: HashMap<String, String>,
    /// Indirizzi a cui si scrive, per la forma del nome della persona.
    people: HashMap<String, String>,
    /// Aziende che scrivono spesso: nome e dominio.
    companies: Vec<(String, String)>,
}

#[derive(Default)]
pub struct Learned(RwLock<Known>);

fn place_of(address: &str) -> String {
    let address = address.trim().to_lowercase();
    owned(address.rsplit('@').next().unwrap_or_default().trim_end_matches('.')).to_string()
}

/// La parte di un dominio che porta il nome, come la si legge.
fn label_of(place: &str) -> String {
    idna::domain_to_unicode(place).0.split('.').next().unwrap_or_default().to_string()
}

impl Known {
    fn new(contacts: &[Contact], own: &[String]) -> Self {
        let mut known = Self::default();
        let mut places: HashMap<String, (u32, u32)> = own.iter().map(|a| (place_of(a), (u32::MAX, 0))).collect();
        for c in contacts {
            let count = places.entry(place_of(&c.address)).or_default();
            *count = (count.0.saturating_add(c.sent), count.1.saturating_add(c.received));
        }
        let mut places: Vec<_> = places.into_iter().filter(|(_, (sent, received))| *sent > 0 || *received >= REGULAR).collect();
        places.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
        for (place, (sent, _)) in places {
            let label = label_of(&place);
            let form = shape(&label);
            let taken = COMPANIES.iter().any(|(n, _)| n.len() > 4 && plain(n) != label && shape(&plain(n)) == form)
                || known.places.get(&form).is_some_and(|other| label_of(other) != label);
            // Scrivere spesso non rende vero un dominio falso: serve che gli si sia risposto.
            if sent == 0 && taken {
                continue;
            }
            if label.chars().count() > 4 {
                known.places.entry(form).or_insert_with(|| place.clone());
            }
            known.own.insert(place);
        }
        known.own.extend(own.iter().map(|a| a.trim().to_lowercase()));
        for c in contacts {
            let (all, address, place) = (words(&c.name), c.address.trim().to_lowercase(), place_of(&c.address));
            if c.sent > 0 {
                // Una sola parola come «Marco» è il nome di molti.
                if all.len() > 1 {
                    known.people.insert(shape(&c.name), address.clone());
                }
                known.own.insert(address);
            }
            // Il nome di un'azienda sta anche nel suo dominio; quello di chi scrive tramite un servizio no.
            let label = label_of(&place);
            if c.received >= REGULAR && label.chars().count() > 2 && all.concat().contains(&label) && known.own.contains(&place) && !FREE.contains(&place.as_str()) {
                known.companies.push((c.name.clone(), place));
            }
        }
        known
    }
}

#[derive(Debug, PartialEq)]
enum Doubt {
    Imitates { place: String, real: String },
    Mixed { place: String },
    SaysOther { said: String, from: String },
    NotFrom { company: &'static str, place: String },
    Shows { company: String, place: String },
    OtherAddress { name: String, known: String, from: String },
    OtherPlace { name: String, known: String, place: String },
    Private { name: String, place: String },
    Unproven { place: String },
}

#[derive(Serialize, Debug)]
pub struct Warning {
    title: String,
    text: String,
    /// Forte: anche i collegamenti del messaggio chiedono conferma.
    strong: bool,
    /// Fidandosi del mittente l'avviso sparisce. Non vale per il DMARC: anche un mittente fidato si falsifica.
    excused: bool,
}

#[derive(Serialize, Debug)]
pub struct LinkReport {
    /// Il collegamento senza ciò che serve solo a seguire chi clicca.
    url: String,
    /// Il sito scritto nel testo, quando il collegamento porta altrove.
    said: Option<String>,
    /// Il sito dove porta davvero.
    real: Option<String>,
    /// L'elenco di siti malevoli che lo segnala.
    listed: Option<&'static str>,
}

/// La parte di un nome che ha un proprietario: `shop.example.co.uk` è di `example.co.uk`.
pub(crate) fn owned(host: &str) -> &str {
    let dots: Vec<usize> = host.rmatch_indices('.').map(|(at, _)| at).collect();
    // "co.uk", "gov.it" e simili non sono di nessuno.
    let shared = dots.len() > 1 && host.len() - dots[0] == 3 && dots[0] - dots[1] <= 4;
    dots.get(if shared { 2 } else { 1 }).map_or(host, |at| &host[at + 1..])
}

/// La lettera latina a cui questa somiglia.
fn like(c: char) -> char {
    match c {
        'а' | 'α' | 'ɑ' | 'à' | 'á' | 'â' | 'ä' | 'ã' | 'å' => 'a',
        'в' | 'ь' => 'b',
        'с' | 'ϲ' | 'ç' => 'c',
        'ԁ' => 'd',
        'е' | 'ҽ' | 'є' | 'è' | 'é' | 'ê' | 'ë' | '3' => 'e',
        'ɡ' => 'g',
        'һ' | 'н' => 'h',
        'і' | 'ι' | 'ı' | 'ӏ' | 'ì' | 'í' | 'î' | 'ï' | 'l' | 'i' | '1' | '|' => 'l',
        'ј' => 'j',
        'к' | 'κ' => 'k',
        'м' => 'm',
        'п' | 'ո' | 'η' | 'ñ' => 'n',
        'о' | 'ο' | 'σ' | 'ò' | 'ó' | 'ô' | 'ö' | 'õ' | '0' => 'o',
        'р' | 'ρ' => 'p',
        'ԛ' => 'q',
        'г' => 'r',
        'ѕ' | '5' => 's',
        'т' | 'τ' => 't',
        'υ' | 'ս' | 'ù' | 'ú' | 'û' | 'ü' => 'u',
        'ν' | 'ѵ' => 'v',
        'ԝ' | 'ω' => 'w',
        'х' | 'χ' => 'x',
        'у' | 'γ' => 'y',
        c => c,
    }
}

/// Due nomi con la stessa forma sembrano uguali a chi ha fretta.
fn shape(name: &str) -> String {
    let plain: String = name.to_lowercase().chars().map(like).collect();
    let mut out = String::new();
    for c in plain.replace("rn", "m").replace("vv", "w").chars() {
        // "gooogle" e "amazzon"
        if !out.ends_with(c) {
            out.push(c);
        }
    }
    out
}

fn words(name: &str) -> Vec<String> {
    name.split(|c: char| !c.is_alphanumeric()).filter(|w| !w.is_empty()).map(str::to_lowercase).collect()
}

/// Il nome di un'azienda come sta in un indirizzo.
fn plain(name: &str) -> String {
    name.replace(' ', "").to_lowercase()
}

/// Vero se il nome è quello dell'azienda, con accanto solo parole che suonano ufficiali.
fn is_named(name: &[String], company: &str) -> bool {
    let its: Vec<String> = words(company).iter().map(|w| shape(w)).collect();
    let form: Vec<String> = name.iter().map(|w| shape(w)).collect();
    let official = |word: &String| OFFICIAL.iter().any(|o| shape(o) == *word);
    form.windows(its.len())
        .position(|w| w == its)
        .is_some_and(|at| form[..at].iter().chain(&form[at + its.len()..]).all(official))
}

/// Lettere di due alfabeti nella stessa parola.
fn is_mixed(label: &str) -> bool {
    label.chars().any(|c| c.is_ascii_alphabetic()) && label.chars().any(|c| matches!(c, '\u{370}'..='\u{58f}'))
}

fn doubt(known: &Known, name: &str, address: &str, unproven: bool, trusted: bool) -> Option<Doubt> {
    let address = address.trim().to_lowercase();
    let (local, host) = address.rsplit_once('@')?;
    let place = owned(host.trim_end_matches('.'));
    let shown = idna::domain_to_unicode(place).0;
    let found = if trusted { None } else { looks(known, name, local, &address, place, &shown) };
    found.or_else(|| unproven.then(|| Doubt::Unproven { place: shown }))
}

fn looks(known: &Known, name: &str, local: &str, address: &str, place: &str, shown: &str) -> Option<Doubt> {
    // A chi si è già scritto non si guarda altro.
    if known.own.contains(address) {
        return None;
    }
    let label = shown.split('.').next()?;
    let listed = |(company, places): &(&str, &[&str])| plain(company) == label || places.contains(&place);
    let trusted = known.own.contains(place) || COMPANIES.iter().any(listed) || FREE.contains(&place);
    if !trusted {
        if is_mixed(label) {
            return Some(Doubt::Mixed { place: shown.into() });
        }
        let form = shape(label);
        // Un nome corto ha troppi vicini che non vogliono imitare nessuno.
        let company = COMPANIES.iter().map(|(n, _)| *n).find(|n| n.len() > 4 && shape(&plain(n)) == form).map(str::to_string);
        let learned = || known.places.get(&form).filter(|other| label_of(other) != label).cloned();
        if let Some(real) = company.or_else(learned) {
            return Some(Doubt::Imitates { place: shown.into(), real });
        }
    }

    // La posta certificata scrive "Per conto di: indirizzo" e spedisce dal gestore.
    let certified = local == "posta-certificata" && name.to_lowercase().contains("per conto di");
    let said = name
        .split([' ', '<', '>', '(', ')', '[', ']', '"', '\'', ',', ';', ':'])
        .find(|w| w.split_once('@').is_some_and(|(front, end)| !front.is_empty() && end.contains('.')));
    if let Some(said) = said.filter(|_| !certified) {
        let said = said.trim_matches('.').to_lowercase();
        if owned(said.rsplit('@').next().unwrap_or_default()) != place {
            return Some(Doubt::SaysOther { said, from: address.into() });
        }
    }

    let form = words(name);
    let owns = |places: &[&str], company: &str| plain(company) == label || places.contains(&place);
    let named = COMPANIES.iter().filter(|(company, _)| is_named(&form, company)).collect::<Vec<_>>();
    if let Some((company, _)) = named.first() {
        if !named.iter().any(|(company, places)| owns(places, company)) {
            return Some(Doubt::NotFrom { company, place: shown.into() });
        }
    }

    if !known.own.contains(place) {
        let usual = known.companies.iter().find(|(company, its)| is_named(&form, company) && label_of(its) != label);
        if let Some((company, its)) = usual {
            return Some(Doubt::OtherPlace { name: company.clone(), known: its.clone(), place: shown.into() });
        }
    }

    let machine = MACHINES.iter().any(|m| local.starts_with(m));
    if let Some(usual) = known.people.get(&shape(name)).filter(|_| FREE.contains(&place) && !machine) {
        return Some(Doubt::OtherAddress { name: name.into(), known: usual.clone(), from: address.into() });
    }

    let claims = FREE.contains(&place) && form.iter().any(|w| CLAIMS.contains(&w.as_str()));
    claims.then(|| Doubt::Private { name: name.into(), place: place.into() })
}

/// Il testo alternativo della prima immagine che ne ha uno: di solito è il marchio di chi scrive.
fn sign(html: &str) -> Option<String> {
    let alt = |tag: &str| {
        let (_, rest) = tag[..tag.find('>').unwrap_or(tag.len())].split_once("alt=\"")?;
        let words = rest.split('"').next()?.trim();
        (!words.is_empty()).then(|| words.to_string())
    };
    html.split("<img").skip(1).take(8).find_map(alt)
}

/// Un messaggio di uno sconosciuto che porta il marchio di un'azienda che non c'entra col suo dominio.
fn shows(known: &Known, html: &str, subject: &str, address: &str) -> Option<Doubt> {
    let subject = subject.trim_start().to_lowercase();
    if PASSED_ON.iter().any(|sign| subject.starts_with(sign)) {
        return None;
    }
    let address = address.trim().to_lowercase();
    let place = place_of(&address);
    let stranger = !known.own.contains(&address) && (!known.own.contains(&place) || FREE.contains(&place.as_str()));
    if !stranger {
        return None;
    }
    let label = label_of(&place);
    let form = words(&sign(html)?);
    let listed: Vec<_> = COMPANIES.iter().filter(|(company, _)| !EVERYWHERE.contains(company) && is_named(&form, company)).collect();
    if listed.iter().any(|(company, places)| plain(company) == label || places.contains(&place.as_str())) {
        return None;
    }
    let learned = || known.companies.iter().find(|(company, its)| label_of(its) != label && is_named(&form, company)).map(|(company, _)| company.clone());
    let company = listed.first().map(|(company, _)| company.to_string()).or_else(learned)?;
    Some(Doubt::Shows { company, place: idna::domain_to_unicode(&place).0 })
}

/// Il giudizio sull'intero messaggio: il marchio si guarda solo se l'indirizzo non ha già detto di peggio.
fn judge(known: &Known, name: &str, address: &str, subject: &str, html: &str, unproven: bool, trusted: bool) -> Option<Doubt> {
    let found = doubt(known, name, address, unproven, trusted);
    match found {
        None | Some(Doubt::Private { .. } | Doubt::Unproven { .. }) if !trusted => shows(known, html, subject, address).or(found),
        _ => found,
    }
}

fn explain(doubt: Doubt) -> Warning {
    const FAKE: &str = "Il mittente sembra falso";
    let strong = !matches!(doubt, Doubt::Private { .. } | Doubt::Unproven { .. } | Doubt::OtherAddress { .. } | Doubt::OtherPlace { .. } | Doubt::Shows { .. });
    let excused = !matches!(doubt, Doubt::Unproven { .. });
    let (title, text) = match doubt {
        Doubt::Imitates { place, real } => (FAKE.into(), format!("L’indirizzo termina con {place}. Somiglia a {real}, ma è di qualcun altro.")),
        Doubt::Mixed { place } => (FAKE.into(), format!("L’indirizzo termina con {place}, che mescola lettere di alfabeti diversi ma dall’aspetto uguale.")),
        Doubt::SaysOther { said, from } => (FAKE.into(), format!("Il nome mostra {said}, ma il messaggio arriva da {from}.")),
        Doubt::NotFrom { company, place } => (format!("Probabilmente non è {company}"), format!("Il nome dice {company}, ma l’indirizzo termina con {place}.")),
        Doubt::Shows { company, place } => (format!("Probabilmente non è {company}"), format!("Il messaggio mostra il marchio di {company}, ma arriva da {place}.")),
        Doubt::OtherAddress { name, known, from } => (format!("Conosci {name} con un altro indirizzo"), format!("Di solito scrivi a {known}. Questo messaggio arriva da {from}.")),
        Doubt::OtherPlace { name, known, place } => (format!("{name} di solito scrive da un altro dominio"), format!("Finora i suoi messaggi arrivavano da {known}, questo da {place}. Attenzione se non lo aspettavi.")),
        Doubt::Private { name, place } => ("Indirizzo privato".into(), format!("Chiunque può creare un indirizzo su {place} e chiamarlo «{name}». Banche e aziende scrivono dal proprio dominio.")),
        Doubt::Unproven { place } => ("Mittente non confermato".into(), format!("Il tuo servizio di posta non ha potuto confermare che il messaggio arrivi da {place}. Attenzione a collegamenti e richieste di denaro.")),
    };
    Warning { title, text, strong, excused }
}

/// Vero se il servizio di posta ha stabilito che il messaggio non arriva dal dominio che dichiara.
/// Liste e inoltri falliscono per motivi onesti, e ciò scusa solo chi non chiede un controllo severo.
pub fn failed(results: &str, mailing_list: bool) -> bool {
    let small = results.to_ascii_lowercase();
    let has = |wanted: &str| small.split([' ', ';', '\t', '\r', '\n', '(', ')']).any(|w| w == wanted);
    let strict = ["p=quarantine", "p=reject", "action=quarantine", "action=oreject", "action=reject"].into_iter().any(has);
    has("dmarc=fail") && (strict || !mailing_list && !has("arc=pass"))
}

/// I collegamenti di un messaggio già ripulito, dove gli attributi stanno tra virgolette doppie.
fn links(html: &str) -> impl Iterator<Item = String> + '_ {
    html.split("href=\"").skip(1).filter_map(|rest| rest.split('"').next()).map(|link| link.replace("&amp;", "&"))
}

/// L'avviso per un mittente o un collegamento presente in un elenco scelto dall'utente.
fn listed(lists: &Blocklists, address: &str, html: &str) -> Option<Warning> {
    let sender = lists.sender(address).map(|by| (by, "Il dominio del mittente"));
    let (by, what) = sender.or_else(|| links(html).find_map(|l| lists.link(&l)).map(|by| (by, "Un collegamento del messaggio")))?;
    Some(Warning {
        title: "Sito segnalato come pericoloso".into(),
        text: format!("{what} compare nell’elenco {by}. Non aprire collegamenti o allegati se hai dubbi."),
        strong: true,
        excused: true,
    })
}

/// Il nome del computer in un collegamento, o in parole che ne hanno l'aspetto.
fn host(text: &str) -> Option<String> {
    let text = text.trim();
    let rest = text.split_once("://").map_or(text, |(_, rest)| rest);
    let host = rest.split(['/', '?', '#', '\\']).next()?;
    let host = host.rsplit('@').next()?.split(':').next()?.trim_end_matches('.').to_lowercase();
    let end = host.rsplit('.').next()?;
    let is_name = host.contains('.') && !host.contains(char::is_whitespace) && !host.contains("..") && end.chars().count() >= 2 && end.chars().all(char::is_alphabetic);
    is_name.then_some(host)
}

/// Il sito di un collegamento, anche quando è un numero.
fn target(link: &str) -> Option<String> {
    let rest = link.split_once("://")?.1;
    let place = rest.split(['/', '?', '#', '\\']).next()?.rsplit('@').next()?;
    host(link).or_else(|| (!place.is_empty()).then(|| place.to_string()))
}

/// Toglie dal collegamento solo ciò che serve a seguire chi clicca; il resto resta lettera per lettera.
fn clean(link: &str) -> String {
    let (front, mark) = link.split_once('#').map_or((link, None), |(f, m)| (f, Some(m)));
    let Some((place, asked)) = front.split_once('?') else { return link.into() };
    let follows = |part: &&str| {
        let name = part.split('=').next().unwrap_or_default().to_ascii_lowercase();
        name.starts_with("utm_") || FOLLOW.contains(&name.as_str())
    };
    if !asked.split('&').any(|part| follows(&part)) {
        return link.into();
    }
    let kept = asked.split('&').filter(|part| !follows(part)).collect::<Vec<_>>().join("&");
    let mut whole = place.to_string();
    if !kept.is_empty() {
        whole.push('?');
        whole.push_str(&kept);
    }
    if let Some(mark) = mark {
        whole.push('#');
        whole.push_str(mark);
    }
    whole
}

/// Quando il testo del collegamento è un sito e il collegamento porta a un altro: il sito scritto.
fn lies(shown: &str, link: &str) -> Option<String> {
    let shown = shown.trim();
    // Solo un testo che è un indirizzo promette una destinazione: «Paga ora» o «Node.js» no.
    let promises = shown.contains("://") || shown.to_ascii_lowercase().starts_with("www.") || shown.contains('/');
    if !promises || shown.contains(char::is_whitespace) || shown.contains('@') {
        return None;
    }
    let said = host(shown)?;
    let real = target(link)?;
    let counts = COUNTERS.iter().any(|one| real == *one || real.strip_suffix(one).is_some_and(|front| front.ends_with('.')));
    (owned(&said) != owned(&real) && !counts).then_some(said)
}

#[tauri::command]
pub fn learn_senders(learned: tauri::State<'_, Learned>, contacts: Vec<Contact>, own: Vec<String>) {
    let known = Known::new(&contacts, &own);
    *learned.0.write().unwrap_or_else(|p| p.into_inner()) = known;
}

#[tauri::command]
pub fn check_sender(learned: tauri::State<'_, Learned>, lists: tauri::State<'_, Blocklists>, name: String, address: String, subject: String, html: Option<String>, unproven: bool, trusted: bool) -> Option<Warning> {
    let known = learned.0.read().unwrap_or_else(|p| p.into_inner());
    let html = html.as_deref().unwrap_or_default();
    let flagged = if trusted { None } else { listed(&lists, &address, html) };
    flagged.or_else(|| judge(&known, &name, &address, &subject, html, unproven, trusted).map(explain))
}

#[tauri::command]
pub fn inspect_link(lists: tauri::State<'_, Blocklists>, url: String, shown: String) -> LinkReport {
    let cleaned = clean(&url);
    let listed = lists.link(&url).or_else(|| lists.link(&cleaned));
    LinkReport { said: lies(&shown, &url), real: target(&url), url: cleaned, listed }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn of(name: &str, address: &str) -> Option<Doubt> {
        doubt(&Known::default(), name, address, false, false)
    }

    #[test]
    fn sees_names_that_only_look_right() {
        for place in ["paypa1.com", "rnicrosoft.com", "gooogle.com", "arnazon.it", "xn--pypal-4ve.com"] {
            let found = of("", &format!("help@mail.{place}"));
            assert!(matches!(found, Some(Doubt::Imitates { .. } | Doubt::Mixed { .. })), "{place}: {found:?}");
        }
        assert!(matches!(of("ceo@banca.example", "x@gmail.com"), Some(Doubt::SaysOther { .. })));
        for name in ["PayPal", "PayPal Assistenza Clienti", "Poste Italiane S.p.A.", "Agenzia delle Entrate", "INPS", "Pаypal"] {
            assert!(matches!(of(name, "kq81x@secure-login.example"), Some(Doubt::NotFrom { .. })), "{name}");
        }
        assert!(matches!(of("Banca Sicura", "x@libero.it"), Some(Doubt::Private { .. })));
        assert!(matches!(doubt(&Known::default(), "Anna", "anna@ditta.example", true, false), Some(Doubt::Unproven { .. })));
    }

    #[test]
    fn leaves_honest_mail_alone() {
        for (name, address) in [
            ("PayPal", "service@intl.paypal.com"),
            ("PayPal", "service@paypal.it"),
            ("Google", "no-reply@accounts.google.com"),
            ("Poste Italiane", "no-reply@posteitaliane.it"),
            ("Agenzia delle Entrate", "no-reply@agenziaentrate.gov.it"),
            ("INPS", "noreply@postacert.inps.gov.it"),
            ("Amazon.it", "conferma@amazon.it"),
            ("Per conto di: info@ditta.it", "posta-certificata@pec.aruba.it"),
            ("Apple Orchard Farm", "hello@orchard.example"),
            ("Mario Rossi", "mario@libero.it"),
            ("Ups and Downs", "hello@podcast.example"),
            ("", "a@b.example"),
            ("", "non un indirizzo"),
        ] {
            assert_eq!(of(name, address), None, "{name} {address}");
        }
    }

    fn archive() -> Known {
        let one = |name: &str, address: &str, sent, received| Contact { name: name.into(), address: address.into(), sent, received };
        Known::new(
            &[
                one("Anna Verdi", "anna@studionorte.example", 4, 3),
                one("Marco", "marco@gmail.com", 2, 3),
                one("Lumenbank", "no-reply@mail.lumenbank.example", 0, 40),
                one("Lumenbank", "no-reply@lumenbamk.example", 0, 12),
                one("", "a@1umenbank.example", 0, 15),
                one("Negozio", "news@negozio.example", 0, 3),
            ],
            &["io@casamia.example".into()],
        )
    }

    fn learned(name: &str, address: &str) -> Option<Doubt> {
        doubt(&archive(), name, address, false, false)
    }

    #[test]
    fn learns_from_the_archive() {
        assert!(matches!(learned("Anna", "anna@studi0norte.example"), Some(Doubt::Imitates { .. })));
        assert!(matches!(learned("", "a@casam1a.example"), Some(Doubt::Imitates { .. })));
        assert!(matches!(learned("Anna Verdi", "anna.verdi.lavoro@gmail.com"), Some(Doubt::OtherAddress { .. })));
        // Molti messaggi da un dominio falso non lo rendono vero.
        for place in ["lurnenbank.example", "1umenbank.example", "lumenbank-login.example"] {
            let found = learned("Lumenbank", &format!("a@{place}"));
            assert!(matches!(found, Some(Doubt::Imitates { .. } | Doubt::OtherPlace { .. })), "{place}: {found:?}");
        }
    }

    #[test]
    fn leaves_known_senders_alone() {
        for (name, address) in [
            ("Anna Verdi", "anna@studionorte.example"),
            ("Anna Verdi", "notifications@social.example"),
            ("Anna Verdi", "noreply@gmail.com"),
            ("Marco", "marco.altro@gmail.com"),
            ("Lumenbank", "info@lumenbank.example"),
            ("Ufficio", "x@studionorte.example"),
            ("Negozio", "news@altronegozio.example"),
        ] {
            assert_eq!(learned(name, address), None, "{name} {address}");
        }
    }

    #[test]
    fn sees_the_sign_of_a_company() {
        let body = |alt: &str| format!("<p>Ciao</p><img src=\"x\" alt=\"\"><img src=\"cid:1\" alt=\"{alt}\"><img alt=\"DHL\">");
        let of = |alt: &str, address: &str, subject: &str| judge(&archive(), "", address, subject, &body(alt), false, false);
        assert!(matches!(of("PayPal logo", "kq81x@altrove.example", "Pagamento"), Some(Doubt::Shows { .. })));
        assert!(matches!(of("Lumenbank", "kq81x@gmail.com", "Avviso"), Some(Doubt::Shows { .. })), "imparata dall'archivio");
        for (alt, address, subject) in [
            ("PayPal", "service@paypal.it", "Pagamento"),
            ("Poste Italiane", "info@posteitaliane.it", "Avviso"),
            ("Lumenbank", "info@lumenbank.example", "Avviso"),
            ("Instagram", "shop@negozio.example", "Novità"),
            ("PayPal", "kq81x@altrove.example", "Fwd: Pagamento"),
            ("PayPal", "anna@studionorte.example", "Pagamento"),
            ("Le nostre scarpe", "shop@scarpe.example", "Saldi"),
        ] {
            assert_eq!(of(alt, address, subject), None, "{alt} {address}");
        }
        assert_eq!(judge(&archive(), "", "kq81x@altrove.example", "x", &body("PayPal"), false, true), None);
    }

    #[test]
    fn trust_silences_all_but_a_failed_check() {
        assert_eq!(doubt(&Known::default(), "PayPal", "x@secure.example", false, true), None);
        assert!(matches!(doubt(&Known::default(), "PayPal", "x@secure.example", true, true), Some(Doubt::Unproven { .. })));
    }

    #[test]
    fn reads_what_the_mail_service_found() {
        let results = |how: &str| format!("mx.example;\r\n dkim=pass;\r\n dmarc={how} (p=NONE) header.from=b.example");
        assert!(failed(&results("fail"), false));
        assert!(!failed(&results("pass"), false) && !failed(&results("fail"), true) && !failed("", false));
        assert!(!failed(&format!("{}; arc=pass", results("fail")), false));
        assert!(failed(&results("fail").replace("p=NONE", "p=REJECT"), true));
    }

    #[test]
    fn links_lose_what_follows_people() {
        assert_eq!(clean("https://a.com/x?id=5&utm_source=m&fbclid=9#top"), "https://a.com/x?id=5#top");
        assert_eq!(clean("https://a.com/x?UTM_Medium=m"), "https://a.com/x");
        assert_eq!(clean("https://a.com/x?id=5&&b"), "https://a.com/x?id=5&&b");
    }

    #[test]
    fn a_link_that_names_another_place_is_seen() {
        for (shown, link) in [
            ("https://www.banca.it/login", "https://banca.it.evil.ru/login"),
            ("www.banca.it", "http://203.0.113.9/a"),
            ("https://banca.it", "https://banca.it@evil.ru/"),
        ] {
            assert!(lies(shown, link).is_some(), "{shown}");
        }
        for (shown, link) in [
            ("www.banca.it", "https://login.banca.it/a"),
            ("Paga ora", "https://evil.ru"),
            ("Node.js", "https://nodejs.org"),
            ("https://a.com/x", "https://u1.ct.sendgrid.net/ls/click"),
            ("24/7", "https://a.com"),
        ] {
            assert_eq!(lies(shown, link), None, "{shown}");
        }
    }
}
