//! Dimensione massima dei messaggi che il server SMTP dichiara di accettare (estensione `SIZE`,
//! RFC 1870). La libreria di invio scarta quel valore, perciò lo si legge qui con una breve
//! conversazione `EHLO`, senza accedere all'account: non si invia nessuna password.

use std::collections::HashMap;
use std::sync::Mutex;
use std::time::Duration;

use serde::Serialize;
use tokio::io::{AsyncBufReadExt, AsyncRead, AsyncReadExt, AsyncWrite, AsyncWriteExt, BufReader};
use tokio::net::TcpStream;
use tokio::time::timeout;
use tokio_rustls::rustls::pki_types::ServerName;

use crate::mail::{host_key, tls_connector, Endpoint};

/// L'intera conversazione, collegamento compreso.
const PROBE_TIMEOUT: Duration = Duration::from_secs(15);
/// Se il server non dichiara un limite: prudente, perché i provider più restrittivi stanno sui 10-20 MB.
pub const DEFAULT_LIMIT: u64 = 10 * 1024 * 1024;
/// Le sole porte a cui si prova: la pagina indica il server, e a una porta qualunque (un database,
/// un servizio interno) non si manda nemmeno un saluto.
const PORTS: [u16; 4] = [25, 465, 587, 2525];
const MAX_LINES: usize = 64;
const MAX_LINE: u64 = 4096;

/// Il limite da usare per un account. `bytes` è la misura del messaggio già codificato (base64
/// compreso), come la dichiara il server.
#[derive(Serialize, Clone, Copy, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct SizeLimit {
    pub bytes: u64,
    /// Vero se il valore viene dal server, falso se è quello prudente.
    pub declared: bool,
}

/// `SIZE 0` e l'assenza di `SIZE` significano che il server non indica un limite.
fn resolve(declared: Option<u64>) -> SizeLimit {
    match declared.filter(|bytes| *bytes > 0) {
        Some(bytes) => SizeLimit { bytes, declared: true },
        None => SizeLimit { bytes: DEFAULT_LIMIT, declared: false },
    }
}

/// Il valore di `SIZE` tra le righe di una risposta a `EHLO`.
fn size_from(lines: &[String]) -> Option<u64> {
    lines.iter().find_map(|line| {
        let mut words = line.split_whitespace();
        if !words.next()?.eq_ignore_ascii_case("SIZE") {
            return None;
        }
        words.next()?.parse().ok()
    })
}

/// Una risposta SMTP, anche su più righe ("250-…" fino a "250 …"): codice e testo di ogni riga.
async fn reply<S: AsyncRead + Unpin>(reader: &mut BufReader<S>) -> Result<(u16, Vec<String>), ()> {
    let mut lines = Vec::new();
    loop {
        let mut line = String::new();
        let read = (&mut *reader).take(MAX_LINE).read_line(&mut line).await.map_err(drop)?;
        if read == 0 || !line.ends_with('\n') || lines.len() >= MAX_LINES {
            return Err(());
        }
        let code: u16 = line.get(..3).and_then(|c| c.parse().ok()).ok_or(())?;
        let more = line.as_bytes().get(3) == Some(&b'-');
        lines.push(line.get(4..).unwrap_or("").trim().to_string());
        if !more {
            return Ok((code, lines));
        }
    }
}

async fn send<S: AsyncRead + AsyncWrite + Unpin>(reader: &mut BufReader<S>, command: &str) -> Result<(), ()> {
    let stream = reader.get_mut();
    stream.write_all(format!("{command}\r\n").as_bytes()).await.map_err(drop)?;
    stream.flush().await.map_err(drop)
}

/// Il saluto del server, poi `EHLO`: le righe delle estensioni.
async fn greet<S: AsyncRead + AsyncWrite + Unpin>(reader: &mut BufReader<S>) -> Result<Vec<String>, ()> {
    if reply(reader).await?.0 != 220 {
        return Err(());
    }
    ehlo(reader).await
}

async fn ehlo<S: AsyncRead + AsyncWrite + Unpin>(reader: &mut BufReader<S>) -> Result<Vec<String>, ()> {
    send(reader, "EHLO localhost").await?;
    match reply(reader).await? {
        (250, lines) => Ok(lines),
        _ => Err(()),
    }
}

async fn session(ep: &Endpoint) -> Result<Option<u64>, ()> {
    let name = ServerName::try_from(ep.host.clone()).map_err(drop)?;
    let tcp = TcpStream::connect((ep.host.as_str(), ep.port)).await.map_err(drop)?;
    // Come nell'invio: sulla 465 il TLS parte subito, altrove serve STARTTLS.
    if ep.port == 465 {
        let mut reader = BufReader::new(tls_connector().connect(name, tcp).await.map_err(drop)?);
        let lines = greet(&mut reader).await?;
        let _ = send(&mut reader, "QUIT").await;
        return Ok(size_from(&lines));
    }
    let mut plain = BufReader::new(tcp);
    let lines = greet(&mut plain).await?;
    // Senza STARTTLS l'invio vero non parte: non ci si fida di un valore dichiarato in chiaro.
    if !lines.iter().any(|l| l.eq_ignore_ascii_case("STARTTLS")) {
        return Err(());
    }
    send(&mut plain, "STARTTLS").await?;
    if reply(&mut plain).await?.0 != 220 {
        return Err(());
    }
    let mut reader = BufReader::new(tls_connector().connect(name, plain.into_inner()).await.map_err(drop)?);
    // Dopo il TLS le estensioni si chiedono di nuovo: alcuni server le mostrano solo ora.
    let lines = ehlo(&mut reader).await?;
    let _ = send(&mut reader, "QUIT").await;
    Ok(size_from(&lines))
}

static CACHE: Mutex<Option<HashMap<String, SizeLimit>>> = Mutex::new(None);

fn cache_key(ep: &Endpoint) -> String {
    format!("{}:{}", host_key(&ep.host), ep.port)
}

fn cached(key: &str) -> Option<SizeLimit> {
    CACHE.lock().unwrap_or_else(|p| p.into_inner()).as_ref()?.get(key).copied()
}

/// Il limite del server di posta in uscita. Se non si riesce a chiederlo vale quello prudente, e
/// la volta dopo si riprova.
#[tauri::command]
pub async fn mail_size_limit(outgoing: Endpoint) -> SizeLimit {
    if !PORTS.contains(&outgoing.port) {
        return resolve(None);
    }
    let key = cache_key(&outgoing);
    if let Some(limit) = cached(&key) {
        return limit;
    }
    match timeout(PROBE_TIMEOUT, session(&outgoing)).await {
        Ok(Ok(declared)) => {
            let limit = resolve(declared);
            CACHE.lock().unwrap_or_else(|p| p.into_inner()).get_or_insert_with(HashMap::new).insert(key, limit);
            limit
        }
        _ => resolve(None),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use tokio::io::duplex;

    fn lines(text: &[&str]) -> Vec<String> {
        text.iter().map(|l| l.to_string()).collect()
    }

    #[test]
    fn size_is_read_from_the_extensions() {
        assert_eq!(size_from(&lines(&["mx.esempio.it", "8BITMIME", "SIZE 35882577", "STARTTLS"])), Some(35_882_577));
        assert_eq!(size_from(&lines(&["size 1000"])), Some(1000));
        assert_eq!(size_from(&lines(&["SIZE", "SIZE x", "8BITMIME"])), None);
        assert_eq!(size_from(&lines(&["SIZEABLE 5"])), None);
    }

    #[tokio::test]
    async fn odd_ports_are_never_contacted() {
        // La porta 9 (discard) rifiuterebbe o si bloccherebbe: la risposta deve essere immediata.
        let ep = Endpoint { host: "127.0.0.1".into(), port: 9 };
        assert_eq!(mail_size_limit(ep).await, SizeLimit { bytes: DEFAULT_LIMIT, declared: false });
    }

    #[test]
    fn missing_or_zero_size_means_the_careful_default() {
        assert_eq!(resolve(Some(35_882_577)), SizeLimit { bytes: 35_882_577, declared: true });
        for none in [None, Some(0)] {
            assert_eq!(resolve(none), SizeLimit { bytes: DEFAULT_LIMIT, declared: false });
        }
    }

    #[tokio::test]
    async fn conversation_with_a_server() {
        let (client, mut server) = duplex(4096);
        let task = tokio::spawn(async move {
            server.write_all(b"220-mx.esempio.it ESMTP\r\n220 pronto\r\n").await.unwrap();
            let mut ehlo = vec![0u8; 16];
            server.read_exact(&mut ehlo).await.unwrap();
            assert_eq!(ehlo, b"EHLO localhost\r\n");
            server.write_all(b"250-mx.esempio.it\r\n250-SIZE 20971520\r\n250 8BITMIME\r\n").await.unwrap();
        });
        let mut reader = BufReader::new(client);
        let found = greet(&mut reader).await.unwrap();
        task.await.unwrap();
        assert_eq!(size_from(&found), Some(20_971_520));
    }

    #[tokio::test]
    async fn bad_replies_are_refused() {
        for bad in [&b"554 non qui\r\n"[..], b"abc\r\n", b"220 senza fine riga", b"", b"250-a\r\n"] {
            let (client, mut server) = duplex(4096);
            server.write_all(bad).await.unwrap();
            drop(server);
            assert!(greet(&mut BufReader::new(client)).await.is_err(), "{:?}", String::from_utf8_lossy(bad));
        }
    }

    /// Prova su un server vero, senza credenziali: `OMA_SMTP_PROBE=smtp.esempio.it:587 cargo test live_probe -- --ignored --nocapture`.
    #[tokio::test]
    #[ignore]
    async fn live_probe() {
        let target = std::env::var("OMA_SMTP_PROBE").expect("indica host:porta in OMA_SMTP_PROBE");
        let (host, port) = target.rsplit_once(':').expect("host:porta");
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };
        println!("{target}: {:?}", timeout(PROBE_TIMEOUT, session(&ep)).await);
    }
}
