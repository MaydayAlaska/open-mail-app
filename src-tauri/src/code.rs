//! Il codice che un messaggio porta per entrare in un servizio, così si copia con un clic. Si cerca
//! sul computer, dalle parole che gli stanno attorno.
//!
//! Idea ripresa da mailwoot (https://github.com/blackshrub/mailwoot, `engine/src/code.rs`), GPL-3.0.

/// Come viene chiamato un codice di questo tipo.
const CALLED: &[&str] = &["codice", "code", "passcode", "otp", "pin", "password monouso", "código", "codigo"];

/// Parole che dicono che il codice serve a far entrare qualcuno.
const LETS_IN: &[&str] = &[
    "verifica", "verifi", "accesso", "accedi", "accedere", "conferma", "autentica", "autorizza", "sicurezza", "monouso",
    "temporaneo", "registrazione", "sign in", "sign-in", "sign up", "log in", "login", "authentic", "one-time",
    "one time", "otp", "security code", "confirm", "two-factor", "2fa", "passcode",
];

/// Parole prima di un numero che dicono che è tutt'altro.
const OTHER: &[&str] = &[
    "ordine", "order", "sconto", "discount", "promo", "coupon", "spedizione", "tracking", "fattura", "invoice", "cliente",
    "fiscale", "postale", "cap", "tel", "telefono", "iban", "€", "$", "eur",
];

/// Quanto lontano, in caratteri, il nome del codice può stare dal codice.
const NEAR: usize = 120;

/// Il testo più lungo che si guarda: un codice sta all'inizio.
const MOST: usize = 4000;

fn is_word_start(text: &str, at: usize) -> bool {
    text[..at].chars().next_back().is_none_or(|c| !c.is_alphanumeric())
}

/// Dove finiscono, nel testo, i nomi di un codice.
fn names(small: &str) -> Vec<usize> {
    CALLED
        .iter()
        .flat_map(|name| {
            small.match_indices(name).filter_map(move |(at, _)| {
                let end = at + name.len();
                let whole = is_word_start(small, at) && small[end..].chars().next().is_none_or(|c| !c.is_alphanumeric());
                whole.then_some(end)
            })
        })
        .collect()
}

/// Vero se la parola ha l'aspetto di un codice: da 4 a 8 cifre, o lettere maiuscole e cifre insieme.
fn looks_like(word: &str) -> bool {
    let digits = word.chars().filter(char::is_ascii_digit).count();
    let length = word.chars().count();
    if digits == length {
        // Un anno non è un codice.
        return (4..=8).contains(&length) && !(length == 4 && (word.starts_with("19") || word.starts_with("20")));
    }
    (6..=8).contains(&length) && digits >= 2 && word.chars().all(|c| c.is_ascii_uppercase() || c.is_ascii_digit())
}

/// Le parole che possono essere un codice, con la loro posizione. «123 456» e «123-456» sono uno solo.
fn candidates(text: &str) -> Vec<(usize, String)> {
    let mut words: Vec<(usize, &str)> = Vec::new();
    let mut start = None;
    for (at, c) in text.char_indices().chain([(text.len(), ' ')]) {
        match (c.is_whitespace() || "-:;!?()[]<>\"'«»*".contains(c), start) {
            (false, None) => start = Some(at),
            (true, Some(from)) => {
                words.push((from, text[from..at].trim_end_matches(['.', ','])));
                start = None;
            }
            _ => {}
        }
    }
    let three = |w: &str| w.len() == 3 && w.bytes().all(|b| b.is_ascii_digit());
    let mut found = Vec::new();
    let mut i = 0;
    while i < words.len() {
        let (at, word) = words[i];
        let pair = words.get(i + 1).filter(|(next, n)| three(word) && three(n) && *next == at + 4);
        if let Some((_, next)) = pair {
            found.push((at, format!("{word}{next}")));
            i += 2;
            continue;
        }
        if looks_like(word) {
            found.push((at, word.to_string()));
        }
        i += 1;
    }
    found
}

/// Le poche parole subito prima.
fn before(small: &str, at: usize) -> Vec<&str> {
    let mut words: Vec<&str> = small[..at].split(|c: char| c.is_whitespace() || c == ':' || c == '.').filter(|w| !w.is_empty()).collect();
    words.split_off(words.len().saturating_sub(3))
}

fn find(subject: &str, body: &str) -> Option<String> {
    let text: String = format!("{subject}\n{body}").chars().take(MOST).collect();
    let small = text.to_ascii_lowercase();
    let lets_in = LETS_IN.iter().any(|w| small.match_indices(w).any(|(at, _)| is_word_start(&small, at)));
    let names = names(&small);
    if !lets_in || names.is_empty() {
        return None;
    }
    candidates(&text)
        .into_iter()
        .filter(|(at, code)| {
            let other = before(&small, *at).iter().any(|w| OTHER.contains(w));
            let money = small[*at + code.len().min(small.len() - *at)..].trim_start().starts_with(['€', '$', '%']);
            !other && !money
        })
        // Il più vicino a una parola che lo nomina, prima o dopo di lui.
        .filter_map(|(at, code)| {
            let distance = names.iter().map(|end| at.abs_diff(*end)).min()?;
            (distance <= NEAR).then_some((distance, code))
        })
        .min_by_key(|(distance, _)| *distance)
        .map(|(_, code)| code)
}

#[tauri::command]
pub fn find_code(subject: String, body: String) -> Option<String> {
    find(&subject, &body)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn finds_the_code_to_sign_in() {
        for (subject, body, code) in [
            ("Il tuo codice di verifica", "Usa 482913 per continuare.", "482913"),
            ("Accesso", "Il codice è: 123 456. Scade tra 10 minuti.", "123456"),
            ("Your sign-in code", "G-739201 is your verification code.", "739201"),
            ("482913 è il tuo codice di accesso", "", "482913"),
            ("Verify your account", "Enter the code AB12CD34 to confirm.", "AB12CD34"),
            ("Sicurezza", "Ordine 99887766.\nIl tuo codice di sicurezza:\n\n5521\n", "5521"),
        ] {
            assert_eq!(find(subject, body).as_deref(), Some(code), "{subject} {body}");
        }
    }

    #[test]
    fn leaves_other_numbers_alone() {
        for (subject, body) in [
            ("Il tuo ordine 123456", "Grazie per l'acquisto. Codice cliente 99881."),
            ("Codice sconto", "Usa PROMO2026 sul sito. Offerta valida fino al 2027."),
            ("Fattura", "Conferma di pagamento di 1500 € del 2026."),
            ("Verifica", "Ci vediamo alle 1830."),
            ("Conferma prenotazione", "Il codice fiscale è necessario. Telefono 0612345."),
        ] {
            assert_eq!(find(subject, body), None, "{subject} {body}");
        }
    }
}
