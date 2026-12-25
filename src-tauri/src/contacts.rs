//! Contatti da una rubrica CardDAV (sola lettura), per completare gli indirizzi.

use std::time::Duration;

use base64::Engine;
use serde::Serialize;

use crate::invite::{property, unfold};

#[derive(Serialize, Debug, PartialEq)]
pub struct Contact {
    pub name: String,
    pub email: String,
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

const MAX_RESPONSE: usize = 20 * 1024 * 1024;

const QUERY: &str = r#"<?xml version="1.0" encoding="utf-8"?>
<C:addressbook-query xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:carddav">
<D:prop><C:address-data/></D:prop></C:addressbook-query>"#;

fn parse(body: &str) -> Vec<Contact> {
    let body = body
        .replace("&#13;", "")
        .replace("&#xD;", "")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", "\"")
        .replace("&apos;", "'")
        .replace("&amp;", "&");
    let mut out = Vec::new();
    let (mut name, mut emails, mut picture) = (String::new(), Vec::new(), None);
    for line in unfold(&body) {
        if line.contains("BEGIN:VCARD") {
            name.clear();
            emails.clear();
            picture = None;
        } else if line.starts_with("END:VCARD") {
            for email in emails.drain(..) {
                out.push(Contact { name: name.clone(), email, photo: picture.clone() });
            }
        } else if let Some((key, value)) = property(&line) {
            // I nomi possono avere un gruppo davanti: "item1.EMAIL".
            match key.rsplit('.').next().unwrap_or(key).to_ascii_uppercase().as_str() {
                "FN" => name = value.replace("\\,", ",").trim().to_string(),
                "PHOTO" => picture = photo(value),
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
    let fail = |e: reqwest::Error| format!("Rubrica non raggiungibile: {e}");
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
            return Err("La rubrica è troppo grande (oltre 20 MB).".into());
        }
    }
    let mut contacts = parse(&String::from_utf8_lossy(&body));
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
        assert_eq!(parse(xml), vec![Contact { name: "Anna Verdi".into(), email: "anna@e.it".into(), photo: None }]);
    }

    #[test]
    fn reads_the_photo_in_both_vcard_forms() {
        assert_eq!(photo("/9j/"), Some(Photo::Inline(vec![0xFF, 0xD8, 0xFF])));
        assert_eq!(photo("data:image/jpeg;base64,/9j/"), Some(Photo::Inline(vec![0xFF, 0xD8, 0xFF])));
        assert_eq!(photo("https://e.it/a.jpg"), Some(Photo::Url("https://e.it/a.jpg".into())));
        assert_eq!(photo("http://e.it/a.jpg"), None);
    }
}
