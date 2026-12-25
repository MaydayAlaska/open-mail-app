//! Inviti di calendario (iCalendar): lettura e risposta per posta (iMIP).

use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Invite {
    pub summary: String,
    pub start: String,
    pub end: String,
    pub location: String,
    pub organizer: String,
}

/// Righe logiche: quelle che iniziano con uno spazio continuano la precedente.
pub fn unfold(text: &str) -> Vec<String> {
    let mut lines: Vec<String> = Vec::new();
    for raw in text.split('\n') {
        let line = raw.trim_end_matches('\r');
        match (line.strip_prefix([' ', '\t']), lines.last_mut()) {
            (Some(rest), Some(last)) => last.push_str(rest),
            _ => lines.push(line.to_string()),
        }
    }
    lines
}

/// Nome della proprietà e valore; i parametri tra virgolette possono contenere ':'.
pub fn property(line: &str) -> Option<(&str, &str)> {
    let mut quoted = false;
    let colon = line.char_indices().find_map(|(i, c)| {
        quoted ^= c == '"';
        (c == ':' && !quoted).then_some(i)
    })?;
    let (head, value) = line.split_at(colon);
    Some((head.split(';').next()?, &value[1..]))
}

fn text(value: &str) -> String {
    value.replace("\\n", " ").replace("\\N", " ").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\")
}

/// `20260131T093000Z` diventa `2026-01-31T09:30:00Z`; senza `Z` è l'ora locale dell'organizzatore.
fn date(value: &str) -> String {
    let v = value.trim();
    let digits = |a: usize, b: usize| v.get(a..b).filter(|s| s.bytes().all(|c| c.is_ascii_digit()));
    let Some(day) = (|| Some(format!("{}-{}-{}", digits(0, 4)?, digits(4, 6)?, digits(6, 8)?)))() else {
        return String::new();
    };
    match (digits(9, 11), digits(11, 13)) {
        (Some(h), Some(m)) => format!("{day}T{h}:{m}:00{}", if v.ends_with('Z') { "Z" } else { "" }),
        _ => day,
    }
}

/// Le righe del primo evento, se il calendario è una richiesta di partecipazione.
fn event(ics: &str) -> Option<Vec<String>> {
    let lines = unfold(ics);
    if !lines.iter().any(|l| l.eq_ignore_ascii_case("METHOD:REQUEST")) {
        return None;
    }
    let start = lines.iter().position(|l| l == "BEGIN:VEVENT")?;
    let mut depth = 0;
    let mut out = Vec::new();
    for line in &lines[start + 1..] {
        // Gli allarmi annidati hanno proprietà con gli stessi nomi.
        if line.starts_with("BEGIN:") {
            depth += 1;
        } else if line == "END:VEVENT" {
            return Some(out);
        } else if line.starts_with("END:") {
            depth -= 1;
        } else if depth == 0 {
            out.push(line.clone());
        }
    }
    None
}

fn value<'a>(lines: &'a [String], name: &str) -> Option<&'a str> {
    lines.iter().filter_map(|l| property(l)).find(|(n, _)| n.eq_ignore_ascii_case(name)).map(|(_, v)| v)
}

fn mail_address(value: &str) -> String {
    let v = value.trim();
    v.get(..7).filter(|p| p.eq_ignore_ascii_case("mailto:")).map_or(v, |_| &v[7..]).to_string()
}

pub fn parse(ics: &str) -> Option<Invite> {
    let lines = event(ics)?;
    Some(Invite {
        summary: value(&lines, "SUMMARY").map_or_else(|| tr!("invite.no_title"), |v| text(v)),
        start: date(value(&lines, "DTSTART")?),
        end: value(&lines, "DTEND").map(date).unwrap_or_default(),
        location: text(value(&lines, "LOCATION").unwrap_or_default()),
        organizer: mail_address(value(&lines, "ORGANIZER")?),
    })
}

/// La risposta all'organizzatore. `status`: ACCEPTED, TENTATIVE o DECLINED.
pub fn reply(ics: &str, attendee: &str, status: &str) -> Option<String> {
    let lines = event(ics)?;
    if !["ACCEPTED", "TENTATIVE", "DECLINED"].contains(&status) {
        return None;
    }
    let mut out = vec![
        "BEGIN:VCALENDAR".into(),
        "PRODID:-//Open Mail App//IT".into(),
        "VERSION:2.0".into(),
        "METHOD:REPLY".into(),
        "BEGIN:VEVENT".into(),
    ];
    // Le proprietà che identificano l'evento si rimandano come sono arrivate.
    for name in ["UID", "SEQUENCE", "RECURRENCE-ID", "DTSTAMP", "DTSTART", "DTEND", "SUMMARY", "ORGANIZER"] {
        out.extend(
            lines
                .iter()
                .filter(|l| property(l).is_some_and(|(n, _)| n.eq_ignore_ascii_case(name)))
                .cloned(),
        );
    }
    let attendee: String = attendee.chars().filter(|c| !c.is_control()).collect();
    out.push(format!("ATTENDEE;PARTSTAT={status}:mailto:{attendee}"));
    out.extend(["END:VEVENT".to_string(), "END:VCALENDAR".to_string(), String::new()]);
    Some(out.join("\r\n"))
}

#[cfg(test)]
mod tests {
    use super::*;

    const ICS: &str = "BEGIN:VCALENDAR\r\nMETHOD:REQUEST\r\nBEGIN:VEVENT\r\nUID:x1\r\nSUMMARY:Riunione\\, piano\r\nDTSTART;TZID=\"Europe/Rome\":20261231T093000\r\nORGANIZER;CN=\"A: B\":MAILTO:capo@e\r\n sempio.it\r\nBEGIN:VALARM\r\nSUMMARY:allarme\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n";

    #[test]
    fn reads_and_answers_an_invite() {
        let i = parse(ICS).unwrap();
        assert_eq!((i.summary.as_str(), i.start.as_str(), i.organizer.as_str()), ("Riunione, piano", "2026-12-31T09:30:00", "capo@esempio.it"));
        let r = reply(ICS, "io@e.it", "ACCEPTED").unwrap();
        assert!(r.contains("METHOD:REPLY") && r.contains("UID:x1") && r.contains("PARTSTAT=ACCEPTED:mailto:io@e.it"));
        assert!(!r.contains("allarme"));
        assert!(reply(ICS, "io@e.it", "ALTRO").is_none());
    }
}
