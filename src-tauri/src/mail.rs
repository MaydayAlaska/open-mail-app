//! Accesso reale alla posta: IMAP per leggere, SMTP per inviare, keyring di sistema per le password.
//! Le password non passano mai dal file del profilo e non vengono mai scritte nei messaggi d'errore.

use std::sync::Arc;

use async_imap::types::NameAttribute;
use futures::TryStreamExt;
use lettre::message::{Mailbox, MultiPart, SinglePart};
use lettre::transport::smtp::authentication::Credentials;
use lettre::transport::smtp::client::{Certificate, Tls, TlsParameters};
use lettre::{AsyncSmtpTransport, AsyncTransport, Message, Tokio1Executor};
use mail_parser::{MessageParser, MimeHeaders};
use serde::{Deserialize, Serialize};
use tokio::net::TcpStream;
use tokio::time::{timeout, Duration};
use tokio_rustls::rustls::pki_types::ServerName;
use tokio_rustls::rustls::{ClientConfig, RootCertStore};
use tokio_rustls::{client::TlsStream, TlsConnector};

const KEYRING_SERVICE: &str = "open-mail-app";
const NET_TIMEOUT: Duration = Duration::from_secs(20);
/// Quanti messaggi recenti scaricare per ogni casella.
const MESSAGES_PER_MAILBOX: u32 = 50;

// ───────────────────────── Tipi condivisi con il frontend ─────────────────────────

#[derive(Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Endpoint {
    pub host: String,
    pub port: u16,
}

#[derive(Serialize, Debug, Clone, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct RemoteAttachment {
    pub name: String,
    pub size: String,
    #[serde(rename = "type")]
    pub kind: String,
}

#[derive(Serialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct RemoteMessage {
    pub id: String,
    pub account_id: String,
    pub mailbox: String,
    pub from_name: String,
    pub from_email: String,
    pub to: Vec<String>,
    pub cc: Vec<String>,
    pub subject: String,
    pub preview: String,
    pub body: String,
    pub date: String,
    pub unread: bool,
    pub flagged: bool,
    pub attachments: Vec<RemoteAttachment>,
}

#[derive(Deserialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct OutgoingMail {
    pub from_name: String,
    pub from_email: String,
    pub to: Vec<String>,
    pub cc: Vec<String>,
    #[serde(default)]
    pub bcc: Vec<String>,
    #[serde(default)]
    pub reply_to: Option<String>,
    pub subject: String,
    pub body: String,
}

// ───────────────────────── Keyring ─────────────────────────

fn entry(account_id: &str) -> Result<keyring::Entry, String> {
    keyring::Entry::new(KEYRING_SERVICE, account_id)
        .map_err(|e| format!("Keyring di sistema non disponibile: {e}"))
}

pub fn store_password(account_id: &str, password: &str) -> Result<(), String> {
    entry(account_id)?
        .set_password(password)
        .map_err(|e| format!("Impossibile salvare la password nel keyring: {e}"))
}

pub fn read_password(account_id: &str) -> Result<String, String> {
    entry(account_id)?.get_password().map_err(|e| match e {
        keyring::Error::NoEntry => "Password non trovata: reinseriscila dalle impostazioni dell'account.".to_string(),
        other => format!("Impossibile leggere la password dal keyring: {other}"),
    })
}

pub fn forget_password(account_id: &str) -> Result<(), String> {
    match entry(account_id)?.delete_credential() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(format!("Impossibile eliminare la password dal keyring: {e}")),
    }
}

// ───────────────────────── IMAP ─────────────────────────

type ImapSession = async_imap::Session<TlsStream<TcpStream>>;

#[allow(deprecated)]
fn tls_connector() -> TlsConnector {
    let mut roots = RootCertStore::empty();
    roots.extend(webpki_roots::TLS_SERVER_ROOTS.iter().cloned());
    // Anche i certificati del sistema, così funzionano le CA aziendali.
    for cert in rustls_native_certs::load_native_certs().certs {
        let _ = roots.add(cert);
    }
    // Provider esplicito: non dipende dal provider predefinito del processo.
    let provider = Arc::new(tokio_rustls::rustls::crypto::ring::default_provider());
    let config = ClientConfig::builder_with_provider(provider)
        .with_safe_default_protocol_versions()
        .expect("versioni TLS supportate")
        .with_root_certificates(roots)
        .with_no_client_auth();
    TlsConnector::from(Arc::new(config))
}

async fn imap_login(ep: &Endpoint, username: &str, password: &str) -> Result<ImapSession, String> {
    let tcp = timeout(NET_TIMEOUT, TcpStream::connect((ep.host.as_str(), ep.port)))
        .await
        .map_err(|_| format!("Tempo scaduto nel collegarsi a {}", ep.host))?
        .map_err(|e| format!("Impossibile collegarsi a {}:{} ({e})", ep.host, ep.port))?;
    let name = ServerName::try_from(ep.host.clone())
        .map_err(|_| format!("Nome server non valido: {}", ep.host))?;
    let tls = tls_connector()
        .connect(name, tcp)
        .await
        .map_err(|e| format!("Connessione sicura a {} non riuscita: {e}", ep.host))?;
    let mut client = async_imap::Client::new(tls);
    match client.read_response().await {
        Some(Ok(_)) => {}
        Some(Err(e)) => return Err(format!("Il server IMAP non ha risposto: {e}")),
        None => return Err("Il server IMAP ha chiuso la connessione.".into()),
    }
    client
        .login(username, password)
        .await
        .map_err(|(e, _)| format!("Accesso IMAP rifiutato: {e}"))
}

/// Mappa gli attributi SPECIAL-USE o, in mancanza, il nome della cartella, sulle nostre caselle.
fn classify_mailbox(name: &str, attrs: &[NameAttribute<'_>]) -> Option<&'static str> {
    for a in attrs {
        match a {
            NameAttribute::Sent => return Some("sent"),
            NameAttribute::Drafts => return Some("drafts"),
            NameAttribute::Trash => return Some("trash"),
            NameAttribute::Junk => return Some("junk"),
            NameAttribute::Archive => return Some("archive"),
            _ => {}
        }
    }
    if name.eq_ignore_ascii_case("INBOX") {
        return Some("inbox");
    }
    let lower = name.to_lowercase();
    let leaf = lower.rsplit(['/', '.']).next().unwrap_or(&lower);
    match leaf {
        "sent" | "sent items" | "sent mail" | "inviati" | "posta inviata" => Some("sent"),
        "drafts" | "bozze" => Some("drafts"),
        "trash" | "deleted items" | "deleted messages" | "cestino" | "bin" => Some("trash"),
        "junk" | "spam" | "junk e-mail" | "indesiderata" | "posta indesiderata" => Some("junk"),
        "archive" | "archivio" => Some("archive"),
        _ => None,
    }
}

fn human_size(bytes: usize) -> String {
    if bytes >= 1_048_576 {
        format!("{:.1} MB", bytes as f64 / 1_048_576.0).replace('.', ",")
    } else {
        format!("{} KB", (bytes / 1024).max(1))
    }
}

fn attachment_kind(name: &str, content_type: &str) -> &'static str {
    let n = name.to_lowercase();
    if content_type.starts_with("image/") {
        "image"
    } else if n.ends_with(".pdf") {
        "pdf"
    } else if n.ends_with(".zip") || n.ends_with(".gz") || n.ends_with(".tar") {
        "zip"
    } else {
        "doc"
    }
}

fn strip_html(html: &str) -> String {
    let mut out = String::with_capacity(html.len());
    let mut in_tag = false;
    for c in html.chars() {
        match c {
            '<' => in_tag = true,
            '>' => in_tag = false,
            _ if !in_tag => out.push(c),
            _ => {}
        }
    }
    out.replace("&nbsp;", " ").replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
}

fn addr_list(a: Option<&mail_parser::Address<'_>>) -> Vec<String> {
    a.map(|a| a.iter().filter_map(|x| x.address().map(|s| s.to_string())).collect())
        .unwrap_or_default()
}

/// Trasforma un messaggio grezzo (RFC 5322) in `RemoteMessage`.
pub fn parse_message(
    raw: &[u8],
    account_id: &str,
    mailbox: &str,
    uid: u32,
    unread: bool,
    flagged: bool,
    fallback_date: Option<String>,
) -> Option<RemoteMessage> {
    let msg = MessageParser::default().parse(raw)?;
    let from = msg.from().and_then(|a| a.first());
    let from_email = from.and_then(|f| f.address()).unwrap_or("").to_string();
    let from_name = from
        .and_then(|f| f.name())
        .filter(|n| !n.is_empty())
        .map(str::to_string)
        .unwrap_or_else(|| from_email.clone());

    let body = match msg.body_text(0) {
        Some(t) => t.trim().to_string(),
        None => msg.body_html(0).map(|h| strip_html(&h).trim().to_string()).unwrap_or_default(),
    };
    let preview: String = body.split_whitespace().collect::<Vec<_>>().join(" ").chars().take(160).collect();

    let attachments = msg
        .attachments()
        .map(|p| {
            let name = p.attachment_name().unwrap_or("allegato").to_string();
            let ct = p
                .content_type()
                .map(|c| format!("{}/{}", c.ctype(), c.subtype().unwrap_or("")))
                .unwrap_or_default();
            RemoteAttachment { size: human_size(p.len()), kind: attachment_kind(&name, &ct).into(), name }
        })
        .collect();

    let date = msg.date().map(|d| d.to_rfc3339()).or(fallback_date).unwrap_or_default();

    Some(RemoteMessage {
        id: format!("{account_id}:{mailbox}:{uid}"),
        account_id: account_id.to_string(),
        mailbox: mailbox.to_string(),
        from_name,
        from_email,
        to: addr_list(msg.to()),
        cc: addr_list(msg.cc()),
        subject: msg.subject().unwrap_or("(nessun oggetto)").to_string(),
        preview,
        body,
        date,
        unread,
        flagged,
        attachments,
    })
}

async fn fetch_folder(
    session: &mut ImapSession,
    folder: &str,
    mailbox: &str,
    account_id: &str,
) -> Result<Vec<RemoteMessage>, String> {
    let selected = session
        .examine(folder)
        .await
        .map_err(|e| format!("Impossibile aprire la cartella “{folder}”: {e}"))?;
    if selected.exists == 0 {
        return Ok(vec![]);
    }
    let start = selected.exists.saturating_sub(MESSAGES_PER_MAILBOX - 1).max(1);
    let fetches: Vec<_> = session
        .fetch(format!("{start}:*"), "(UID FLAGS INTERNALDATE BODY.PEEK[])")
        .await
        .map_err(|e| format!("Lettura di “{folder}” non riuscita: {e}"))?
        .try_collect()
        .await
        .map_err(|e| format!("Lettura di “{folder}” non riuscita: {e}"))?;

    let mut out = Vec::new();
    for f in fetches {
        let (Some(uid), Some(raw)) = (f.uid, f.body()) else { continue };
        let flags: Vec<_> = f.flags().collect();
        let unread = !flags.iter().any(|fl| matches!(fl, async_imap::types::Flag::Seen));
        let flagged = flags.iter().any(|fl| matches!(fl, async_imap::types::Flag::Flagged));
        let fallback = f.internal_date().map(|d| d.to_rfc3339());
        if let Some(m) = parse_message(raw, account_id, mailbox, uid, unread, flagged, fallback) {
            out.push(m);
        }
    }
    Ok(out)
}

pub async fn fetch_messages(
    account_id: &str,
    ep: &Endpoint,
    username: &str,
) -> Result<Vec<RemoteMessage>, String> {
    let password = read_password(account_id)?;
    fetch_messages_with(account_id, ep, username, &password).await
}

async fn fetch_messages_with(
    account_id: &str,
    ep: &Endpoint,
    username: &str,
    password: &str,
) -> Result<Vec<RemoteMessage>, String> {
    let mut session = imap_login(ep, username, password).await?;

    let names: Vec<_> = session
        .list(Some(""), Some("*"))
        .await
        .map_err(|e| format!("Elenco cartelle non riuscito: {e}"))?
        .try_collect()
        .await
        .map_err(|e| format!("Elenco cartelle non riuscito: {e}"))?;

    let mut targets: Vec<(String, &'static str)> = Vec::new();
    for n in &names {
        if let Some(kind) = classify_mailbox(n.name(), n.attributes()) {
            if !targets.iter().any(|(_, k)| *k == kind) {
                targets.push((n.name().to_string(), kind));
            }
        }
    }

    let mut all = Vec::new();
    for (folder, kind) in targets {
        all.extend(fetch_folder(&mut session, &folder, kind, account_id).await?);
    }
    let _ = session.logout().await;
    Ok(all)
}

pub async fn test_imap(ep: &Endpoint, username: &str, password: &str) -> Result<(), String> {
    let mut session = imap_login(ep, username, password).await?;
    let _ = session.logout().await;
    Ok(())
}

// ───────────────────────── SMTP ─────────────────────────

fn smtp_transport(
    ep: &Endpoint,
    username: &str,
    password: &str,
) -> Result<AsyncSmtpTransport<Tokio1Executor>, String> {
    // I certificati di sistema si aggiungono a quelli incorporati, come per l'IMAP.
    let mut tls = TlsParameters::builder(ep.host.clone());
    for cert in rustls_native_certs::load_native_certs().certs {
        if let Ok(c) = Certificate::from_der(cert.to_vec()) {
            tls = tls.add_root_certificate(c);
        }
    }
    let tls = tls.build_rustls().map_err(|e| format!("Impostazioni TLS non valide: {e}"))?;
    // 465: TLS fin dall'inizio; qualsiasi altra porta (587): STARTTLS obbligatorio.
    let mode = if ep.port == 465 { Tls::Wrapper(tls) } else { Tls::Required(tls) };
    // "dangerous" indica solo che il TLS lo configuriamo noi: la verifica resta attiva.
    Ok(AsyncSmtpTransport::<Tokio1Executor>::builder_dangerous(&ep.host)
        .port(ep.port)
        .tls(mode)
        .timeout(Some(NET_TIMEOUT))
        .credentials(Credentials::new(username.to_string(), password.to_string()))
        .build())
}

pub async fn test_smtp(ep: &Endpoint, username: &str, password: &str) -> Result<(), String> {
    let ok = smtp_transport(ep, username, password)?
        .test_connection()
        .await
        .map_err(|e| format!("Accesso SMTP non riuscito: {e}"))?;
    if ok { Ok(()) } else { Err("Il server SMTP non ha accettato la connessione.".into()) }
}

pub fn build_message(mail: &OutgoingMail) -> Result<Message, String> {
    let from: Mailbox = format!("{} <{}>", mail.from_name.replace(['<', '>', '"'], ""), mail.from_email)
        .parse()
        .map_err(|e| format!("Mittente non valido: {e}"))?;
    let mut builder = Message::builder().from(from).subject(mail.subject.clone());
    if mail.to.is_empty() {
        return Err("Indica almeno un destinatario.".into());
    }
    for a in &mail.to {
        builder = builder.to(a.parse().map_err(|_| format!("Indirizzo non valido: {a}"))?);
    }
    for a in &mail.cc {
        builder = builder.cc(a.parse().map_err(|_| format!("Indirizzo non valido: {a}"))?);
    }
    for a in &mail.bcc {
        builder = builder.bcc(a.parse().map_err(|_| format!("Indirizzo non valido: {a}"))?);
    }
    if let Some(r) = mail.reply_to.as_deref().filter(|r| !r.is_empty()) {
        builder = builder.reply_to(r.parse().map_err(|_| format!("Indirizzo di risposta non valido: {r}"))?);
    }
    builder
        .multipart(MultiPart::alternative().singlepart(SinglePart::plain(mail.body.clone())))
        .map_err(|e| format!("Impossibile comporre il messaggio: {e}"))
}

pub async fn send_mail(
    account_id: &str,
    ep: &Endpoint,
    username: &str,
    mail: OutgoingMail,
) -> Result<(), String> {
    let password = read_password(account_id)?;
    let message = build_message(&mail)?;
    smtp_transport(ep, username, &password)?
        .send(message)
        .await
        .map_err(|e| format!("Invio non riuscito: {e}"))?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    const RAW: &[u8] = b"From: =?UTF-8?Q?Mar=C3=ACa_Rossi?= <maria@esempio.it>\r\nTo: me@esempio.com, Altro <altro@esempio.com>\r\nCc: cc@esempio.com\r\nSubject: Ciao\r\nDate: Tue, 8 Dec 2026 10:30:00 +0100\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"b\"\r\n\r\n--b\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nCorpo del messaggio\r\ndi prova.\r\n--b\r\nContent-Type: application/pdf; name=\"doc.pdf\"\r\nContent-Disposition: attachment; filename=\"doc.pdf\"\r\nContent-Transfer-Encoding: base64\r\n\r\nSGVsbG8=\r\n--b--\r\n";

    #[test]
    fn parses_headers_body_and_attachments() {
        let m = parse_message(RAW, "acc", "inbox", 7, true, false, None).unwrap();
        assert_eq!(m.id, "acc:inbox:7");
        assert_eq!(m.from_name, "Maria Rossi".replace("Maria", "Marìa"));
        assert_eq!(m.from_email, "maria@esempio.it");
        assert_eq!(m.to, vec!["me@esempio.com", "altro@esempio.com"]);
        assert_eq!(m.cc, vec!["cc@esempio.com"]);
        assert_eq!(m.subject, "Ciao");
        assert!(m.body.starts_with("Corpo del messaggio"));
        assert_eq!(m.preview, "Corpo del messaggio di prova.");
        assert!(m.date.starts_with("2026-12-08T10:30:00"));
        assert_eq!(m.attachments.len(), 1);
        assert_eq!(m.attachments[0].name, "doc.pdf");
        assert_eq!(m.attachments[0].kind, "pdf");
        assert!(m.unread && !m.flagged);
    }

    #[test]
    fn classifies_folders_by_name() {
        assert_eq!(classify_mailbox("INBOX", &[]), Some("inbox"));
        assert_eq!(classify_mailbox("Posta inviata", &[]), Some("sent"));
        assert_eq!(classify_mailbox("INBOX.Trash", &[]), Some("trash"));
        assert_eq!(classify_mailbox("[Gmail]/Spam", &[]), Some("junk"));
        assert_eq!(classify_mailbox("Lavoro", &[]), None);
        assert_eq!(classify_mailbox("Qualsiasi", &[NameAttribute::Drafts]), Some("drafts"));
    }

    #[test]
    fn builds_outgoing_message_and_rejects_bad_input() {
        let mail = OutgoingMail {
            from_name: "Mario \"Rossi\"".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["a@esempio.com".into()],
            cc: vec![],
            bcc: vec![],
            reply_to: None,
            subject: "Prova".into(),
            body: "Ciao".into(),
        };
        assert!(build_message(&mail).is_ok());
        let bad = OutgoingMail { to: vec!["non-un-indirizzo".into()], ..mail };
        assert!(build_message(&bad).is_err());
    }

    /// Prova contro un server IMAP reale: `OMA_IMAP_TEST=host:porta` (con utente mario@esempio.com).
    #[tokio::test]
    #[ignore]
    async fn live_imap_roundtrip() {
        let Ok(target) = std::env::var("OMA_IMAP_TEST") else { return };
        let (host, port) = target.split_once(':').unwrap();
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };

        test_imap(&ep, "mario@esempio.com", "segreta").await.expect("login valido");
        let err = test_imap(&ep, "mario@esempio.com", "sbagliata").await.unwrap_err();
        assert!(err.contains("rifiutato"), "{err}");
        assert!(!err.contains("sbagliata"), "la password non deve comparire nell'errore");

        let msgs = fetch_messages_with("acc", &ep, "mario@esempio.com", "segreta").await.unwrap();
        let inbox: Vec<_> = msgs.iter().filter(|m| m.mailbox == "inbox").collect();
        let sent: Vec<_> = msgs.iter().filter(|m| m.mailbox == "sent").collect();
        assert_eq!(inbox.len(), 1, "{msgs:?}");
        assert_eq!(inbox[0].subject, "Primo messaggio");
        assert_eq!(inbox[0].from_name, "Marìa");
        assert!(inbox[0].unread);
        assert_eq!(sent.len(), 1);
        assert!(!sent[0].unread);
    }

    /// Prova contro un server SMTP reale: `OMA_SMTP_TEST=host:porta`.
    #[tokio::test]
    #[ignore]
    async fn live_smtp_roundtrip() {
        let Ok(target) = std::env::var("OMA_SMTP_TEST") else { return };
        let (host, port) = target.split_once(':').unwrap();
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };
        test_smtp(&ep, "mario@esempio.com", "segreta").await.expect("login valido");
        assert!(test_smtp(&ep, "mario@esempio.com", "sbagliata").await.is_err());

        let mail = OutgoingMail {
            from_name: "Mario".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["maria@esempio.it".into()],
            cc: vec![],
            bcc: vec![],
            reply_to: None,
            subject: "Prova invio".into(),
            body: "Ciao dal test".into(),
        };
        smtp_transport(&ep, "mario@esempio.com", "segreta")
            .unwrap()
            .send(build_message(&mail).unwrap())
            .await
            .expect("invio riuscito");
    }
}
