//! Modifica di un vCard esistente: cambiano solo i campi del modulo, tutto il resto resta com'è.

use base64::engine::general_purpose::STANDARD;
use base64::Engine;

use crate::carddav::{escape, fold};
use crate::contacts::{parse, Details};
use crate::invite::{property, unfold};

/// Cosa fare della foto della scheda.
pub enum Picture {
    Keep,
    Remove,
    Replace(Vec<u8>),
}

pub struct Change<'a> {
    pub old_email: &'a str,
    pub name: &'a str,
    pub email: &'a str,
    pub details: &'a Details,
    pub picture: Picture,
}

/// Il nome della proprietà, senza il gruppo ("item1.TEL") e senza parametri.
fn kind(line: &str) -> String {
    property(line).map_or_else(String::new, |(key, _)| key.rsplit('.').next().unwrap_or(key).to_ascii_uppercase())
}

/// Ciò che precede il valore: gruppo, nome e parametri.
fn head(line: &str) -> &str {
    property(line).map_or(line, |(_, value)| &line[..line.len() - value.len() - 1])
}

/// Le parti di un valore divise ai ';' non protetti, lasciate come sono scritte.
fn raw_parts(value: &str) -> Vec<String> {
    let mut out = vec![String::new()];
    let mut escaped = false;
    for c in value.chars() {
        if c == ';' && !escaped {
            out.push(String::new());
            continue;
        }
        escaped = c == '\\' && !escaped;
        out.last_mut().expect("mai vuoto").push(c);
    }
    out
}

/// Riscrive la prima riga di `name` con `value`; senza valore la toglie, se manca la aggiunge.
fn set(lines: &mut Vec<String>, name: &str, value: Option<String>) {
    let at = lines.iter().position(|l| kind(l) == name);
    match (at, value) {
        (Some(i), Some(v)) => lines[i] = format!("{}:{v}", head(&lines[i])),
        (Some(i), None) => drop(lines.remove(i)),
        (None, Some(v)) => {
            let end = lines.iter().rposition(|l| kind(l) == "END").unwrap_or(lines.len());
            lines.insert(end, format!("{name}:{v}"));
        }
        (None, None) => {}
    }
}

pub fn apply(card: &str, change: Change) -> Result<String, String> {
    let email = change.email.trim();
    if !email.contains('@') || email.chars().any(|c| c.is_control() || c.is_whitespace()) {
        return Err("Indirizzo e-mail non valido.".into());
    }
    let mut lines: Vec<String> = unfold(card).into_iter().filter(|l| !l.is_empty()).collect();
    let before = parse(&lines.join("\n"))
        .into_iter()
        .find(|c| c.email.eq_ignore_ascii_case(change.old_email))
        .ok_or("Il contatto sul server è cambiato: aggiorna la rubrica.")?;
    let (old, new) = (before.details, change.details);

    let at = lines
        .iter()
        .position(|l| kind(l) == "EMAIL" && property(l).is_some_and(|(_, v)| v.trim().eq_ignore_ascii_case(change.old_email)))
        .ok_or("Il contatto sul server è cambiato: aggiorna la rubrica.")?;
    if change.old_email != email {
        lines[at] = format!("{}:{email}", head(&lines[at]));
    }
    // Solo i campi davvero cambiati: gli altri restano scritti come li ha messi il loro programma.
    if before.name != change.name.trim() {
        set(&mut lines, "FN", Some(escape(change.name)));
    }
    if old.first_name != new.first_name || old.last_name != new.last_name {
        let mut parts = lines
            .iter()
            .find(|l| kind(l) == "N")
            .and_then(|l| property(l))
            .map_or_else(Vec::new, |(_, v)| raw_parts(v));
        parts.resize(parts.len().max(5), String::new());
        parts[0] = escape(&new.last_name);
        parts[1] = escape(&new.first_name);
        set(&mut lines, "N", Some(parts.join(";")));
    }
    let filled = |v: &str| (!v.trim().is_empty()).then(|| escape(v));
    if old.phone != new.phone {
        set(&mut lines, "TEL", filled(&new.phone));
    }
    if old.org != new.org {
        // Il primo pezzo è l'azienda, gli altri sono i reparti.
        let mut parts = lines
            .iter()
            .find(|l| kind(l) == "ORG")
            .and_then(|l| property(l))
            .map_or_else(|| vec![String::new()], |(_, v)| raw_parts(v));
        parts[0] = escape(&new.org);
        let value = parts.iter().any(|p| !p.is_empty()).then(|| parts.join(";"));
        set(&mut lines, "ORG", value);
    }
    if old.note != new.note {
        set(&mut lines, "NOTE", filled(&new.note));
    }
    match change.picture {
        Picture::Keep => {}
        Picture::Remove => lines.retain(|l| kind(l) != "PHOTO"),
        Picture::Replace(jpeg) => {
            lines.retain(|l| kind(l) != "PHOTO");
            let data = STANDARD.encode(jpeg);
            let version4 = lines.iter().any(|l| kind(l) == "VERSION" && l.trim_end().ends_with("4.0"));
            let line = if version4 {
                format!("PHOTO:data:image/jpeg;base64,{data}")
            } else {
                format!("PHOTO;ENCODING=b;TYPE=JPEG:{data}")
            };
            let end = lines.iter().rposition(|l| kind(l) == "END").unwrap_or(lines.len());
            lines.insert(end, line);
        }
    }
    Ok(lines.iter().map(|l| fold(l) + "\r\n").collect())
}

#[cfg(test)]
mod tests {
    use super::*;

    const CARD: &str = "BEGIN:VCARD\r\nVERSION:3.0\r\nUID:1\r\nFN:Anna Verdi\r\nN:Verdi;Anna;Maria;Dott.;\r\nitem1.EMAIL;TYPE=work:anna@e.it\r\nEMAIL:casa@e.it\r\nBDAY:1990-01-01\r\nORG:Acme;Uffici\r\nTEL;TYPE=cell:111\r\nTEL;TYPE=home:222\r\nEND:VCARD\r\n";

    fn details(last: &str, phone: &str) -> Details {
        Details { first_name: "Anna".into(), last_name: last.into(), phone: phone.into(), org: "Acme".into(), note: String::new() }
    }

    #[test]
    fn changes_only_what_was_changed() {
        let d = details("Bianchi", "333");
        let change = Change { old_email: "anna@e.it", name: "Anna Bianchi", email: "a2@e.it", details: &d, picture: Picture::Keep };
        let card = apply(CARD, change).unwrap();
        for kept in ["N:Bianchi;Anna;Maria;Dott.;", "item1.EMAIL;TYPE=work:a2@e.it", "EMAIL:casa@e.it", "BDAY:1990-01-01", "ORG:Acme;Uffici", "TEL;TYPE=cell:333", "TEL;TYPE=home:222"] {
            assert!(card.contains(kept), "{kept}\n{card}");
        }
    }

    #[test]
    fn replaces_and_removes_the_photo() {
        let d = details("Verdi", "111");
        let change = |picture| Change { old_email: "anna@e.it", name: "Anna Verdi", email: "anna@e.it", details: &d, picture };
        let with = apply(CARD, change(Picture::Replace(vec![0xFF; 200]))).unwrap();
        assert!(with.contains("PHOTO;ENCODING=b;TYPE=JPEG:") && with.lines().all(|l| l.len() <= 75));
        assert!(!apply(&with, change(Picture::Remove)).unwrap().contains("PHOTO"));
        assert!(apply(CARD, Change { old_email: "altro@e.it", ..change(Picture::Keep) }).is_err());
    }
}
