//! POP3 su TLS. Il server consegna soltanto i messaggi: cartelle, letto e contrassegni vivono
//! nell'archivio locale, che può quindi essere l'unica copia rimasta.

use std::collections::HashMap;

use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::net::TcpStream;
use tokio::time::{timeout, Duration};
use tokio_rustls::client::TlsStream;
use tokio_rustls::rustls::pki_types::ServerName;

use crate::local;
use crate::mail::{parse_message, tls_connector, Endpoint};
use crate::store::Store;
use crate::sync::{Creds, Delta};

const TIMEOUT: Duration = Duration::from_secs(60);
/// Oltre questa dimensione un messaggio resta sul server: va scaricato altrove.
pub(crate) const MAX_MESSAGE: usize = 50 * 1024 * 1024;

/// Quando togliere dal server un messaggio già scaricato.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Removal {
    Never,
    AfterDays(u64),
    WhenRemovedFromInbox,
}

impl Removal {
    pub fn parse(value: Option<&str>) -> Self {
        match value {
            Some("now") => Removal::AfterDays(0),
            Some("day") => Removal::AfterDays(1),
            Some("week") => Removal::AfterDays(7),
            Some("month") => Removal::AfterDays(30),
            Some("inbox") => Removal::WhenRemovedFromInbox,
            // Nel dubbio non si cancella nulla.
            _ => Removal::Never,
        }
    }
}

struct Session(BufReader<TlsStream<TcpStream>>);

impl Session {
    async fn connect(ep: &Endpoint, username: &str, password: &str) -> Result<Self, String> {
        if [username, password].iter().any(|v| v.contains(['\r', '\n'])) {
            return Err("Nome utente o password contengono caratteri non ammessi.".into());
        }
        let fail = |e: std::io::Error| format!("Impossibile collegarsi a {}:{} ({e})", ep.host, ep.port);
        let tcp = timeout(TIMEOUT, TcpStream::connect((ep.host.as_str(), ep.port)))
            .await
            .map_err(|_| format!("Tempo scaduto nel collegarsi a {}", ep.host))?
            .map_err(fail)?;
        let name = ServerName::try_from(ep.host.clone())
            .map_err(|_| format!("Nome server non valido: {}", ep.host))?;
        let tls = timeout(TIMEOUT, tls_connector().connect(name, tcp))
            .await
            .map_err(|_| format!("Tempo scaduto nel collegarsi a {}", ep.host))?
            .map_err(|e| format!("Connessione sicura a {} non riuscita: {e}", ep.host))?;
        let mut s = Session(BufReader::new(tls));
        s.status().await?;
        s.command(&format!("USER {username}")).await?;
        s.command(&format!("PASS {password}"))
            .await
            .map_err(|_| "Accesso POP rifiutato: controlla nome utente e password.".to_string())?;
        Ok(s)
    }

    async fn line(&mut self, limit: usize) -> Result<Vec<u8>, String> {
        let mut line = Vec::new();
        let n = timeout(TIMEOUT, (&mut self.0).take(limit as u64).read_until(b'\n', &mut line))
            .await
            .map_err(|_| "Il server POP non risponde.".to_string())?
            .map_err(|e| format!("Connessione POP interrotta: {e}"))?;
        if n == 0 || !line.ends_with(b"\n") {
            return Err("Il server POP ha chiuso la connessione o inviato una riga troppo lunga.".into());
        }
        Ok(line)
    }

    async fn status(&mut self) -> Result<(), String> {
        let line = self.line(4096).await?;
        if line.starts_with(b"+OK") {
            Ok(())
        } else {
            Err(format!("Il server POP ha risposto: {}", String::from_utf8_lossy(&line).trim()))
        }
    }

    async fn command(&mut self, command: &str) -> Result<(), String> {
        let data = format!("{command}\r\n");
        let stream = self.0.get_mut();
        timeout(TIMEOUT, async {
            stream.write_all(data.as_bytes()).await?;
            stream.flush().await
        })
        .await
        .map_err(|_| "Il server POP non risponde.".to_string())?
        .map_err(|e| format!("Connessione POP interrotta: {e}"))?;
        self.status().await
    }

    /// Una risposta su più righe, chiusa da un punto solitario.
    async fn multiline(&mut self, command: &str) -> Result<Vec<u8>, String> {
        self.command(command).await?;
        let mut out = Vec::new();
        loop {
            let line = self.line(MAX_MESSAGE).await?;
            if line == b".\r\n" || line == b".\n" {
                return Ok(out);
            }
            out.extend_from_slice(line.strip_prefix(b".").unwrap_or(&line));
            if out.len() > MAX_MESSAGE {
                return Err("Messaggio troppo grande.".into());
            }
        }
    }

    /// Righe "numero valore", come in UIDL e LIST.
    async fn table(&mut self, command: &str) -> Result<Vec<(u32, String)>, String> {
        let body = self.multiline(command).await?;
        Ok(String::from_utf8_lossy(&body)
            .lines()
            .filter_map(|l| {
                let (n, value) = l.trim().split_once(' ')?;
                Some((n.parse().ok()?, value.trim().to_string()))
            })
            .collect())
    }
}

pub async fn test(ep: &Endpoint, username: &str, password: &str) -> Result<(), String> {
    let mut s = Session::connect(ep, username, password).await?;
    let _ = s.command("QUIT").await;
    Ok(())
}

pub async fn sync(
    creds: &Creds<'_>,
    store: &Store,
    removal: Removal,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    let account = creds.account_id;
    local::prepare(store, account, sink)?;
    let mut session = Session::connect(creds.ep, creds.username, creds.password).await?;
    let uidls = session.table("UIDL").await?;
    let sizes: HashMap<u32, usize> = session
        .table("LIST")
        .await?
        .into_iter()
        .filter_map(|(n, v)| Some((n, v.parse().ok()?)))
        .collect();
    let seen = store.pop_seen(account)?;
    let first_time = !store.pop_synced(account)?;

    let mut too_big = 0;
    for (number, uidl) in uidls.iter().filter(|(_, u)| !seen.contains_key(u)) {
        if sizes.get(number).is_some_and(|s| *s > MAX_MESSAGE) {
            too_big += 1;
            continue;
        }
        let raw = session.multiline(&format!("RETR {number}")).await?;
        let (uid, id) = local::next_id(store, account, "INBOX")?;
        let Some(mut m) = parse_message(&raw, account, "inbox", uid, true, false, None) else { continue };
        m.id = id;
        m.folder = "INBOX".into();
        // Messaggio, sorgente e UIDL si salvano insieme, prima di poterlo togliere dal server.
        store.save_pop(&m, &raw, uidl)?;
        let mut delta = Delta::new(account);
        if !first_time {
            delta.arrived.push(m.id.clone());
        }
        delta.upserted.push(m);
        sink(delta);
    }
    store.set_pop_synced(account)?;

    // Senza un archivio su disco il server è l'unica copia: non si tocca.
    if removal != Removal::Never && store.is_persistent() {
        let seen = store.pop_seen(account)?;
        let now = crate::outbox::now_ms();
        for (number, uidl) in &uidls {
            let Some((fetched_at, id)) = seen.get(uidl) else { continue };
            let due = match removal {
                Removal::Never => false,
                Removal::AfterDays(d) => now - fetched_at >= d as i64 * 86_400_000,
                // Nel dubbio (riga illeggibile) il messaggio resta sul server.
                Removal::WhenRemovedFromInbox => store
                    .message(account, id)
                    .is_ok_and(|m| m.is_none_or(|m| m.mailbox != "inbox")),
            };
            if due {
                session.command(&format!("DELE {number}")).await?;
            }
        }
    }
    store.keep_pop_seen(account, &uidls.iter().map(|(_, u)| u.as_str()).collect::<Vec<_>>())?;
    session.command("QUIT").await?;
    if too_big > 0 {
        return Err(format!("{too_big} messaggi oltre i 50 MB sono rimasti sul server."));
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::sync::FolderOp;

    fn inbox(store: &Store) -> Vec<crate::mail::RemoteMessage> {
        let mut v: Vec<_> = store.messages("p").unwrap().into_iter().filter(|m| m.mailbox == "inbox").collect();
        v.sort_by(|a, b| a.subject.cmp(&b.subject));
        v
    }

    /// Da eseguire con `tests/imap.sh`.
    #[tokio::test]
    #[ignore]
    async fn live_pop() {
        let Ok(target) = std::env::var("OMA_POP_TEST") else { return };
        let (host, port) = target.split_once(':').unwrap();
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };
        let creds = Creds { account_id: "p", ep: &ep, username: "m", password: "segreta", oauth: false };
        assert!(test(&ep, "m", "sbagliata").await.unwrap_err().contains("rifiutato"));

        let dir = std::env::temp_dir().join(format!("oma-pop-{}", std::process::id()));
        let store = Store::open(&dir.join("mail.db"), |_| crate::crypt::Vault::new(&[1; 32])).unwrap();
        sync(&creds, &store, Removal::Never, &|d| assert!(d.arrived.is_empty())).await.unwrap();
        assert_eq!(inbox(&store).len(), 3);
        assert!(inbox(&store)[0].body.ends_with(".punto"), "{:?}", inbox(&store)[0].body);

        // Spostati e cancellati restano tali: non si riscaricano.
        let ids: Vec<String> = inbox(&store).iter().map(|m| m.id.clone()).collect();
        local::set_flags(&store, "p", &ids[..1], Some(true), Some(true)).unwrap();
        local::transfer(&store, "p", &ids[1..2], "archive", false).unwrap();
        local::delete(&store, "p", &ids[2..]).unwrap();
        sync(&creds, &store, Removal::Never, &|_| {}).await.unwrap();
        assert_eq!(inbox(&store).len(), 1);
        assert!(!inbox(&store)[0].unread && inbox(&store)[0].flagged);
        assert!(local::raw(&store, &ids[1]).is_ok());

        local::folder_op(&store, "p", FolderOp::Create { name: "Lavoro".into() }, &|_| {}).unwrap();
        local::transfer(&store, "p", &ids[1..2], "folder:p:Lavoro", false).unwrap();
        local::folder_op(&store, "p", FolderOp::Rename { folder: "Lavoro".into(), name: "Ufficio".into() }, &|_| {})
            .unwrap();
        assert_eq!(store.message("p", &ids[1]).unwrap().unwrap().mailbox, "folder:p:Ufficio");

        // "Quando lascia la posta in arrivo": restano sul server solo quelli ancora lì.
        sync(&creds, &store, Removal::WhenRemovedFromInbox, &|_| {}).await.unwrap();
        let fresh = Store::in_memory().unwrap();
        sync(&creds, &fresh, Removal::AfterDays(0), &|_| {}).await.unwrap();
        assert_eq!(inbox(&fresh).len(), 1);
        // L'archivio in memoria non cancella nulla dal server.
        let again = Store::in_memory().unwrap();
        sync(&creds, &again, Removal::Never, &|_| {}).await.unwrap();
        assert_eq!(inbox(&again).len(), 1);
        sync(&creds, &store, Removal::AfterDays(0), &|_| {}).await.unwrap();
        let empty = Store::in_memory().unwrap();
        sync(&creds, &empty, Removal::Never, &|_| {}).await.unwrap();
        assert!(inbox(&empty).is_empty());
        assert_eq!(store.messages("p").unwrap().len(), 2, "le copie locali restano");
        std::fs::remove_dir_all(dir).unwrap();
    }
}
