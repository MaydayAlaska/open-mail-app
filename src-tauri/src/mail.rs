//! Accesso reale alla posta: IMAP per leggere, SMTP per inviare, keyring di sistema per le password.
//! Le password non passano mai dal file del profilo e non vengono mai scritte nei messaggi d'errore.

use lettre::message::header::{Header, HeaderName, HeaderValue as HeaderValue2};
use std::collections::HashMap;
use std::sync::Arc;

use async_imap::types::NameAttribute;
use base64::engine::general_purpose::STANDARD as BASE64;
use base64::Engine;
use lettre::address::Envelope;
use lettre::message::header::{ContentTransferEncoding, ContentType};
use lettre::message::{Attachment, Body, Mailbox, MultiPart, SinglePart};
use lettre::transport::smtp::authentication::{Credentials, Mechanism};
use lettre::transport::smtp::client::{Certificate, Tls, TlsParameters};
use lettre::{AsyncSmtpTransport, AsyncTransport, Message, Tokio1Executor};
use mail_parser::decoders::{base64::base64_decode, quoted_printable::quoted_printable_decode};
use mail_parser::{Encoding, HeaderValue, Message as ParsedMessage, MessageParser, MessagePart, MimeHeaders, PartType};
use serde::{Deserialize, Serialize};
use tokio::net::TcpStream;
use tokio::time::{timeout, Duration};
use tokio_rustls::rustls::pki_types::ServerName;
use tokio_rustls::rustls::{ClientConfig, RootCertStore};
use tokio_rustls::{client::TlsStream, TlsConnector};

use crate::{html, invite, pgp, sender_check, unsubscribe as leave};

const KEYRING_SERVICE: &str = "open-mail-app";
const NET_TIMEOUT: Duration = Duration::from_secs(20);
// ───────────────────────── Tipi condivisi con il frontend ─────────────────────────

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Endpoint {
    pub host: String,
    pub port: u16,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct RemoteAttachment {
    pub name: String,
    pub size: String,
    #[serde(rename = "type")]
    pub kind: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct RemoteMessage {
    #[serde(default)]
    pub invite: Option<invite::Invite>,
    /// "signed" o "encrypted".
    #[serde(default)]
    pub pgp: Option<String>,
    #[serde(default)]
    pub unsubscribe: Option<String>,
    /// Basta una richiesta all'indirizzo di disiscrizione (RFC 8058).
    #[serde(default)]
    pub one_click: bool,
    /// Il servizio di posta non ha confermato il dominio del mittente (DMARC).
    #[serde(default)]
    pub unproven: bool,
    pub id: String,
    pub account_id: String,
    pub mailbox: String,
    /// Cartella e UID sul server.
    #[serde(default)]
    pub folder: String,
    #[serde(default)]
    pub uid: u32,
    pub from_name: String,
    pub from_email: String,
    pub to: Vec<String>,
    pub cc: Vec<String>,
    /// Presente solo nelle bozze e nelle copie inviate salvate da noi.
    #[serde(default)]
    pub bcc: Vec<String>,
    pub subject: String,
    pub preview: String,
    pub body: String,
    /// HTML già ripulito, se il messaggio ne ha uno.
    #[serde(default)]
    pub html: Option<String>,
    #[serde(default)]
    pub message_id: Option<String>,
    #[serde(default)]
    pub in_reply_to: Option<String>,
    #[serde(default)]
    pub references: Vec<String>,
    pub date: String,
    pub unread: bool,
    pub flagged: bool,
    pub attachments: Vec<RemoteAttachment>,
    /// Dimensione del messaggio originale in byte; 0 se non è nota.
    #[serde(default)]
    pub size: usize,
    /// Scaricata solo l'intestazione: il testo che lo dice si scrive alla lettura.
    #[serde(default)]
    pub too_big: bool,
    /// "high" o "low", se il mittente l'ha indicata.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub priority: Option<String>,
    /// Categoria assegnata dal server (es. Gmail: "primary", "social", "promotions", "updates").
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub category: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct OutgoingAttachment {
    pub name: String,
    #[serde(default)]
    pub content_type: String,
    /// Contenuto in base64.
    pub data: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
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
    #[serde(default)]
    pub html: Option<String>,
    #[serde(default)]
    pub attachments: Vec<OutgoingAttachment>,
    #[serde(default)]
    pub in_reply_to: Option<String>,
    #[serde(default)]
    pub references: Vec<String>,
    /// Firma e cifratura OpenPGP.
    #[serde(default)]
    pub pgp: Option<pgp::Options>,
    /// Risposta a un invito (iCalendar).
    #[serde(default)]
    pub calendar: Option<String>,
    /// "high" o "low"; assente per la priorità normale.
    #[serde(default)]
    pub priority: Option<String>,
}

// ───────────────────────── Keyring ─────────────────────────

fn entry(account_id: &str) -> Result<keyring::Entry, String> {
    keyring::Entry::new(KEYRING_SERVICE, account_id)
        .map_err(|e| tr!("mail.system_keyring_not_available", e = e))
}

pub fn store_password(account_id: &str, password: &str) -> Result<(), String> {
    entry(account_id)?
        .set_password(password)
        .map_err(|e| tr!("mail.could_not_save_the_password_in", e = e))
}

/// `Ok(None)` se la voce non c'è; errore se il portachiavi non risponde.
pub fn find_password(account_id: &str) -> Result<Option<String>, String> {
    match entry(account_id)?.get_password() {
        Ok(password) => Ok(Some(password)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(e) => Err(tr!("mail.could_not_read_the_password_from_2", e = e)),
    }
}

pub fn read_password(account_id: &str) -> Result<String, String> {
    entry(account_id)?.get_password().map_err(|e| match e {
        keyring::Error::NoEntry => tr!("mail.password_not_found_enter_it_again").to_string(),
        other => tr!("mail.could_not_read_the_password_from", other = other),
    })
}

pub fn forget_password(account_id: &str) -> Result<(), String> {
    match entry(account_id)?.delete_credential() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(tr!("mail.could_not_delete_the_password_from", e = e)),
    }
}

/// Una password salvata insieme ai server a cui può essere inviata. La pagina indica il server
/// a ogni richiesta: senza questo legame potrebbe farsela spedire altrove.
#[derive(Serialize, Deserialize, Debug, Default, PartialEq)]
struct Sealed {
    secret: String,
    incoming: Option<String>,
    outgoing: Option<String>,
}

const SEALED: &str = "oma-sealed:";

pub fn host_key(host: &str) -> String {
    host.trim().trim_end_matches('.').to_ascii_lowercase()
}

impl Sealed {
    /// Le password salvate dalle versioni precedenti non hanno server: si legano al primo uso.
    fn parse(saved: String) -> Self {
        saved
            .strip_prefix(SEALED)
            .and_then(|json| serde_json::from_str(json).ok())
            .unwrap_or(Sealed { secret: saved, ..Default::default() })
    }

    fn encode(&self) -> Result<String, String> {
        serde_json::to_string(self).map(|j| format!("{SEALED}{j}")).map_err(|e| e.to_string())
    }

    /// Vero se il legame è cambiato e va salvato; errore se il server non è quello legato.
    fn authorize(&mut self, incoming: Option<&str>, outgoing: Option<&str>) -> Result<bool, String> {
        let mut changed = false;
        for (bound, asked) in [(&mut self.incoming, incoming), (&mut self.outgoing, outgoing)] {
            let Some(asked) = asked.map(host_key) else { continue };
            match bound {
                Some(host) if *host == asked => {}
                Some(host) => {
                    return Err(tr!("mail.the_password_is_saved_for_not", host = host, asked = asked))
                }
                None => {
                    *bound = Some(asked);
                    changed = true;
                }
            }
        }
        Ok(changed)
    }
}

/// Salva la password di un account legandola ai suoi server.
pub fn seal_password(account_id: &str, password: &str, incoming: &str, outgoing: Option<&str>) -> Result<(), String> {
    let sealed = Sealed {
        secret: password.into(),
        incoming: Some(host_key(incoming)),
        outgoing: outgoing.map(host_key),
    };
    store_password(account_id, &sealed.encode()?)
}

/// La password, solo se i server a cui sta per andare sono quelli per cui è stata salvata.
pub fn password_for(account_id: &str, incoming: Option<&str>, outgoing: Option<&str>) -> Result<String, String> {
    // Le voci con ":" sono la chiave dell'archivio e i token OAuth2: non sono password da spedire.
    if account_id.contains(':') {
        return Err(tr!("mail.invalid_account").into());
    }
    let mut sealed = Sealed::parse(read_password(account_id)?);
    if sealed.authorize(incoming, outgoing)? {
        store_password(account_id, &sealed.encode()?)?;
    }
    Ok(sealed.secret)
}

// ───────────────────────── IMAP ─────────────────────────

pub(crate) type ImapSession = async_imap::Session<TlsStream<TcpStream>>;

#[allow(deprecated)]
pub(crate) fn tls_connector() -> TlsConnector {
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

/// Risposta al meccanismo XOAUTH2 di Google e Microsoft.
struct XOauth2 {
    response: String,
}

impl async_imap::Authenticator for XOauth2 {
    type Response = String;

    fn process(&mut self, _challenge: &[u8]) -> String {
        // Dopo un rifiuto il server manda un'altra richiesta: si risponde a vuoto per chiudere.
        std::mem::take(&mut self.response)
    }
}

pub(crate) async fn imap_login(ep: &Endpoint, username: &str, password: &str, oauth: bool) -> Result<ImapSession, String> {
    let tcp = timeout(NET_TIMEOUT, TcpStream::connect((ep.host.as_str(), ep.port)))
        .await
        .map_err(|_| tr!("mail.timed_out_while_connecting_to", p0 = ep.host))?
        .map_err(|e| tr!("mail.could_not_connect_to", p0 = ep.host, p1 = ep.port, e = e))?;
    let name = ServerName::try_from(ep.host.clone())
        .map_err(|_| tr!("mail.invalid_server_name", p0 = ep.host))?;
    let tls = tls_connector()
        .connect(name, tcp)
        .await
        .map_err(|e| tr!("mail.secure_connection_to_failed", p0 = ep.host, e = e))?;
    let mut client = async_imap::Client::new(tls);
    match client.read_response().await {
        Some(Ok(_)) => {}
        Some(Err(e)) => return Err(tr!("mail.the_imap_server_did_not_respond", e = e)),
        None => return Err(tr!("mail.the_imap_server_closed_the_connection").into()),
    }
    if oauth {
        let response = format!("user={username}\x01auth=Bearer {password}\x01\x01");
        client
            .authenticate("XOAUTH2", XOauth2 { response })
            .await
            .map_err(|(e, _)| tr!("mail.imap_sign_in_refused", e = e))
    } else {
        client
            .login(username, password)
            .await
            .map_err(|(e, _)| tr!("mail.imap_sign_in_refused", e = e))
    }
}

/// Mappa gli attributi SPECIAL-USE o, in mancanza, il nome della cartella, sulle nostre caselle.
pub(crate) fn classify_mailbox(name: &str, attrs: &[NameAttribute<'_>]) -> Option<&'static str> {
    for a in attrs {
        match a {
            NameAttribute::Sent => return Some("sent"),
            NameAttribute::Drafts => return Some("drafts"),
            NameAttribute::Trash => return Some("trash"),
            NameAttribute::Junk => return Some("junk"),
            NameAttribute::Archive => return Some("archive"),
            NameAttribute::All => return Some("all"),
            _ => {}
        }
    }
    if name.eq_ignore_ascii_case("INBOX") {
        return Some("inbox");
    }
    // Il server manda i nomi in UTF-7 modificato; si decodifica prima di toccare le maiuscole.
    let leaf = crate::utf7::decode(name.rsplit(['/', '.']).next().unwrap_or(name)).to_lowercase();
    let folders = &crate::words::words().folders;
    [
        ("sent", &folders.sent),
        ("drafts", &folders.drafts),
        ("trash", &folders.trash),
        ("junk", &folders.junk),
        ("archive", &folders.archive),
    ]
    .into_iter()
    .find(|(_, names)| names.iter().any(|n| *n == leaf))
    .map(|(mailbox, _)| mailbox)
}

fn human_size(bytes: usize) -> String {
    if bytes >= 1_048_576 {
        format!("{:.1} MB", bytes as f64 / 1_048_576.0).replace('.', &tr!("format.decimal"))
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

/// Oltre questa dimensione le immagini nel testo restano normali allegati.
const INLINE_LIMIT: usize = 3 * 1024 * 1024;

fn content_type(p: &MessagePart<'_>) -> String {
    p.content_type()
        .map(|c| format!("{}/{}", c.ctype(), c.subtype().unwrap_or("")))
        .unwrap_or_default()
}

fn part_name(p: &MessagePart<'_>) -> String {
    p.attachment_name().map_or_else(|| tr!("mail.unnamed_attachment"), str::to_string)
}

/// Il tipo dichiarato dal mittente finisce nell'HTML dopo la pulizia: si accettano solo questi,
/// riscritti da noi.
fn inline_type(declared: &str) -> Option<&'static str> {
    const KNOWN: [&str; 7] =
        ["image/png", "image/jpeg", "image/gif", "image/webp", "image/bmp", "image/avif", "image/svg+xml"];
    let declared = declared.to_ascii_lowercase();
    if declared == "image/jpg" || declared == "image/pjpeg" {
        return Some("image/jpeg");
    }
    KNOWN.into_iter().find(|k| *k == declared)
}

/// L'HTML da mostrare, con le immagini incluse, e gli identificativi delle immagini usate.
fn readable_html(msg: &ParsedMessage<'_>) -> (Option<String>, Vec<String>) {
    let Some(source) = msg.html_part(0).and_then(|p| match &p.body {
        PartType::Html(h) => Some(h.to_string()),
        _ => None,
    }) else {
        return (None, vec![]);
    };
    let mut images = HashMap::new();
    let mut total = 0;
    for p in msg.attachments() {
        let (Some(cid), ct) = (p.content_id(), content_type(p)) else { continue };
        let cid = cid.trim_matches(['<', '>']);
        let Some(ct) = inline_type(&ct) else { continue };
        if source.contains(&format!("cid:{cid}")) && total + p.len() <= INLINE_LIMIT {
            total += p.len();
            images.insert(cid.to_string(), format!("data:{ct};base64,{}", BASE64.encode(p.contents())));
        }
    }
    let clean = html::inline_images(&html::for_reading(&source), &images);
    (Some(clean), images.into_keys().collect())
}

/// Gli allegati da elencare: quelli che non sono già mostrati nel testo.
fn listed_parts<'x>(msg: &'x ParsedMessage<'x>, inline: &[String]) -> Vec<&'x MessagePart<'x>> {
    msg.attachments()
        .filter(|p| !p.content_id().is_some_and(|c| inline.iter().any(|i| i == c.trim_matches(['<', '>']))))
        .collect()
}

/// Gli allegati con il loro contenuto, nello stesso ordine di `RemoteMessage::attachments`.
pub fn extract_attachments(raw: &[u8]) -> Result<Vec<(String, String, Vec<u8>)>, String> {
    let msg = MessageParser::default()
        .parse(raw)
        .ok_or(tr!("mail.the_message_cannot_be_read"))?;
    let (_, inline) = readable_html(&msg);
    Ok(listed_parts(&msg, &inline)
        .into_iter()
        .map(|p| {
            let bytes = match &p.body {
                PartType::Message(m) => m.raw_message().to_vec(),
                _ => p.contents().to_vec(),
            };
            (part_name(p), content_type(p), bytes)
        })
        .collect())
}

/// Trasforma un messaggio grezzo (RFC 5322) in `RemoteMessage`.
/// L'indirizzo di disiscrizione: meglio la pagina web, altrimenti la mail.
fn unsubscribe_target(header: &str) -> Option<String> {
    let targets: Vec<String> = header
        .split('<')
        .skip(1)
        .filter_map(|part| part.split_once('>'))
        .map(|(url, _)| url.split_whitespace().collect())
        .collect();
    targets
        .iter()
        .find(|u| u.starts_with("https://"))
        .or_else(|| targets.iter().find(|u| u.starts_with("mailto:")))
        .cloned()
}

fn find_signature(raw: &[u8]) -> bool {
    raw.windows(29).any(|w| w == b"-----BEGIN PGP SIGNATURE-----")
}

pub fn is_multipart_encrypted(raw: &[u8]) -> bool {
    MessageParser::default()
        .parse(raw)
        .is_some_and(|m| m.content_type().is_some_and(|c| c.ctype() == "multipart" && c.subtype() == Some("encrypted")))
}

pub fn signed_boundary(raw: &[u8]) -> Option<String> {
    let msg = MessageParser::default().parse(raw)?;
    let kind = msg.content_type()?;
    (kind.ctype() == "multipart" && kind.subtype() == Some("signed"))
        .then(|| kind.attribute("boundary").map(str::to_string))?
}

/// Vero se un messaggio firmato ha parti oltre al contenuto e alla firma: non sono coperte.
pub fn signed_extra_parts(raw: &[u8]) -> bool {
    MessageParser::default().parse(raw).is_some_and(|m| {
        matches!(m.parts.first().map(|p| &p.body), Some(PartType::Multipart(ids)) if ids.len() != 2)
    })
}

/// Il testo del calendario allegato a un invito.
pub fn calendar_text(raw: &[u8]) -> Option<String> {
    let msg = MessageParser::default().parse(raw)?;
    msg.parts
        .iter()
        .find(|p| content_type(p).eq_ignore_ascii_case("text/calendar"))
        .and_then(|p| String::from_utf8(p.contents().to_vec()).ok())
}

/// Molti server dichiarano UTF-8 (o niente) ma spediscono Windows-1252: le accentate
/// diventerebbero "\u{FFFD}". In quel caso il testo si rilegge dai byte originali.
fn repair_charset(msg: &mut ParsedMessage<'_>) {
    let raw: &[u8] = &msg.raw_message;
    for part in &mut msg.parts {
        let declared = part.content_type().and_then(|c| c.attribute("charset")).map(str::to_ascii_lowercase);
        if !matches!(declared.as_deref(), None | Some("utf-8" | "utf8" | "us-ascii")) {
            continue;
        }
        let (PartType::Text(text) | PartType::Html(text)) = &mut part.body else { continue };
        if !text.contains('\u{FFFD}') {
            continue;
        }
        let Some(source) = raw.get(part.offset_body..part.offset_end) else { continue };
        let bytes = match part.encoding {
            Encoding::QuotedPrintable => quoted_printable_decode(source),
            Encoding::Base64 => base64_decode(source),
            Encoding::None => Some(source.to_vec()),
        };
        let Some(bytes) = bytes else { continue };
        // Se c'è già dell'UTF-8 valido, è solo un byte rovinato: meglio non toccare il resto.
        if !bytes.utf8_chunks().any(|c| !c.valid().is_ascii()) {
            *text = encoding_rs::WINDOWS_1252.decode(&bytes).0.into_owned().into();
        }
    }
}

pub fn parse_message(
    raw: &[u8],
    account_id: &str,
    mailbox: &str,
    uid: u32,
    unread: bool,
    flagged: bool,
    fallback_date: Option<String>,
) -> Option<RemoteMessage> {
    let mut msg = MessageParser::default().parse(raw)?;
    repair_charset(&mut msg);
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

    let (html, inline) = readable_html(&msg);
    let attachments = listed_parts(&msg, &inline)
        .into_iter()
        .map(|p| {
            let name = part_name(p);
            RemoteAttachment {
                size: human_size(p.len()),
                kind: attachment_kind(&name, &content_type(p)).into(),
                name,
            }
        })
        .collect();

    let ids = |v: &HeaderValue<'_>| -> Vec<String> {
        v.as_text_list().map(|l| l.into_iter().map(str::to_string).collect()).unwrap_or_default()
    };

    let calendar = msg
        .parts
        .iter()
        .find(|p| content_type(p).eq_ignore_ascii_case("text/calendar"))
        .and_then(|p| std::str::from_utf8(p.contents()).ok());
    let invite = calendar.and_then(invite::parse);
    let protected = match msg.content_type().map(|c| (c.ctype(), c.subtype())) {
        Some(("multipart", Some("encrypted"))) => Some("encrypted"),
        Some(("multipart", Some("signed"))) if find_signature(raw) => Some("signed"),
        _ if body.starts_with("-----BEGIN PGP MESSAGE-----") => Some("encrypted"),
        _ => None,
    }
    .map(str::to_string);

    let unsubscribe = msg.header_raw("List-Unsubscribe").and_then(unsubscribe_target);

    // Vale solo la prima intestazione, aggiunta dal proprio server: le successive può averle scritte
    // chi spedisce. `header_raw` darebbe l'ultima.
    let unproven = msg.parts[0]
        .headers
        .iter()
        .find(|h| h.name().eq_ignore_ascii_case("Authentication-Results"))
        .and_then(|h| std::str::from_utf8(&msg.raw_message[h.offset_start as usize..h.offset_end as usize]).ok())
        .is_some_and(|results| sender_check::failed(results, msg.header_raw("List-Id").is_some()));

    let one_click = unsubscribe.as_deref().is_some_and(|u| u.starts_with("https://"))
        && leave::one_click(msg.header_raw("List-Unsubscribe-Post"));

    let date = msg.date().map(|d| d.to_rfc3339()).or(fallback_date).unwrap_or_default();
    let priority = priority_of(msg.header_raw("X-Priority"), msg.header_raw("Importance"));

    Some(RemoteMessage {
        priority,
        category: None,
        size: raw.len(),
        too_big: false,
        unsubscribe,
        one_click,
        unproven,
        invite,
        pgp: protected,
        id: format!("{account_id}:{mailbox}:{uid}"),
        account_id: account_id.to_string(),
        mailbox: mailbox.to_string(),
        folder: String::new(),
        uid,
        from_name,
        from_email,
        to: addr_list(msg.to()),
        cc: addr_list(msg.cc()),
        bcc: addr_list(msg.bcc()),
        subject: msg.subject().unwrap_or_default().to_string(),
        preview,
        body,
        html,
        message_id: msg.message_id().map(str::to_string),
        in_reply_to: ids(msg.in_reply_to()).into_iter().next(),
        references: ids(msg.references()),
        date,
        unread,
        flagged,
        attachments,
    })
}

pub async fn test_imap(ep: &Endpoint, username: &str, password: &str, oauth: bool) -> Result<(), String> {
    let mut session = imap_login(ep, username, password, oauth).await?;
    let _ = session.logout().await;
    Ok(())
}

// ───────────────────────── SMTP ─────────────────────────

/// Le due intestazioni con cui i programmi di posta segnano la priorità.
macro_rules! text_header {
    ($type:ident, $name:literal) => {
        #[derive(Clone)]
        struct $type(String);

        impl Header for $type {
            fn name() -> HeaderName {
                HeaderName::new_from_ascii_str($name)
            }
            fn parse(value: &str) -> Result<Self, Box<dyn std::error::Error + Send + Sync>> {
                Ok($type(value.into()))
            }
            fn display(&self) -> HeaderValue2 {
                HeaderValue2::new(Self::name(), self.0.clone())
            }
        }
    };
}
text_header!(XPriority, "X-Priority");
text_header!(Importance, "Importance");

fn priority_of(x_priority: Option<&str>, importance: Option<&str>) -> Option<String> {
    let number = x_priority.and_then(|v| v.trim().chars().next()).and_then(|c| c.to_digit(10));
    let word = importance.map(|v| v.trim().to_ascii_lowercase());
    match (number, word.as_deref()) {
        (Some(1 | 2), _) | (_, Some("high")) => Some("high".into()),
        (Some(4 | 5), _) | (_, Some("low")) => Some("low".into()),
        _ => None,
    }
}

/// Il messaggio com'era, senza Ccn e con chi lo reindirizza in testa.
fn resent(raw: &[u8], from: &str, to: &[String], date: &str, id: &str) -> Vec<u8> {
    let mut out = format!(
        "Resent-From: {from}\r\nResent-To: {}\r\nResent-Date: {date}\r\nResent-Message-ID: <{id}>\r\n",
        to.join(", ")
    )
    .into_bytes();
    let (mut header, mut skipping) = (true, false);
    for line in raw.split_inclusive(|b| *b == b'\n') {
        let text = line.strip_suffix(b"\n").unwrap_or(line);
        let text = text.strip_suffix(b"\r").unwrap_or(text);
        if header {
            let continuation = matches!(text.first(), Some(b' ' | b'\t'));
            if !continuation {
                skipping = text.len() >= 4 && text[..4].eq_ignore_ascii_case(b"bcc:");
            }
            header = !text.is_empty();
            if skipping && header {
                continue;
            }
        }
        out.extend_from_slice(text);
        out.extend_from_slice(b"\r\n");
    }
    out
}

pub async fn redirect(
    ep: &Endpoint,
    username: &str,
    password: &str,
    oauth: bool,
    raw: &[u8],
    from: &str,
    to: &[String],
) -> Result<(), String> {
    let address = |a: &str| a.parse::<lettre::Address>().map_err(|_| tr!("mail.invalid_address", a = a));
    let sender = address(from)?;
    let recipients = to.iter().map(|a| address(a)).collect::<Result<Vec<_>, _>>()?;
    let domain = sender.domain().to_string();
    let nanos = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or_default();
    let data = resent(raw, from, to, &chrono::Utc::now().to_rfc2822(), &format!("{nanos}@{domain}"));
    let envelope = Envelope::new(Some(sender), recipients).map_err(|_| tr!("mail.enter_at_least_one_recipient").to_string())?;
    smtp_transport(ep, username, password, oauth)?
        .send_raw(&envelope, &data)
        .await
        .map_err(|e| tr!("mail.sending_failed", e = e))?;
    Ok(())
}

/// Il messaggio con ogni allegato sostituito da una riga che lo nomina; `None` se non ne ha.
pub fn without_attachments(raw: &[u8]) -> Result<Option<Vec<u8>>, String> {
    let msg = MessageParser::default().parse(raw).ok_or(tr!("mail.the_message_cannot_be_read"))?;
    if matches!(
        msg.content_type().map(|c| (c.ctype(), c.subtype())),
        Some(("multipart", Some("signed" | "encrypted")))
    ) {
        return Err(tr!("mail.the_message_is_signed_or_encrypted").into());
    }
    let (_, inline) = readable_html(&msg);
    let mut parts: Vec<(usize, usize, String)> = listed_parts(&msg, &inline)
        .into_iter()
        .map(|p| (p.offset_header, p.offset_end, part_name(p).replace(['\r', '\n'], " ")))
        .collect();
    if parts.is_empty() {
        return Ok(None);
    }
    parts.sort_unstable_by_key(|p| p.0);
    let note = |name: &str| {
        tr!("mail.content_type_text_plain_charset_utf", name = name)
    };
    let mut out = Vec::with_capacity(raw.len());
    let mut done = 0;
    for (start, end, name) in parts {
        if start < done || end > raw.len() {
            continue;
        }
        if start == 0 {
            // Il messaggio è tutto un allegato: restano le intestazioni che non riguardano il contenuto.
            let mut skipping = false;
            for line in raw.split_inclusive(|b| *b == b'\n') {
                if line == b"\r\n" || line == b"\n" {
                    break;
                }
                if !matches!(line.first(), Some(b' ' | b'\t')) {
                    skipping = line.len() >= 8 && line[..8].eq_ignore_ascii_case(b"content-");
                }
                if !skipping {
                    out.extend_from_slice(line);
                }
            }
        } else {
            out.extend_from_slice(&raw[done..start]);
        }
        out.extend_from_slice(note(&name).as_bytes());
        done = end;
    }
    out.extend_from_slice(&raw[done..]);
    Ok(Some(out))
}

fn smtp_transport(
    ep: &Endpoint,
    username: &str,
    password: &str,
    oauth: bool,
) -> Result<AsyncSmtpTransport<Tokio1Executor>, String> {
    // I certificati di sistema si aggiungono a quelli incorporati, come per l'IMAP.
    let mut tls = TlsParameters::builder(ep.host.clone());
    for cert in rustls_native_certs::load_native_certs().certs {
        if let Ok(c) = Certificate::from_der(cert.to_vec()) {
            tls = tls.add_root_certificate(c);
        }
    }
    let tls = tls.build_rustls().map_err(|e| tr!("mail.invalid_tls_settings", e = e))?;
    // 465: TLS fin dall'inizio; qualsiasi altra porta (587): STARTTLS obbligatorio.
    let mode = if ep.port == 465 { Tls::Wrapper(tls) } else { Tls::Required(tls) };
    // "dangerous" indica solo che il TLS lo configuriamo noi: la verifica resta attiva.
    let mut builder = AsyncSmtpTransport::<Tokio1Executor>::builder_dangerous(&ep.host)
        .port(ep.port)
        .tls(mode)
        .timeout(Some(NET_TIMEOUT))
        .credentials(Credentials::new(username.to_string(), password.to_string()));
    if oauth {
        builder = builder.authentication(vec![Mechanism::Xoauth2]);
    }
    Ok(builder.build())
}

pub async fn test_smtp(ep: &Endpoint, username: &str, password: &str, oauth: bool) -> Result<(), String> {
    let ok = smtp_transport(ep, username, password, oauth)?
        .test_connection()
        .await
        .map_err(|e| tr!("mail.smtp_sign_in_failed", e = e))?;
    if ok { Ok(()) } else { Err(tr!("mail.the_smtp_server_did_not_accept").into()) }
}

fn sender(mail: &OutgoingMail) -> Result<Mailbox, String> {
    format!("{} <{}>", mail.from_name.replace(['<', '>', '"'], ""), mail.from_email)
        .parse()
        .map_err(|e| tr!("mail.invalid_sender", e = e))
}

fn compose(mail: &OutgoingMail, keep_bcc: bool, draft: bool) -> Result<Message, String> {
    let from = sender(mail)?;
    let mut builder = Message::builder().from(from.clone()).subject(mail.subject.clone()).message_id(None);
    if keep_bcc {
        builder = builder.keep_bcc();
    }
    if mail.to.is_empty() && !draft {
        return Err(tr!("mail.enter_at_least_one_recipient").into());
    }
    for a in &mail.to {
        builder = builder.to(a.parse().map_err(|_| tr!("mail.invalid_address", a = a))?);
    }
    for a in &mail.cc {
        builder = builder.cc(a.parse().map_err(|_| tr!("mail.invalid_address", a = a))?);
    }
    for a in &mail.bcc {
        builder = builder.bcc(a.parse().map_err(|_| tr!("mail.invalid_address", a = a))?);
    }
    if let Some(r) = mail.reply_to.as_deref().filter(|r| !r.is_empty()) {
        builder = builder.reply_to(r.parse().map_err(|_| tr!("mail.invalid_reply_to_address", r = r))?);
    }
    if let Some((number, word)) = match mail.priority.as_deref() {
        Some("high") => Some(("1", "high")),
        Some("low") => Some(("5", "low")),
        _ => None,
    } {
        builder = builder.header(XPriority(number.into())).header(Importance(word.into()));
    }
    if let Some(id) = &mail.in_reply_to {
        builder = builder.in_reply_to(angled(id));
    }
    if !mail.references.is_empty() {
        builder = builder.references(mail.references.iter().map(|r| angled(r)).collect::<Vec<_>>().join(" "));
    }
    if draft {
        // Una bozza può non avere destinatari; la busta non viene mai usata.
        let envelope = Envelope::new(Some(from.email.clone()), vec![from.email])
            .map_err(|e| tr!("mail.could_not_compose_the_draft", e = e))?;
        builder = builder.envelope(envelope);
    }
    let mut body = content(mail)?;
    // Le bozze restano modificabili: si proteggono solo alla spedizione.
    if let Some(options) = mail.pgp.filter(|o| !draft && (o.sign || o.encrypt)) {
        let visible: Vec<String> = mail.to.iter().chain(&mail.cc).cloned().collect();
        body = pgp::protect(body, options, &mail.from_email, &visible, &mail.bcc)?;
    }
    builder
        .multipart(body)
        .map_err(|e| tr!("mail.could_not_compose_the_message", e = e))
}

/// Limite complessivo degli allegati: oltre, quasi tutti i server rifiutano.
const ATTACHMENT_LIMIT: usize = 25 * 1024 * 1024;

fn content(mail: &OutgoingMail) -> Result<MultiPart, String> {
    let plain = MultiPart::alternative().singlepart(SinglePart::plain(mail.body.clone()));
    let text = match mail.html.as_deref().filter(|h| !h.trim().is_empty()) {
        Some(h) => {
            let (clean, images) = html::for_sending(h);
            if images.is_empty() {
                plain.singlepart(SinglePart::html(clean))
            } else {
                // Le immagini del testo viaggiano insieme all'HTML (multipart/related) e lo
                // richiamano con `cid:`: così le mostrano tutti i programmi di posta.
                if images.iter().map(|i| i.data.len()).sum::<usize>() > ATTACHMENT_LIMIT {
                    return Err(tr!("mail.the_images_in_the_text_exceed").into());
                }
                let mut related = MultiPart::related().singlepart(SinglePart::html(clean));
                for image in images {
                    let kind = ContentType::parse(image.kind).map_err(|e| e.to_string())?;
                    related = related.singlepart(Attachment::new_inline(image.cid).body(image.data, kind));
                }
                plain.multipart(related)
            }
        }
        None => plain,
    };
    let text = match &mail.calendar {
        Some(ics) => text.singlepart(
            SinglePart::builder()
                .header(ContentType::parse("text/calendar; method=REPLY; charset=utf-8").map_err(|e| e.to_string())?)
                .body(ics.clone()),
        ),
        None => text,
    };
    if mail.attachments.is_empty() {
        return Ok(text);
    }
    let mut mixed = MultiPart::mixed().multipart(text);
    let mut total = 0;
    for a in &mail.attachments {
        let bytes = BASE64
            .decode(&a.data)
            .map_err(|_| tr!("mail.unreadable_attachment", p0 = a.name))?;
        total += bytes.len();
        if total > ATTACHMENT_LIMIT {
            return Err(tr!("mail.attachments_too_large").into());
        }
        let kind = ContentType::parse(&a.content_type)
            .or_else(|_| ContentType::parse("application/octet-stream"))
            .map_err(|e| e.to_string())?;
        mixed = mixed.singlepart(attachment_part(&a.name, bytes, kind)?);
    }
    Ok(mixed)
}

/// Un messaggio allegato non si può codificare in base64 (RFC 2046): va com'è, in 7 o 8 bit.
/// Se ha righe troppo lunghe o byte nulli non può viaggiare così e parte come file qualunque.
fn attachment_part(name: &str, bytes: Vec<u8>, kind: ContentType) -> Result<SinglePart, String> {
    let attachment = Attachment::new(name.to_string());
    if kind != ContentType::parse("message/rfc822").map_err(|e| e.to_string())? {
        return Ok(attachment.body(bytes, kind));
    }
    // Il limite di SMTP è di 998 byte per riga, senza contare il ritorno a capo.
    let lines = || bytes.split(|b| *b == b'\n').map(|l| l.strip_suffix(b"\r").unwrap_or(l));
    if lines().any(|l| l.len() > 998 || l.contains(&0) || l.contains(&b'\r')) {
        let kind = ContentType::parse("application/octet-stream").map_err(|e| e.to_string())?;
        return Ok(attachment.body(bytes, kind));
    }
    let encoding = if bytes.is_ascii() { ContentTransferEncoding::SevenBit } else { ContentTransferEncoding::EightBit };
    let crlf = lines().collect::<Vec<_>>().join(&b"\r\n"[..]);
    Ok(attachment.body(Body::dangerous_pre_encoded(crlf, encoding), kind))
}

/// Un identificativo tra parentesi angolari, senza caratteri che rompano l'intestazione.
fn angled(id: &str) -> String {
    let id: String = id.chars().filter(|c| c.is_ascii_graphic() && !"<>".contains(*c)).collect();
    format!("<{id}>")
}

/// Il messaggio da spedire: l'intestazione Bcc non compare.
pub fn build_message(mail: &OutgoingMail) -> Result<Message, String> {
    compose(mail, false, false)
}

/// La copia da conservare in Inviati o in Bozze, con i destinatari nascosti.
pub fn build_stored_copy(mail: &OutgoingMail, draft: bool) -> Result<Vec<u8>, String> {
    compose(mail, true, draft).map(|m| m.formatted())
}

pub async fn send_mail(
    ep: &Endpoint,
    username: &str,
    password: &str,
    oauth: bool,
    mail: &OutgoingMail,
) -> Result<(), String> {
    let message = build_message(mail)?;
    smtp_transport(ep, username, password, oauth)?
        .send(message)
        .await
        .map_err(|e| tr!("mail.sending_failed", e = e))?;
    Ok(())
}

#[cfg(test)]
mod tests {
    #[test]
    fn redirected_mail_keeps_its_author_and_drops_bcc() {
        let raw = b"From: a@x.it\nBcc: segreto@x.it,\n altro@x.it\nSubject: ciao\n\nBcc: resta nel testo\n";
        let out = super::resent(raw, "io@y.it", &["b@z.it".into()], "data", "1@y.it");
        let out = String::from_utf8(out).unwrap();
        assert!(out.starts_with("Resent-From: io@y.it\r\nResent-To: b@z.it\r\n"), "{out}");
        assert!(out.contains("From: a@x.it\r\nSubject: ciao\r\n\r\nBcc: resta nel testo\r\n"), "{out}");
        assert!(!out.contains("segreto") && !out.contains("altro@"), "{out}");
    }

    #[test]
    fn attachments_are_replaced_by_their_name() {
        let raw = b"Subject: x\r\nContent-Type: multipart/mixed; boundary=b\r\n\r\n--b\r\nContent-Type: text/plain\r\n\r\ntesto\r\n--b\r\nContent-Type: application/pdf; name=a.pdf\r\nContent-Disposition: attachment; filename=a.pdf\r\nContent-Transfer-Encoding: base64\r\n\r\nQUJD\r\n--b--\r\n";
        let out = super::without_attachments(raw).unwrap().unwrap();
        let message = super::parse_message(&out, "a", "inbox", 1, false, false, None).unwrap();
        assert!(message.attachments.is_empty(), "{:?}", message.attachments.len());
        let text = String::from_utf8(out).unwrap();
        assert!(text.contains("[Allegato rimosso: a.pdf]\r\n--b--") && text.contains("testo"), "{text}");
        assert!(!text.contains("QUJD"));
        assert!(super::without_attachments(b"Subject: x\r\n\r\nniente\r\n").unwrap().is_none());
    }

    #[test]
    fn priority_travels_with_the_message() {
        let mail = super::OutgoingMail {
            from_email: "a@x.it".into(),
            to: vec!["b@x.it".into()],
            priority: Some("high".into()),
            ..Default::default()
        };
        let raw = super::build_stored_copy(&mail, false).unwrap();
        let back = super::parse_message(&raw, "a", "sent", 1, false, false, None).unwrap();
        assert_eq!(back.priority.as_deref(), Some("high"));
    }

    #[test]
    fn an_attached_message_travels_unencoded() {
        let kind = || super::ContentType::parse("message/rfc822").unwrap();
        let text = |raw: &str| {
            let part = super::attachment_part("a.eml", raw.as_bytes().to_vec(), kind()).unwrap();
            String::from_utf8_lossy(&part.formatted()).into_owned()
        };
        let plain = text("Subject: ciao\r\n\r\nprova\r\n");
        assert!(plain.contains("Content-Transfer-Encoding: 7bit") && plain.contains("Subject: ciao\r\n"), "{plain}");
        let accented = text("Subject: ciao\r\n\r\nperch\u{e9}\r\n");
        assert!(accented.contains("Content-Transfer-Encoding: 8bit") && accented.contains("perch\u{e9}"), "{accented}");
        let long = text(&format!("Subject: ciao\r\n\r\n{}\r\n", "x".repeat(2000)));
        assert!(long.contains("application/octet-stream") && !long.contains("message/rfc822"), "{long}");
    }

    #[test]
    fn parts_added_after_the_signature_are_noticed() {
        let signed = |extra: &str| {
            format!("Content-Type: multipart/signed; boundary=b\r\n\r\n--b\r\nContent-Type: text/plain\r\n\r\nok\r\n--b\r\nContent-Type: application/pgp-signature\r\n\r\nx\r\n{extra}--b--\r\n")
        };
        assert!(!super::signed_extra_parts(signed("").as_bytes()));
        let extra = "--b\r\nContent-Type: application/pdf; name=a.pdf\r\n\r\nx\r\n";
        assert!(super::signed_extra_parts(signed(extra).as_bytes()));
    }

    #[test]
    fn a_password_only_goes_to_its_servers() {
        use super::Sealed;
        // Una password salvata da una versione precedente si lega al primo uso.
        let mut old = Sealed::parse("segreta".into());
        assert_eq!(old.secret, "segreta");
        assert_eq!(old.authorize(Some("IMAP.esempio.it."), None), Ok(true));
        assert_eq!(old.authorize(Some("imap.esempio.it"), Some("smtp.esempio.it")), Ok(true));
        let mut saved = Sealed::parse(old.encode().unwrap());
        assert_eq!(saved, old);
        assert_eq!(saved.authorize(Some("imap.esempio.it"), Some("smtp.esempio.it")), Ok(false));
        assert!(saved.authorize(Some("altrove.it"), None).is_err());
        assert!(saved.authorize(None, Some("altrove.it")).is_err());
    }

    #[test]
    fn a_hostile_image_type_stays_out_of_the_html() {
        let ct = r#"image/png"><meta/http-equiv="refresh"/content="0;url=https://x.it">"#;
        let raw = format!(
            "Content-Type: multipart/related; boundary=b\r\n\r\n--b\r\nContent-Type: text/html\r\n\r\n<img src=\"cid:a\">\r\n--b\r\nContent-Type: {ct}\r\nContent-ID: <a>\r\n\r\nxx\r\n--b--\r\n"
        );
        let html = super::parse_message(raw.as_bytes(), "a", "inbox", 1, false, false, None).unwrap().html.unwrap();
        assert!(!html.contains("<meta") && !html.contains("x.it"), "{html}");
    }

    /// Firma, cifra, riapre e verifica con un portachiavi temporaneo. Serve `gpg`.
    #[test]
    #[ignore]
    fn pgp_round_trip() {
        let home = std::env::temp_dir().join(format!("oma-gpg-{}", std::process::id()));
        std::fs::create_dir_all(&home).unwrap();
        std::fs::set_permissions(&home, std::os::unix::fs::PermissionsExt::from_mode(0o700)).unwrap();
        std::env::set_var("GNUPGHOME", &home);
        let made = std::process::Command::new("gpg")
            .args(["--batch", "--passphrase", "", "--quick-gen-key", "Mario <mario@esempio.com>", "default", "default", "never"])
            .output()
            .unwrap();
        assert!(made.status.success());

        let mut mail = super::OutgoingMail {
            from_name: "Mario".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["mario@esempio.com".into()],
            subject: "Segreto".into(),
            body: "Testo con àccènti e spazi finali   \nseconda riga".into(),
            pgp: Some(crate::pgp::Options { sign: true, encrypt: false }),
            ..Default::default()
        };
        let signed = super::build_message(&mail).unwrap().formatted();
        let parsed = super::parse_message(&signed, "a", "inbox", 1, false, false, None).unwrap();
        assert_eq!(parsed.pgp.as_deref(), Some("signed"));
        let boundary = super::signed_boundary(&signed).unwrap();
        let (content, detached) = crate::pgp::signed_parts(&signed, &boundary).unwrap();
        let ok = crate::pgp::verify(content, detached, "mario@esempio.com").unwrap();
        assert_eq!((ok.status, ok.matches_sender, ok.trusted), ("valid", true, true));
        let mut tampered = content.to_vec();
        tampered.extend_from_slice(b"x");
        assert_eq!(crate::pgp::verify(&tampered, detached, "altro@e.it").unwrap().status, "invalid");

        mail.pgp = Some(crate::pgp::Options { sign: true, encrypt: true });
        let secret = super::build_message(&mail).unwrap().formatted();
        assert!(!String::from_utf8_lossy(&secret).contains("seconda riga"));
        assert!(super::is_multipart_encrypted(&secret));
        let block = crate::pgp::encrypted_block(&secret).unwrap();
        let (plain, signature) = crate::pgp::decrypt(block, "mario@esempio.com").unwrap();
        assert_eq!(signature.unwrap().status, "valid");
        let inner = super::parse_message(&plain, "a", "inbox", 1, false, false, None).unwrap();
        assert!(inner.body.contains("seconda riga"), "{}", inner.body);

        mail.to = vec!["sconosciuto@esempio.com".into()];
        assert!(super::build_message(&mail).unwrap_err().contains("cifrare"));
        let _ = std::process::Command::new("gpgconf").args(["--kill", "all"]).output();
        let _ = std::fs::remove_dir_all(home);
    }

    #[test]
    fn finds_the_unsubscribe_address() {
        let raw = b"From: a@b.it\r\nList-Unsubscribe: <mailto:via@b.it?subject=no>,\r\n <https://b.it/via>\r\n\r\nx";
        let m = super::parse_message(raw, "a", "inbox", 1, false, false, None).unwrap();
        assert_eq!(m.unsubscribe.as_deref(), Some("https://b.it/via"));
        assert!(!m.one_click);
        let raw = b"From: a@b.it\r\nList-Unsubscribe: <https://b.it/via>\r\nList-Unsubscribe-Post: List-Unsubscribe=One-Click\r\n\r\nx";
        assert!(super::parse_message(raw, "a", "inbox", 1, false, false, None).unwrap().one_click);
        assert_eq!(super::unsubscribe_target("<http://insicuro.it>"), None);
    }

    use super::*;

    #[test]
    fn windows_1252_dichiarato_male() {
        for head in ["", "Content-Type: text/plain; charset=utf-8\r\n", "Content-Type: text/html; charset=us-ascii\r\n"] {
            let mut raw = format!("Subject: x\r\n{head}\r\nL'ordine ").into_bytes();
            raw.extend_from_slice(b"\xE8 stato preso");
            let m = super::parse_message(&raw, "a", "inbox", 1, false, false, None).unwrap();
            assert!(m.body.contains("\u{E8} stato"), "{head}: {}", m.body);
        }
        let qp = b"Content-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n=E8 ok";
        let m = super::parse_message(qp, "a", "inbox", 1, false, false, None).unwrap();
        assert_eq!(m.body, "\u{E8} ok");
    }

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
        for (name, mailbox) in [
            ("Elementos enviados", "sent"),
            ("Brouillons", "drafts"),
            ("INBOX.Papierkorb", "trash"),
            ("Courrier indésirable", "junk"),
            ("ENTWÜRFE", "drafts"),
            // Com'è sul filo, in UTF-7 modificato.
            ("INBOX/Entw&APw-rfe", "drafts"),
            ("Envoy&AOk-s", "sent"),
            ("Lixeira", "trash"),
        ] {
            assert_eq!(classify_mailbox(name, &[]), Some(mailbox), "{name}");
        }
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
            ..Default::default()
        };
        assert!(build_message(&mail).is_ok());
        let bad = OutgoingMail { to: vec!["non-un-indirizzo".into()], ..mail };
        assert!(build_message(&bad).is_err());
    }

    #[test]
    fn sends_html_and_attachments_and_reads_them_back() {
        let mail = OutgoingMail {
            from_name: "Mario".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["a@esempio.com".into()],
            subject: "Con allegato".into(),
            body: "testo".into(),
            html: Some("<p><b>testo</b></p><script>x()</script>".into()),
            attachments: vec![OutgoingAttachment {
                name: "nota è.txt".into(),
                content_type: "text/plain".into(),
                data: BASE64.encode("contenuto"),
            }],
            in_reply_to: Some("abc@esempio.it\r\nBcc: x@y.it".into()),
            references: vec!["zero@esempio.it".into(), "abc@esempio.it".into()],
            ..Default::default()
        };
        let raw = build_stored_copy(&mail, false).unwrap();
        let text = String::from_utf8_lossy(&raw);
        assert!(!text.contains("\r\nBcc: x@y.it"), "{text}");
        let m = parse_message(&raw, "a", "sent", 1, false, false, None).unwrap();
        assert!(m.html.as_deref().unwrap().contains("<b>testo</b>"));
        assert!(!m.html.unwrap().contains("script"));
        assert_eq!(m.references, vec!["zero@esempio.it", "abc@esempio.it"]);
        assert!(m.message_id.is_some());
        assert_eq!(m.attachments[0].name, "nota è.txt");
        assert_eq!(extract_attachments(&raw).unwrap()[0].2, b"contenuto");
    }

    #[test]
    fn images_in_the_text_travel_as_related_parts_and_come_back() {
        const PNG: &str = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==";
        let mail = OutgoingMail {
            from_name: "Mario".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["a@esempio.com".into()],
            subject: "Con immagine".into(),
            body: "testo".into(),
            html: Some(format!(r#"<p>Guarda</p><img src="data:image/png;base64,{PNG}"><img src="http://t.it/p.gif">"#)),
            attachments: vec![OutgoingAttachment {
                name: "nota.txt".into(),
                content_type: "text/plain".into(),
                data: BASE64.encode("contenuto"),
            }],
            ..Default::default()
        };
        let raw = build_stored_copy(&mail, false).unwrap();
        let text = String::from_utf8_lossy(&raw);
        assert!(text.contains("multipart/related"), "{text}");
        assert!(text.contains("Content-ID: <img1-"), "{text}");
        assert!(!text.contains("t.it/p.gif") && !text.contains("data:image"), "{text}");
        let m = parse_message(&raw, "a", "sent", 1, false, false, None).unwrap();
        let html = m.html.unwrap();
        assert!(html.contains("data:image/png;base64,"), "{html}");
        // Riaperta come bozza, l'immagine resta; il file allegato resta l'unico allegato.
        assert!(html::for_body(&html).contains("data:image/png;base64,"));
        assert_eq!(m.attachments.len(), 1, "{:?}", m.attachments);
        assert_eq!(m.attachments[0].name, "nota.txt");
    }

    /// Prova contro un server SMTP reale: `OMA_SMTP_TEST=host:porta`.
    #[tokio::test]
    #[ignore]
    async fn live_smtp_roundtrip() {
        let Ok(target) = std::env::var("OMA_SMTP_TEST") else { return };
        let (host, port) = target.split_once(':').unwrap();
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };
        test_smtp(&ep, "mario@esempio.com", "segreta", false).await.expect("login valido");
        assert!(test_smtp(&ep, "mario@esempio.com", "sbagliata", false).await.is_err());

        let mail = OutgoingMail {
            from_name: "Mario".into(),
            from_email: "mario@esempio.com".into(),
            to: vec!["maria@esempio.it".into()],
            cc: vec![],
            bcc: vec![],
            reply_to: None,
            subject: "Prova invio".into(),
            body: "Ciao dal test".into(),
            ..Default::default()
        };
        smtp_transport(&ep, "mario@esempio.com", "segreta", false)
            .unwrap()
            .send(build_message(&mail).unwrap())
            .await
            .expect("invio riuscito");
    }

    #[test]
    fn internal_keyring_entries_are_never_sent() {
        for id in ["db:key", "oauth:account-1"] {
            assert_eq!(password_for(id, Some("altrove.it"), None), Err("Account non valido.".to_string()));
        }
    }
}
