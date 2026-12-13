//! OpenPGP tramite il `gpg` di sistema (PGP/MIME e blocchi nel testo). Le chiavi restano a gpg.

use std::io::Write;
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
}

struct Output {
    ok: bool,
    stdout: Vec<u8>,
    status: String,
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
    let out = child.wait_with_output().map_err(fail)?;
    let _ = writer.join();
    Ok(Output {
        ok: out.status.success(),
        stdout: out.stdout,
        status: String::from_utf8_lossy(&out.stderr).into_owned(),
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
            args.extend(["--recipient".into(), format!("<{}>", address(r))]);
        }
        // I destinatari nascosti non compaiono nemmeno tra le chiavi.
        for r in hidden {
            args.extend(["--hidden-recipient".into(), format!("<{}>", address(r))]);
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
}
