//! OpenPGP tramite il `gpg` di sistema (PGP/MIME e blocchi nel testo). Le chiavi restano a gpg.

use std::io::{Read, Write};
use std::process::{Command, Stdio};

use lettre::message::header::{ContentTransferEncoding, ContentType};
use lettre::message::{MultiPart, SinglePart};
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Copy, Default)]
pub struct Options {
    pub sign: bool,
    pub encrypt: bool,
}

#[derive(Serialize, Debug, Clone, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Signature {
    /// "valid", "partial" (parti non firmate), "invalid" o "unknown" (chiave mancante, scaduta o revocata).
    pub status: &'static str,
    pub signer: String,
    /// La chiave porta l'indirizzo del mittente: senza, una firma valida non dice chi scrive.
    pub matches_sender: bool,
    /// La chiave è verificata (fiducia piena): altrimenti il nome può averlo scritto chiunque.
    pub trusted: bool,
}

struct Output {
    ok: bool,
    stdout: Vec<u8>,
    status: String,
}

/// Oltre questa misura non si legge: pochi byte compressi possono diventarne miliardi.
const MAX_OUTPUT: u64 = 100 * 1024 * 1024;

/// `None` se i dati superano il limite.
fn read_limited(source: impl Read, limit: u64) -> std::io::Result<Option<Vec<u8>>> {
    let mut out = Vec::new();
    source.take(limit + 1).read_to_end(&mut out)?;
    Ok((out.len() as u64 <= limit).then_some(out))
}

fn gpg(args: &[&str], input: &[u8]) -> Result<Output, String> {
    let fail = |e: std::io::Error| format!("Impossibile usare gpg: {e}");
    let mut child = Command::new("gpg")
        .args(["--batch", "--no-tty", "--status-fd", "2"])
        .args(args)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(fail)?;
    let mut stdin = child.stdin.take().ok_or("Impossibile usare gpg.")?;
    let data = input.to_vec();
    // In un thread: con messaggi grandi gpg scrive mentre ancora legge.
    let writer = std::thread::spawn(move || stdin.write_all(&data));
    let (stdout, mut stderr) = (child.stdout.take(), child.stderr.take());
    // Lo stato si legge a parte, altrimenti gpg si ferma quando il suo canale è pieno.
    let errors = std::thread::spawn(move || {
        let mut text = Vec::new();
        if let Some(pipe) = stderr.as_mut() {
            let _ = pipe.take(1 << 20).read_to_end(&mut text);
            let _ = std::io::copy(pipe, &mut std::io::sink());
        }
        text
    });
    let data = match stdout {
        Some(pipe) => read_limited(pipe, MAX_OUTPUT).map_err(fail)?,
        None => return Err("Impossibile usare gpg.".into()),
    };
    if data.is_none() {
        let _ = child.kill();
    }
    let exit = child.wait().map_err(fail)?;
    let _ = writer.join();
    let status = errors.join().unwrap_or_default();
    Ok(Output {
        ok: exit.success(),
        stdout: data.ok_or("Il contenuto è troppo grande (oltre 100 MB).")?,
        status: String::from_utf8_lossy(&status).into_owned(),
    })
}

fn tokens<'a>(status: &'a str, name: &str) -> Option<&'a str> {
    status.lines().find_map(|l| {
        let rest = l.strip_prefix("[GNUPG:] ")?.strip_prefix(name)?;
        rest.strip_prefix(' ').or(rest.is_empty().then_some(""))
    })
}

fn signature(status: &str, sender: &str) -> Option<Signature> {
    let (state, line) = [
        ("valid", "GOODSIG"),
        ("invalid", "BADSIG"),
        ("unknown", "EXPSIG"),
        ("unknown", "EXPKEYSIG"),
        ("unknown", "REVKEYSIG"),
        ("unknown", "ERRSIG"),
    ]
    .into_iter()
    .find_map(|(state, name)| Some((state, tokens(status, name)?)))?;
    let signer = line.split_once(' ').map_or("", |(_, uid)| uid).to_string();
    let signer_email = signer.rsplit_once('<').map_or(signer.as_str(), |(_, e)| e.trim_end_matches('>'));
    Some(Signature {
        status: state,
        matches_sender: signer_email.eq_ignore_ascii_case(sender),
        trusted: tokens(status, "TRUST_FULLY").is_some() || tokens(status, "TRUST_ULTIMATE").is_some(),
        signer: if state == "unknown" && line.len() > 16 && !line.contains('@') { String::new() } else { signer },
    })
}

fn find(haystack: &[u8], needle: &[u8], from: usize) -> Option<usize> {
    haystack.get(from..)?.windows(needle.len()).position(|w| w == needle).map(|i| i + from)
}

/// Il blocco cifrato, se il messaggio ne contiene uno.
pub fn encrypted_block(raw: &[u8]) -> Option<&[u8]> {
    const END: &[u8] = b"-----END PGP MESSAGE-----";
    let start = find(raw, b"-----BEGIN PGP MESSAGE-----", 0)?;
    let end = find(raw, END, start)? + END.len();
    Some(&raw[start..end])
}

pub fn decrypt(block: &[u8], sender: &str) -> Result<(Vec<u8>, Option<Signature>), String> {
    let out = gpg(&["--decrypt"], block)?;
    // Senza controllo d'integrità il testo può essere stato manipolato (EFAIL).
    let sig = signature(&out.status, sender);
    if !intact(&out.status) || (!out.ok && sig.is_none()) {
        return Err("Impossibile decifrare: manca la chiave privata o il messaggio è danneggiato.".into());
    }
    Ok((out.stdout, sig))
}

/// L'integrità è richiesta sempre: una firma non valida fa fallire gpg anche a decifratura
/// riuscita, ma non sostituisce questo controllo.
fn intact(status: &str) -> bool {
    tokens(status, "DECRYPTION_OKAY").is_some() && tokens(status, "GOODMDC").is_some()
}

/// Contenuto firmato e firma di un messaggio `multipart/signed`.
pub fn signed_parts<'a>(raw: &'a [u8], boundary: &str) -> Option<(&'a [u8], &'a [u8])> {
    let delimiter = format!("\r\n--{boundary}");
    let first = find(raw, delimiter.as_bytes(), 0)?;
    let start = find(raw, b"\r\n", first + delimiter.len())? + 2;
    let end = find(raw, delimiter.as_bytes(), start)?;
    let sig = find(raw, b"-----BEGIN PGP SIGNATURE-----", end)?;
    const END: &[u8] = b"-----END PGP SIGNATURE-----";
    let sig_end = find(raw, END, sig)? + END.len();
    Some((&raw[start..end], &raw[sig..sig_end]))
}

pub fn verify(content: &[u8], detached: &[u8], sender: &str) -> Result<Signature, String> {
    // La firma va in un file: i dati occupano lo standard input.
    let path = std::env::temp_dir().join(format!("oma-sig-{}-{}", std::process::id(), crate::outbox::now_ms()));
    std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&path)
        .and_then(|mut f| f.write_all(detached))
        .map_err(|e| format!("Impossibile verificare la firma: {e}"))?;
    let out = gpg(&["--verify", &path.to_string_lossy(), "-"], content);
    let _ = std::fs::remove_file(&path);
    signature(&out?.status, sender).ok_or_else(|| "Firma non riconosciuta.".into())
}

fn armored(name: &str, kind: &str, body: Vec<u8>) -> Result<SinglePart, String> {
    Ok(SinglePart::builder()
        .header(ContentType::parse(&format!("{kind}; name=\"{name}\"")).map_err(|e| e.to_string())?)
        .header(ContentTransferEncoding::SevenBit)
        .body(String::from_utf8(body).map_err(|_| "gpg ha prodotto dati non leggibili.".to_string())?))
}

/// La chiave con cui cifrare per `address`, dall'elenco `--with-colons`: tra quelle verificate la
/// più recente; senza verifica solo se è l'unica. Errore se ce ne sono più e non si sa quale.
fn choose_key(listing: &str, address: &str) -> Result<Option<String>, ()> {
    struct Key {
        usable: bool,
        trusted: bool,
        matches: bool,
        created: u64,
        fingerprint: String,
    }
    let wanted = address.to_lowercase();
    let mut keys: Vec<Key> = Vec::new();
    for line in listing.lines() {
        let f: Vec<&str> = line.split(':').collect();
        let field = |i: usize| f.get(i).copied().unwrap_or("");
        let alive = !matches!(field(1), "r" | "e" | "d" | "i" | "n");
        match field(0) {
            "pub" => keys.push(Key {
                usable: alive && field(11).contains('E'),
                trusted: false,
                matches: false,
                created: field(5).parse().unwrap_or(0),
                fingerprint: String::new(),
            }),
            // La prima impronta dopo `pub` è della chiave; le altre sono delle sottochiavi.
            "fpr" => {
                if let Some(key) = keys.last_mut().filter(|k| k.fingerprint.is_empty()) {
                    key.fingerprint = field(9).to_string();
                }
            }
            "uid" if alive => {
                let uid = field(9).to_lowercase();
                if uid == wanted || uid.contains(&format!("<{wanted}>")) {
                    if let Some(key) = keys.last_mut() {
                        key.matches = true;
                        key.trusted |= matches!(field(1), "f" | "u");
                    }
                }
            }
            _ => {}
        }
    }
    keys.retain(|k| k.usable && k.matches && !k.fingerprint.is_empty());
    if keys.iter().any(|k| k.trusted) {
        keys.retain(|k| k.trusted);
    } else if keys.len() > 1 {
        return Err(());
    }
    Ok(keys.into_iter().max_by_key(|k| k.created).map(|k| k.fingerprint))
}

fn recipient_key(recipient: &str) -> Result<String, String> {
    let email = address(recipient);
    let listing = gpg(&["--with-colons", "--list-keys", &format!("<{email}>")], &[])?;
    choose_key(&String::from_utf8_lossy(&listing.stdout), email)
        .map_err(|_| {
            format!("Impossibile cifrare: ci sono più chiavi per {email} e nessuna è verificata. Rimuovi quelle sbagliate o verifica quella giusta.")
        })?
        .ok_or_else(|| "Impossibile cifrare: manca la chiave pubblica di almeno un destinatario.".into())
}

/// Firma e/o cifra il contenuto di un messaggio. Cifrando, si firma dentro la cifratura.
pub fn protect(
    content: MultiPart,
    options: Options,
    from: &str,
    to: &[String],
    hidden: &[String],
) -> Result<MultiPart, String> {
    let sender = format!("<{from}>");
    let formatted = content.formatted();
    let body = formatted.strip_suffix(b"\r\n").unwrap_or(&formatted);
    if options.encrypt {
        let mut args: Vec<String> = ["--armor", "--trust-model", "always", "--encrypt"].map(String::from).to_vec();
        if options.sign {
            args.extend(["--sign".into(), "--local-user".into(), sender.clone()]);
        }
        // Il mittente deve poter rileggere ciò che ha spedito.
        for r in to.iter().chain([&from.to_string()]) {
            args.extend(["--recipient".into(), recipient_key(r)?]);
        }
        // I destinatari nascosti non compaiono nemmeno tra le chiavi.
        for r in hidden {
            args.extend(["--hidden-recipient".into(), recipient_key(r)?]);
        }
        let out = gpg(&args.iter().map(String::as_str).collect::<Vec<_>>(), body)?;
        if !out.ok {
            return Err("Impossibile cifrare: manca la chiave pubblica di almeno un destinatario.".into());
        }
        let version = SinglePart::builder()
            .header(ContentType::parse("application/pgp-encrypted").map_err(|e| e.to_string())?)
            .header(ContentTransferEncoding::SevenBit)
            .body("Version: 1".to_string());
        return Ok(MultiPart::encrypted("application/pgp-encrypted".into())
            .singlepart(version)
            .singlepart(armored("encrypted.asc", "application/octet-stream", out.stdout)?));
    }
    let out = gpg(&["--armor", "--detach-sign", "--digest-algo", "SHA256", "--local-user", &sender], body)?;
    if !out.ok {
        return Err(format!("Impossibile firmare: nessuna chiave privata per {from}."));
    }
    Ok(MultiPart::signed("application/pgp-signature".into(), "pgp-sha256".into())
        .multipart(content)
        .singlepart(armored("signature.asc", "application/pgp-signature", out.stdout)?))
}

/// L'indirizzo dentro "Nome <indirizzo>".
fn address(recipient: &str) -> &str {
    recipient.rsplit_once('<').map_or(recipient, |(_, a)| a.trim_end_matches('>')).trim()
}

#[cfg(test)]
mod tests {
    #[test]
    fn a_bad_signature_does_not_replace_the_integrity_check() {
        assert!(super::intact("[GNUPG:] DECRYPTION_OKAY\n[GNUPG:] GOODMDC\n"));
        assert!(!super::intact("[GNUPG:] DECRYPTION_OKAY\n[GNUPG:] BADSIG 1 x\n"));
    }

    #[test]
    fn only_a_verified_key_is_trusted() {
        let good = "[GNUPG:] GOODSIG 1 Anna <anna@e.it>\n";
        let trusted = |line: &str| super::signature(&format!("{good}{line}"), "anna@e.it").unwrap().trusted;
        assert!(trusted("[GNUPG:] TRUST_FULLY 0 pgp\n") && trusted("[GNUPG:] TRUST_ULTIMATE 0 pgp\n"));
        assert!(!trusted("[GNUPG:] TRUST_UNDEFINED 0 pgp\n") && !trusted("[GNUPG:] TRUST_MARGINAL 0 pgp\n") && !trusted(""));
    }

    #[test]
    fn output_over_the_limit_is_refused() {
        assert_eq!(super::read_limited(&b"abc"[..], 3).unwrap(), Some(b"abc".to_vec()));
        assert_eq!(super::read_limited(&b"abcd"[..], 3).unwrap(), None);
    }

    #[test]
    fn an_unverified_key_is_used_only_when_it_is_the_only_one() {
        let key = |trust: &str, created: u32, id: &str| {
            format!("pub:{trust}:255:22:{id}:{created}:::-:::scESC:\nfpr:::::::::{id}:\nuid:{trust}::::{created}::x::Anna <Anna@e.it>:\n")
        };
        let choose = |list: String| super::choose_key(&list, "anna@e.it");
        assert_eq!(choose(key("-", 1, "A")), Ok(Some("A".into())));
        assert_eq!(choose(key("-", 1, "A") + &key("-", 2, "B")), Err(()));
        assert_eq!(choose(key("f", 1, "A") + &key("-", 2, "B")), Ok(Some("A".into())));
        assert_eq!(choose(key("u", 1, "A") + &key("u", 2, "B")), Ok(Some("B".into())));
        assert_eq!(choose(key("r", 1, "A") + &key("-", 2, "B")), Ok(Some("B".into())));
        assert_eq!(choose(String::new()), Ok(None));
    }
}
