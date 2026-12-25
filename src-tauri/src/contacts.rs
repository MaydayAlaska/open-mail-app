//! Contatti da una rubrica CardDAV (sola lettura), per completare gli indirizzi.

use std::time::Duration;

use base64::Engine;
use serde::Serialize;

use crate::carddav::elements;
use crate::invite::{property, unfold};

#[derive(Serialize, serde::Deserialize, Debug, PartialEq, Clone, Default)]
#[serde(rename_all = "camelCase", default)]
pub struct Details {
    #[serde(skip_serializing_if = "String::is_empty")]
    pub first_name: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub last_name: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub phone: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub org: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub note: String,
}

/// I componenti di un valore vCard, divisi ai ';' non protetti e senza le barre di protezione.
fn components(value: &str) -> Vec<String> {
    let mut out = vec![String::new()];
    let mut chars = value.chars();
    while let Some(c) = chars.next() {
        match c {
            ';' => out.push(String::new()),
            '\\' => match chars.next() {
                Some('n' | 'N') => out.last_mut().expect("mai vuoto").push('\n'),
                Some(other) => out.last_mut().expect("mai vuoto").push(other),
                None => {}
            },
            c => out.last_mut().expect("mai vuoto").push(c),
        }
    }
    out.iter().map(|s| s.trim().to_string()).collect()
}

#[derive(Serialize, Debug, PartialEq)]
pub struct Contact {
    #[serde(flatten)]
    pub details: Details,
    pub name: String,
    pub email: String,
    /// Dove sta la scheda sul server e in quale versione: serve a modificarla o eliminarla.
    #[serde(skip_serializing_if = "String::is_empty")]
    pub href: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    pub etag: String,
    #[serde(skip)]
    photo: Option<Photo>,
}

/// La foto di un contatto: dentro il vCard o a un indirizzo.
#[derive(Debug, PartialEq, Clone)]
enum Photo {
    Inline(Vec<u8>),
    Url(String),
}

/// Oltre, le foto a un indirizzo non si scaricano.
const MAX_LINKED: usize = 500;

fn photo(value: &str) -> Option<Photo> {
    let value = value.trim();
    if value.starts_with("https://") {
        return Some(Photo::Url(value.to_string()));
    }
    let data = match value.strip_prefix("data:") {
        Some(rest) => rest.split_once(";base64,")?.1,
        None => value,
    };
    let data: String = data.chars().filter(|c| !c.is_whitespace()).collect();
    base64::engine::general_purpose::STANDARD.decode(data).ok().map(Photo::Inline)
}

pub const MAX_RESPONSE: usize = 20 * 1024 * 1024;

const QUERY: &str = r#"<?xml version="1.0" encoding="utf-8"?>
<C:addressbook-query xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:carddav">
<D:prop><D:getetag/><C:address-data/></D:prop></C:addressbook-query>"#;

fn unescape_xml(text: &str) -> String {
    text
        .replace("&#13;", "")
        .replace("&#xD;", "")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", "\"")
        .replace("&apos;", "'")
        .replace("&amp;", "&")
}

/// Le schede di una risposta del server, ciascuna col suo indirizzo e la sua versione.
fn read(body: &str) -> Vec<Contact> {
    let responses = elements(body, "response");
    if responses.is_empty() {
        return parse(body);
    }
    let first = |xml: &str, name: &str| elements(xml, name).first().map(|v| unescape_xml(v.trim())).unwrap_or_default();
    responses
        .into_iter()
        .flat_map(|r| {
            let (href, etag) = (first(r, "href"), first(r, "getetag"));
            let mut contacts = parse(r);
            for contact in &mut contacts {
                (contact.href, contact.etag) = (href.clone(), etag.clone());
            }
            contacts
        })
        .collect()
}

pub(crate) fn parse(body: &str) -> Vec<Contact> {
    let body = unescape_xml(body);
    let mut out = Vec::new();
    let (mut name, mut emails, mut picture) = (String::new(), Vec::new(), None);
    let mut details = Details::default();
    for line in unfold(&body) {
        if line.contains("BEGIN:VCARD") {
            name.clear();
            emails.clear();
            picture = None;
            details = Details::default();
        } else if line.starts_with("END:VCARD") {
            for email in emails.drain(..) {
                out.push(Contact {
                    details: details.clone(),
                    name: name.clone(),
                    email,
                    href: String::new(),
                    etag: String::new(),
                    photo: picture.clone(),
                });
            }
        } else if let Some((key, value)) = property(&line) {
            // I nomi possono avere un gruppo davanti: "item1.EMAIL".
            match key.rsplit('.').next().unwrap_or(key).to_ascii_uppercase().as_str() {
                "FN" => name = value.replace("\\,", ",").trim().to_string(),
                "PHOTO" => picture = photo(value),
                "N" => {
                    let mut parts = components(value).into_iter();
                    details.last_name = parts.next().unwrap_or_default();
                    details.first_name = parts.next().unwrap_or_default();
                }
                // Del telefono e degli altri campi si tiene il primo.
                "TEL" if details.phone.is_empty() => details.phone = value.trim().trim_start_matches("tel:").to_string(),
                "ORG" if details.org.is_empty() => details.org = components(value).swap_remove(0),
                "NOTE" if details.note.is_empty() => details.note = components(value).join(";"),
                "EMAIL" if value.contains('@') => emails.push(value.trim().to_string()),
                _ => {}
            }
        }
    }
    out
}

/// Gli indirizzi della rubrica e, a parte, le foto per indirizzo.
type Book = (Vec<Contact>, Vec<(String, Vec<u8>)>);

pub async fn fetch(url: &str, username: &str, password: &str) -> Result<Book, String> {
    let fail = |e: reqwest::Error| tr!("contacts.address_book_unreachable", e = e);
    let client = reqwest::Client::builder()
        .https_only(true)
        .timeout(Duration::from_secs(60))
        .build()
        .map_err(fail)?;
    let method = reqwest::Method::from_bytes(b"REPORT").map_err(|e| e.to_string())?;
    let mut response = client
        .request(method, url)
        .basic_auth(username, Some(password))
        .header("Depth", "1")
        .header("Content-Type", "application/xml; charset=utf-8")
        .body(QUERY)
        .send()
        .await
        .map_err(fail)?;
    if !response.status().is_success() {
        return Err(format!("La rubrica ha risposto {}. Controlla indirizzo e credenziali.", response.status()));
    }
    // La risposta arriva a pezzi: oltre il limite si smette di leggere.
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(fail)? {
        body.extend_from_slice(&chunk);
        if body.len() > MAX_RESPONSE {
            return Err(tr!("contacts.the_address_book_is_too_large").into());
        }
    }
    let mut contacts = read(&String::from_utf8_lossy(&body));
    let base = reqwest::Url::parse(url).map_err(|e| e.to_string())?;
    let mut photos = Vec::new();
    let mut linked = 0;
    for contact in &mut contacts {
        match contact.photo.take() {
            Some(Photo::Inline(bytes)) => photos.push((contact.email.clone(), bytes)),
            // Le credenziali vanno solo al server della rubrica, e altrove non si va.
            Some(Photo::Url(link)) if linked < MAX_LINKED => {
                let Some(link) = reqwest::Url::parse(&link).ok().filter(|l| l.origin() == base.origin()) else { continue };
                linked += 1;
                let Ok(response) = client.get(link).basic_auth(username, Some(password)).send().await else { continue };
                if let Some(bytes) = crate::avatar::download(response).await {
                    photos.push((contact.email.clone(), bytes));
                }
            }
            _ => {}
        }
    }
    Ok((contacts, photos))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_vcards_inside_the_answer() {
        let xml = "<d:multistatus><C:address-data>BEGIN:VCARD&#13;\nFN:Anna Verdi&#13;\nitem1.EMAIL;TYPE=work:anna@e.it&#13;\nEND:VCARD&#13;\n</C:address-data></d:multistatus>";
        assert_eq!(parse(xml), vec![Contact { details: Details::default(), name: "Anna Verdi".into(), email: "anna@e.it".into(), href: String::new(), etag: String::new(), photo: None }]);
    }

    #[test]
    fn keeps_where_each_card_is() {
        let xml = "<d:multistatus><d:response><d:href>/b/1.vcf</d:href><d:getetag>&quot;v1&quot;</d:getetag><C:address-data>BEGIN:VCARD\nFN:A\nEMAIL:a@e.it\nEND:VCARD\n</C:address-data></d:response></d:multistatus>";
        let card = read(xml).remove(0);
        assert_eq!((card.href.as_str(), card.etag.as_str(), card.email.as_str()), ("/b/1.vcf", "\"v1\"", "a@e.it"));
    }

    #[test]
    fn reads_the_optional_fields() {
        let card = "BEGIN:VCARD\nFN:Anna Verdi\nN:Verdi;Anna;;;\nEMAIL:a@e.it\nTEL;TYPE=cell:+39 333\nORG:Acme\\, srl;Uffici\nNOTE:una\\nnota\nEND:VCARD\n";
        let d = parse(card).remove(0).details;
        assert_eq!((d.first_name.as_str(), d.last_name.as_str(), d.phone.as_str()), ("Anna", "Verdi", "+39 333"));
        assert_eq!((d.org.as_str(), d.note.as_str()), ("Acme, srl", "una\nnota"));
    }

    #[test]
    fn reads_the_photo_in_both_vcard_forms() {
        assert_eq!(photo("/9j/"), Some(Photo::Inline(vec![0xFF, 0xD8, 0xFF])));
        assert_eq!(photo("data:image/jpeg;base64,/9j/"), Some(Photo::Inline(vec![0xFF, 0xD8, 0xFF])));
        assert_eq!(photo("https://e.it/a.jpg"), Some(Photo::Url("https://e.it/a.jpg".into())));
        assert_eq!(photo("http://e.it/a.jpg"), None);
    }
}
