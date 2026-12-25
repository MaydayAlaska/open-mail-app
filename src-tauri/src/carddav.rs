//! Rubriche CardDAV: dove sono (RFC 6764) e come aggiungere, modificare o eliminare un contatto.

use std::time::Duration;

use reqwest::{Client, Method, Url};

use crate::contacts::{Details, MAX_RESPONSE};

/// Ogni account ha la sua password, separata da quella della posta.
pub fn keyring_id(book: &str) -> Result<String, String> {
    let safe = !book.is_empty() && book.chars().all(|c| c.is_ascii_alphanumeric() || "-_.@+".contains(c));
    if !safe || book.contains("..") || book == "." {
        return Err(tr!("carddav.invalid_address_book").into());
    }
    Ok(format!("carddav-{book}"))
}

pub fn client() -> Result<Client, String> {
    Client::builder()
        .https_only(true)
        .timeout(Duration::from_secs(30))
        // I rinvii si seguono a mano: le credenziali non vanno a un altro dominio.
        .redirect(reqwest::redirect::Policy::none())
        .build()
        .map_err(|e| e.to_string())
}

/// `host` è `domain` o un suo sottodominio.
fn within(host: &str, domain: &str) -> bool {
    host == domain || host.strip_suffix(domain).is_some_and(|rest| rest.ends_with('.'))
}

async fn propfind(
    client: &Client,
    mut url: Url,
    domain: &str,
    auth: (&str, &str),
    depth: &str,
    prop: &str,
) -> Result<(Url, String), String> {
    let method = Method::from_bytes(b"PROPFIND").map_err(|e| e.to_string())?;
    let body = format!(
        r#"<?xml version="1.0" encoding="utf-8"?><D:propfind xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:carddav"><D:prop>{prop}</D:prop></D:propfind>"#
    );
    for _ in 0..5 {
        if url.scheme() != "https" || !url.host_str().is_some_and(|h| within(h, domain)) {
            return Err(tr!("carddav.the_server_redirects_outside", domain = domain));
        }
        let mut response = client
            .request(method.clone(), url.clone())
            .basic_auth(auth.0, Some(auth.1))
            .header("Depth", depth)
            .header("Content-Type", "application/xml; charset=utf-8")
            .body(body.clone())
            .send()
            .await
            .map_err(|e| tr!("carddav.address_book_unreachable", e = e))?;
        if response.status().is_redirection() {
            let next = response.headers().get("location").and_then(|v| v.to_str().ok());
            url = next.and_then(|n| url.join(n).ok()).ok_or(tr!("carddav.invalid_redirect_from_the_server"))?;
            continue;
        }
        if !response.status().is_success() {
            return Err(tr!("carddav.the_book_answered", status = response.status()));
        }
        let mut text = Vec::new();
        while let Some(chunk) = response.chunk().await.map_err(|e| e.to_string())? {
            text.extend_from_slice(&chunk);
            if text.len() > MAX_RESPONSE {
                return Err(tr!("carddav.the_address_book_response_is_too").into());
            }
        }
        return Ok((url, String::from_utf8_lossy(&text).into_owned()));
    }
    Err(tr!("carddav.too_many_redirects_from_the_server").into())
}

/// Il contenuto degli elementi con questo nome, qualunque sia il prefisso dello spazio dei nomi.
pub(crate) fn elements<'a>(xml: &'a str, name: &str) -> Vec<&'a str> {
    let mut out = Vec::new();
    let mut start = None;
    let mut at = 0;
    while let Some(open) = xml[at..].find('<').map(|i| at + i) {
        let Some(close) = xml[open..].find('>').map(|i| open + i) else { break };
        let tag = &xml[open + 1..close];
        let closing = tag.starts_with('/');
        let local = tag.trim_start_matches('/').split([' ', '/', '\n', '\r', '\t']).next().unwrap_or("");
        if local.rsplit(':').next() == Some(name) {
            match (closing, start) {
                (true, Some(from)) => {
                    out.push(&xml[from..open]);
                    start = None;
                }
                (false, None) if !tag.ends_with('/') => start = Some(close + 1),
                _ => {}
            }
        }
        at = close + 1;
    }
    out
}

fn href_in(xml: &str, property: &str) -> Option<String> {
    let inner = elements(xml, property).into_iter().next()?;
    Some(elements(inner, "href").first()?.trim().replace("&amp;", "&"))
}

/// La prima risposta il cui tipo è una rubrica.
fn book_href(xml: &str) -> Option<String> {
    elements(xml, "response").into_iter().find_map(|r| {
        let kind = elements(r, "resourcetype").into_iter().next()?;
        kind.contains("addressbook").then(|| elements(r, "href").first().map(|h| h.trim().replace("&amp;", "&")))?
    })
}

/// Servizi la cui rubrica non sta sul dominio della posta: (dominio della posta, server della rubrica).
const KNOWN: [(&str, &str); 1] = [("aruba.it", "syncdav.aruba.it")];

/// Senza CardDAV con password: richiedono OAuth, o non offrono una rubrica.
const UNSUPPORTED: [&str; 12] = [
    "gmail.com", "googlemail.com", "google.com", "outlook.com", "outlook.it", "hotmail.com", "hotmail.it",
    "live.com", "office365.com", "proton.me", "protonmail.com", "127.0.0.1",
];

/// I server su cui cercare la rubrica di una casella, in ordine; vuoto se resta solo la locale.
pub fn candidates(email: &str, incoming: &str) -> Vec<String> {
    let Some((_, domain)) = email.rsplit_once('@') else { return Vec::new() };
    let hosts = [domain.trim().to_ascii_lowercase(), incoming.trim().to_ascii_lowercase()];
    if hosts.iter().any(|h| UNSUPPORTED.iter().any(|u| within(h, u))) {
        return Vec::new();
    }
    // La PEC di Aruba non è verificata: per lei si cerca solo sul dominio.
    let pec = hosts.iter().any(|h| h.split('.').any(|part| part == "pec"));
    if let Some((_, server)) = KNOWN.iter().find(|(mail, _)| !pec && hosts.iter().any(|h| within(h, mail))) {
        return vec![(*server).to_string()];
    }
    let mut out: Vec<String> = hosts.into_iter().filter(|h| !h.is_empty()).collect();
    out.dedup();
    out
}

/// Il testo della conferma: tutti i server a cui la password può andare, senza caratteri che ne
/// nascondano una parte.
pub fn consent(email: &str, incoming: &str, servers: &[String]) -> String {
    let shown = |text: &str| -> String {
        text.chars().filter(|c| !c.is_control() && !crate::is_invisible(*c)).take(120).collect()
    };
    let list: Vec<String> = servers.iter().map(|s| format!("• {}", shown(s))).collect();
    tr!("carddav.mail_will_use_the_mail_password", p0 = shown(email), p1 = shown(incoming), p2 = list.join("\n"))
}

/// Cerca la rubrica di `username` su `server`; le credenziali restano in quel dominio.
pub async fn discover(server: &str, username: &str, password: &str) -> Result<String, String> {
    match discover_from(server, "/.well-known/carddav", username, password).await {
        // Alcuni server rispondono solo dalla radice.
        Err(first) => discover_from(server, "/", username, password).await.map_err(|_| first),
        found => found,
    }
}

async fn discover_from(server: &str, path: &str, username: &str, password: &str) -> Result<String, String> {
    let domain = server.to_ascii_lowercase();
    let start = Url::parse(&format!("https://{domain}{path}")).map_err(|_| tr!("carddav.invalid_server"))?;
    if start.host_str() != Some(domain.as_str()) {
        return Err(tr!("carddav.invalid_server").into());
    }
    let client = client()?;
    let auth = (username, password);
    let missing = tr!("carddav.the_server_does_not_say_where");
    let (url, xml) = propfind(&client, start, &domain, auth, "0", "<D:current-user-principal/>").await?;
    let principal = href_in(&xml, "current-user-principal").and_then(|h| url.join(&h).ok()).ok_or_else(|| missing.clone())?;
    let (url, xml) = propfind(&client, principal, &domain, auth, "0", "<C:addressbook-home-set/>").await?;
    let home = href_in(&xml, "addressbook-home-set").and_then(|h| url.join(&h).ok()).ok_or_else(|| missing.clone())?;
    let (url, xml) = propfind(&client, home, &domain, auth, "1", "<D:resourcetype/>").await?;
    let book = book_href(&xml).and_then(|h| url.join(&h).ok()).ok_or_else(|| missing.clone())?;
    if book.scheme() != "https" || !book.host_str().is_some_and(|h| within(h, &domain)) {
        return Err(missing.into());
    }
    Ok(book.into())
}

pub(crate) fn escape(value: &str) -> String {
    let mut out = String::new();
    for c in value.trim().chars() {
        match c {
            '\\' | ';' | ',' => out.extend(['\\', c]),
            '\n' => out.push_str("\\n"),
            c if c.is_control() => out.push(' '),
            c => out.push(c),
        }
    }
    out
}

/// Le righe lunghe di un vCard si spezzano: al massimo 75 byte, senza dividere un carattere.
pub(crate) fn fold(line: &str) -> String {
    let mut out = String::new();
    let mut length = 0;
    for c in line.chars() {
        if length + c.len_utf8() > 74 {
            out.push_str("\r\n ");
            length = 0;
        }
        out.push(c);
        length += c.len_utf8();
    }
    out
}

fn vcard(uid: &str, name: &str, email: &str, details: &Details, photo: Option<&[u8]>) -> Result<String, String> {
    let email = email.trim();
    if !email.contains('@') || email.chars().any(|c| c.is_control() || c.is_whitespace()) {
        return Err(tr!("carddav.invalid_email_address").into());
    }
    let name = if name.trim().is_empty() { email } else { name };
    // Senza nome e cognome distinti il nome intero vale come nome, non come cognome;
    // se è quello dell'azienda, la persona non ha un nome.
    let (first, last) = match (details.first_name.trim(), details.last_name.trim()) {
        ("", "") if name.trim() == details.org.trim() => ("", ""),
        ("", "") => (name, ""),
        parts => parts,
    };
    let mut card = format!(
        "BEGIN:VCARD\r\nVERSION:3.0\r\nUID:{uid}\r\nFN:{}\r\nN:{};{};;;\r\nEMAIL;TYPE=INTERNET:{email}\r\n",
        escape(name),
        escape(last),
        escape(first)
    );
    let optional = [("TEL", &details.phone), ("ORG", &details.org), ("NOTE", &details.note)];
    for (key, value) in optional.into_iter().filter(|(_, v)| !v.trim().is_empty()) {
        card.push_str(&format!("{key}:{}\r\n", escape(value)));
    }
    if let Some(jpeg) = photo {
        use base64::Engine;
        let data = base64::engine::general_purpose::STANDARD.encode(jpeg);
        card.push_str(&fold(&format!("PHOTO;ENCODING=b;TYPE=JPEG:{data}")));
        card.push_str("\r\n");
    }
    card.push_str("END:VCARD\r\n");
    Ok(card)
}

/// Crea un nuovo contatto nella rubrica, senza mai sovrascriverne uno.
pub async fn add(
    book: &str,
    username: &str,
    password: &str,
    name: &str,
    email: &str,
    details: &Details,
    photo: Option<&[u8]>,
) -> Result<(), String> {
    use ring::rand::{SecureRandom, SystemRandom};
    let mut random = [0u8; 16];
    SystemRandom::new().fill(&mut random).map_err(|_| tr!("carddav.random_numbers_not_available"))?;
    let uid: String = random.iter().map(|b| format!("{b:02x}")).collect();
    let card = vcard(&uid, name, email, details, photo)?;
    let base = format!("{}/", book.trim().trim_end_matches('/'));
    let url = Url::parse(&base).and_then(|u| u.join(&format!("{uid}.vcf"))).map_err(|_| tr!("carddav.invalid_address_book_address"))?;
    let response = client()?
        .put(url)
        .basic_auth(username, Some(password))
        .header("Content-Type", "text/vcard; charset=utf-8")
        .header("If-None-Match", "*")
        .body(card)
        .send()
        .await
        .map_err(|e| tr!("carddav.address_book_unreachable", e = e))?;
    if !response.status().is_success() {
        return Err(tr!("carddav.the_address_book_refused_the_contact", p0 = response.status()));
    }
    Ok(())
}

/// L'indirizzo di una scheda: sullo stesso server della rubrica, e mai una cartella.
fn card_url(book: &str, href: &str) -> Result<Url, String> {
    let base = Url::parse(&format!("{}/", book.trim().trim_end_matches('/'))).map_err(|_| tr!("carddav.invalid_address_book_address"))?;
    let url = base.join(href).map_err(|_| tr!("carddav.invalid_contact"))?;
    if url.scheme() != "https" || url.origin() != base.origin() || url.path().ends_with('/') {
        return Err(tr!("carddav.invalid_contact").into());
    }
    Ok(url)
}

/// Senza versione non si scrive: si rischierebbe di cancellare modifiche fatte altrove.
fn versioned(etag: &str) -> Result<&str, String> {
    (!etag.is_empty()).then_some(etag).ok_or_else(|| tr!("carddav.update_the_address_book_and_try").into())
}

fn refused(status: reqwest::StatusCode) -> String {
    if status == reqwest::StatusCode::PRECONDITION_FAILED {
        tr!("carddav.the_contact_was_changed_elsewhere_update").into()
    } else {
        tr!("carddav.the_address_book_refused_the_change", status = status)
    }
}

pub async fn update(
    book: &str,
    username: &str,
    password: &str,
    href: &str,
    etag: &str,
    change: crate::vcard_edit::Change<'_>,
) -> Result<(), String> {
    let url = card_url(book, href)?;
    let etag = versioned(etag)?;
    let unreachable = |e: reqwest::Error| tr!("carddav.address_book_unreachable", e = e);
    let client = client()?;
    let response = client.get(url.clone()).basic_auth(username, Some(password)).send().await.map_err(unreachable)?;
    if !response.status().is_success() {
        return Err(tr!("carddav.contact_not_found_on_the_server", p0 = response.status()));
    }
    let card = response.text().await.map_err(unreachable)?;
    if card.len() > MAX_RESPONSE {
        return Err(tr!("carddav.card_too_large").into());
    }
    let response = client
        .put(url)
        .basic_auth(username, Some(password))
        .header("Content-Type", "text/vcard; charset=utf-8")
        .header("If-Match", etag)
        .body(crate::vcard_edit::apply(&card, change)?)
        .send()
        .await
        .map_err(unreachable)?;
    response.status().is_success().then_some(()).ok_or_else(|| refused(response.status()))
}

pub async fn delete(book: &str, username: &str, password: &str, href: &str, etag: &str) -> Result<(), String> {
    let response = client()?
        .delete(card_url(book, href)?)
        .basic_auth(username, Some(password))
        .header("If-Match", versioned(etag)?)
        .send()
        .await
        .map_err(|e| tr!("carddav.address_book_unreachable", e = e))?;
    response.status().is_success().then_some(()).ok_or_else(|| refused(response.status()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn each_book_has_its_own_password() {
        assert_eq!(keyring_id("acc-1").unwrap(), "carddav-acc-1");
        assert!(keyring_id("a:b").is_err() && keyring_id("../x").is_err() && keyring_id("").is_err());
    }

    #[test]
    fn credentials_stay_in_the_domain() {
        assert!(within("dav.example.com", "example.com") && within("example.com", "example.com"));
        assert!(!within("badexample.com", "example.com") && !within("example.com.evil.net", "example.com"));
    }

    #[test]
    fn knows_where_to_look() {
        assert_eq!(candidates("a@miodominio.it", "imaps.aruba.it"), ["syncdav.aruba.it"]);
        assert_eq!(candidates("a@esempio.org", "mail.esempio.org"), ["esempio.org", "mail.esempio.org"]);
        assert!(candidates("a@gmail.com", "imap.gmail.com").is_empty());
        assert!(candidates("a@azienda.it", "imap.gmail.com").is_empty());
        assert_eq!(candidates("a@pec.it", "imaps.pec.aruba.it"), ["pec.it", "imaps.pec.aruba.it"]);
    }

    #[test]
    fn the_confirmation_names_every_server() {
        let text = consent("a@e.it", "mail.e.it", &["e.it".into(), "evil\u{202e}.net\nx".into()]);
        assert!(text.contains("• e.it\n• evil.netx") && text.contains("a@e.it") && !text.contains('\u{202e}'));
    }

    #[test]
    fn reads_the_discovery_answers() {
        let xml = r#"<d:multistatus xmlns:d="DAV:"><d:response><d:href>/h/</d:href><d:propstat><d:prop><d:resourcetype><d:collection/></d:resourcetype></d:prop></d:propstat></d:response>
<d:response><d:href>/h/contatti/</d:href><d:propstat><d:prop><d:resourcetype><d:collection/><card:addressbook xmlns:card="urn:ietf:params:xml:ns:carddav"/></d:resourcetype></d:prop></d:propstat></d:response></d:multistatus>"#;
        assert_eq!(book_href(xml).as_deref(), Some("/h/contatti/"));
        let principal = "<A:current-user-principal><A:href>/p/anna/</A:href></A:current-user-principal>";
        assert_eq!(href_in(principal, "current-user-principal").as_deref(), Some("/p/anna/"));
    }

    #[test]
    fn only_touches_cards_of_the_book() {
        let book = "https://dav.e.it/b/anna/";
        assert!(card_url(book, "/b/anna/1.vcf").is_ok());
        assert!(card_url(book, "https://evil.net/1.vcf").is_err() && card_url(book, "/b/anna/").is_err());
        assert!(card_url(book, "").is_err() && versioned("").is_err());
        assert!(fold(&"è".repeat(100)).split("\r\n").all(|l| l.len() <= 75));
    }

    #[test]
    fn writes_a_safe_vcard() {
        let none = Details::default();
        let card = vcard("1", "Verdi; Anna\r\nEMAIL:x@y.it", "anna@e.it", &none, None).unwrap();
        assert_eq!(card.matches("\r\nEMAIL").count(), 1);
        assert!(!card.contains("TEL"));
        assert!(vcard("1", "A", "a@e.it\r\nX:1", &none, None).is_err());
        let full = Details { first_name: "Anna".into(), last_name: "Verdi".into(), note: "a\nb".into(), ..none };
        let card = vcard("1", "Anna Verdi", "anna@e.it", &full, None).unwrap();
        assert!(card.contains("N:Verdi;Anna;;;") && card.contains("NOTE:a\\nb\r\n"));
        let company = Details { org: "Acme".into(), ..Details::default() };
        assert!(vcard("1", "Acme", "info@e.it", &company, None).unwrap().contains("N:;;;;"));
        let card = vcard("1", "Acme", "info@e.it", &company, Some(&[0xFF; 200])).unwrap();
        assert!(card.contains("PHOTO;ENCODING=b;TYPE=JPEG:") && card.lines().all(|l| l.len() <= 75));
    }
}
