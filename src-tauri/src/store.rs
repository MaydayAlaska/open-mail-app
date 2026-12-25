//! Copia locale della posta in SQLite. Il server resta la fonte di verità: tutto ciò che sta
//! qui si può cancellare e riscaricare.

use std::collections::HashMap;
use std::path::Path;
use std::sync::{Mutex, MutexGuard};

use rusqlite::types::Value;
use rusqlite::{params, Connection, OptionalExtension};

use crate::crypt::Vault;
use crate::mail::RemoteMessage;
use crate::outbox::{Item, Job};
use crate::sync::Folder;

const CACHE_VERSION: i64 = 3;

/// Connessione, se sta su disco, chiave dei contenuti.
/// Il testo al posto di un messaggio troppo grande per essere scaricato.
pub fn too_big() -> String {
    tr!("sync.the_message_is_too_large_its")
}

fn localized(mut message: RemoteMessage) -> RemoteMessage {
    if message.too_big {
        message.body = too_big();
        message.preview = too_big();
    }
    message
}

pub struct Store(Mutex<Connection>, bool, Vault);

/// Testo noto, cifrato: dice che l'archivio è cifrato e se la chiave è quella giusta.
const CANARY: &[u8] = b"open-mail-app";

/// Le colonne che contengono posta e indirizzi.
const SEALED_COLUMNS: [(&str, &str); 4] = [("messages", "data"), ("raw", "data"), ("outbox", "data"), ("kv", "data")];

fn bytes(value: Value) -> Vec<u8> {
    match value {
        Value::Text(t) => t.into_bytes(),
        Value::Blob(b) => b,
        _ => Vec::new(),
    }
}

/// Dove si trova sul server un messaggio noto.
#[derive(Debug, Clone)]
pub struct Location {
    pub folder: String,
    pub uidvalidity: u32,
    pub uid: u32,
}

fn err(e: rusqlite::Error) -> String {
    tr!("store.local_archive", e = e)
}

impl Store {
    /// `key` riceve vero se l'archivio non è ancora cifrato, cioè se si può creare una chiave.
    pub fn open(path: &Path, key: impl FnOnce(bool) -> Vault) -> Result<Self, String> {
        if let Some(dir) = path.parent() {
            std::fs::create_dir_all(dir).map_err(|e| tr!("store.local_archive", e = e))?;
        }
        let conn = Connection::open(path).map_err(err)?;
        // La posta è leggibile solo dal proprietario.
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            std::fs::set_permissions(path, std::fs::Permissions::from_mode(0o600))
                .map_err(|e| tr!("store.local_archive", e = e))?;
        }
        let mut store = Self::init(conn, true)?;
        let canary = store.canary()?;
        store.2 = key(canary.is_none());
        match canary {
            Some(sealed) => {
                if store.2.open(sealed).ok().as_deref() != Some(CANARY) {
                    return Err(tr!("store.the_saved_mail_is_encrypted_and").into());
                }
            }
            None if store.2.has_key() => store.encrypt_existing()?,
            None => {}
        }
        Ok(store)
    }

    fn canary(&self) -> Result<Option<Vec<u8>>, String> {
        self.conn()
            .query_row("SELECT data FROM meta WHERE key = 'canary'", [], |r| r.get::<_, Value>(0))
            .optional()
            .map(|v| v.map(bytes))
            .map_err(err)
    }

    /// Cifra ciò che era in chiaro: tutto insieme o niente.
    fn encrypt_existing(&self) -> Result<(), String> {
        let mut conn = self.conn();
        let tx = conn.transaction().map_err(err)?;
        for (table, column) in SEALED_COLUMNS {
            let ids: Vec<i64> = tx
                .prepare(&format!("SELECT rowid FROM {table}"))
                .and_then(|mut q| q.query_map([], |r| r.get(0))?.collect())
                .map_err(err)?;
            for id in ids {
                let value: Value = tx
                    .query_row(&format!("SELECT {column} FROM {table} WHERE rowid = ?1"), [id], |r| r.get(0))
                    .map_err(err)?;
                let sealed = self.2.seal(&bytes(value))?;
                tx.execute(&format!("UPDATE {table} SET {column} = ?2 WHERE rowid = ?1"), params![id, sealed])
                    .map_err(err)?;
            }
        }
        tx.execute("INSERT INTO meta(key, data) VALUES('canary', ?1)", [self.2.seal(CANARY)?]).map_err(err)?;
        tx.commit().map_err(err)?;
        // Riscrive il file: le vecchie copie in chiaro non restano nelle pagine libere.
        conn.execute_batch("VACUUM").map_err(err)
    }

    /// Il valore da scrivere: cifrato, o testo se non c'è una chiave.
    fn sealed(&self, text: String) -> Result<Value, String> {
        Ok(if self.2.has_key() { Value::Blob(self.2.seal(text.as_bytes())?) } else { Value::Text(text) })
    }

    /// `None` se la riga non si riesce a leggere.
    fn unsealed(&self, value: Value) -> Option<String> {
        String::from_utf8(self.2.open(bytes(value)).ok()?).ok()
    }

    /// Rubrica, firme, regole e altri dati riservati della pagina, in JSON.
    pub fn private_data(&self) -> Result<Option<String>, String> {
        // Fino alla 0.0.7b la voce si chiamava "contacts" e conteneva la sola rubrica.
        let value = self
            .conn()
            .query_row("SELECT data FROM kv WHERE key IN ('private', 'contacts') ORDER BY key DESC LIMIT 1", [], |r| {
                r.get::<_, Value>(0)
            })
            .optional()
            .map_err(err)?;
        Ok(value.and_then(|v| self.unsealed(v)))
    }

    pub fn set_private_data(&self, json: String) -> Result<(), String> {
        let data = self.sealed(json)?;
        let conn = self.conn();
        conn.execute("INSERT OR REPLACE INTO kv(key, data) VALUES('private', ?1)", params![data]).map_err(err)?;
        // La voce vecchia non deve sopravvivere, nemmeno a un ripristino.
        conn.execute("DELETE FROM kv WHERE key = 'contacts'", []).map(drop).map_err(err)
    }

    pub fn in_memory() -> Result<Self, String> {
        Self::init(Connection::open_in_memory().map_err(err)?, false)
    }

    /// Falso se si lavora in memoria: in quel caso la posta POP va lasciata sul server.
    pub fn is_persistent(&self) -> bool {
        self.1
    }

    /// Falso se non c'è una chiave: ciò che si salva resta in chiaro.
    pub fn is_encrypted(&self) -> bool {
        self.2.has_key()
    }

    fn init(conn: Connection, persistent: bool) -> Result<Self, String> {
        // secure_delete: i messaggi rimossi vengono sovrascritti nel file.
        conn.execute_batch(
            "PRAGMA secure_delete = ON;
             CREATE TABLE IF NOT EXISTS folders(
               account TEXT NOT NULL, name TEXT NOT NULL, uidvalidity INTEGER, data TEXT NOT NULL,
               PRIMARY KEY(account, name));
             CREATE TABLE IF NOT EXISTS messages(
               account TEXT NOT NULL, folder TEXT NOT NULL, uid INTEGER NOT NULL,
               id TEXT NOT NULL UNIQUE, data TEXT NOT NULL,
               PRIMARY KEY(account, folder, uid));",
        )
        .map_err(err)?;
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS outbox(
               id TEXT PRIMARY KEY, account TEXT NOT NULL, send_at INTEGER NOT NULL,
               state TEXT NOT NULL, error TEXT, data TEXT NOT NULL);",
        )
        .map_err(err)?;
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS local_accounts(account TEXT PRIMARY KEY, synced INTEGER NOT NULL DEFAULT 0);
             CREATE TABLE IF NOT EXISTS raw(id TEXT PRIMARY KEY, data BLOB NOT NULL);
             CREATE TABLE IF NOT EXISTS pop_seen(
               account TEXT NOT NULL, uidl TEXT NOT NULL, fetched_at INTEGER NOT NULL, id TEXT NOT NULL,
               PRIMARY KEY(account, uidl));",
        )
        .map_err(err)?;
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, data BLOB NOT NULL);
             CREATE TABLE IF NOT EXISTS kv(key TEXT PRIMARY KEY, data BLOB NOT NULL);",
        )
        .map_err(err)?;
        // Fallisce, senza danni, se la colonna c'è già.
        let _ = conn.execute("ALTER TABLE folders ADD COLUMN next_uid INTEGER", []);
        // La forma dei messaggi salvati è cambiata: la copia si riscarica.
        let version: i64 = conn.query_row("PRAGMA user_version", [], |r| r.get(0)).map_err(err)?;
        if version < CACHE_VERSION {
            // Quelli degli account POP possono essere l'unica copia: non si toccano.
            conn.execute_batch(&format!(
                "DELETE FROM messages WHERE account NOT IN (SELECT account FROM local_accounts);
                 PRAGMA user_version = {CACHE_VERSION};"
            ))
                .map_err(err)?;
        }
        Ok(Store(Mutex::new(conn), persistent, Vault::plain()))
    }

    fn conn(&self) -> MutexGuard<'_, Connection> {
        self.0.lock().unwrap_or_else(|p| p.into_inner())
    }

    pub fn folders(&self, account: &str) -> Result<Vec<Folder>, String> {
        let conn = self.conn();
        let mut q = conn.prepare("SELECT data FROM folders WHERE account = ?1 ORDER BY rowid").map_err(err)?;
        let rows = q.query_map([account], |r| r.get::<_, String>(0)).map_err(err)?;
        let mut out = Vec::new();
        for row in rows {
            if let Ok(f) = serde_json::from_str(&row.map_err(err)?) {
                out.push(f);
            }
        }
        Ok(out)
    }

    /// Sostituisce l'elenco delle cartelle; restituisce gli id dei messaggi di quelle sparite.
    pub fn set_folders(&self, account: &str, folders: &[Folder]) -> Result<Vec<String>, String> {
        let mut removed = Vec::new();
        for old in self.folders(account)? {
            if !folders.iter().any(|f| f.name == old.name) {
                removed.extend(self.clear_folder(account, &old.name)?);
                self.conn()
                    .execute("DELETE FROM folders WHERE account = ?1 AND name = ?2", params![account, old.name])
                    .map_err(err)?;
            }
        }
        for f in folders {
            let data = serde_json::to_string(f).map_err(|e| e.to_string())?;
            self.conn()
                .execute(
                    "INSERT INTO folders(account, name, data) VALUES(?1, ?2, ?3)
                     ON CONFLICT(account, name) DO UPDATE SET data = ?3",
                    params![account, f.name, data],
                )
                .map_err(err)?;
        }
        Ok(removed)
    }

    pub fn uidvalidity(&self, account: &str, folder: &str) -> Result<Option<u32>, String> {
        self.conn()
            .query_row(
                "SELECT uidvalidity FROM folders WHERE account = ?1 AND name = ?2",
                params![account, folder],
                |r| r.get::<_, Option<u32>>(0),
            )
            .optional()
            .map(Option::flatten)
            .map_err(err)
    }

    pub fn set_uidvalidity(&self, account: &str, folder: &str, value: u32) -> Result<(), String> {
        self.conn()
            .execute(
                "UPDATE folders SET uidvalidity = ?3 WHERE account = ?1 AND name = ?2",
                params![account, folder, value],
            )
            .map(drop)
            .map_err(err)
    }

    fn select(&self, sql: &str, args: &[&dyn rusqlite::ToSql]) -> Result<Vec<RemoteMessage>, String> {
        let conn = self.conn();
        let mut q = conn.prepare(sql).map_err(err)?;
        let rows = q.query_map(args, |r| r.get::<_, Value>(0)).map_err(err)?;
        let mut out = Vec::new();
        for row in rows {
            let data = self.unsealed(row.map_err(err)?);
            if let Some(m) = data.and_then(|d| serde_json::from_str(&d).ok()) {
                out.push(localized(m));
            }
        }
        Ok(out)
    }

    pub fn messages(&self, account: &str) -> Result<Vec<RemoteMessage>, String> {
        self.select("SELECT data FROM messages WHERE account = ?1 ORDER BY folder, uid", &[&account])
    }

    pub fn in_folder(&self, account: &str, folder: &str) -> Result<HashMap<u32, RemoteMessage>, String> {
        Ok(self
            .select(
                "SELECT data FROM messages WHERE account = ?1 AND folder = ?2",
                &[&account, &folder],
            )?
            .into_iter()
            .map(|m| (m.uid, m))
            .collect())
    }

    /// `Ok(None)` vuol dire che non c'è; una riga che non si legge è un errore, non un'assenza.
    pub fn message(&self, account: &str, id: &str) -> Result<Option<RemoteMessage>, String> {
        let data: Option<Value> = self
            .conn()
            .query_row(
                "SELECT data FROM messages WHERE account = ?1 AND id = ?2",
                params![account, id],
                |r| r.get(0),
            )
            .optional()
            .map_err(err)?;
        data.map(|d| {
            self.unsealed(d)
                .and_then(|d| serde_json::from_str(&d).ok())
                .map(localized)
                .ok_or_else(|| tr!("store.unreadable_message_in_the_local_archive").to_string())
        })
        .transpose()
    }

    pub fn location(&self, account: &str, id: &str) -> Result<Option<Location>, String> {
        let Some(m) = self.message(account, id)? else { return Ok(None) };
        let Some(uidvalidity) = self.uidvalidity(account, &m.folder)? else { return Ok(None) };
        Ok(Some(Location { folder: m.folder, uidvalidity, uid: m.uid }))
    }

    pub fn upsert(&self, m: &RemoteMessage) -> Result<(), String> {
        let data = self.sealed(serde_json::to_string(m).map_err(|e| e.to_string())?)?;
        self.conn()
            .execute(
                "INSERT OR REPLACE INTO messages(account, folder, uid, id, data) VALUES(?1, ?2, ?3, ?4, ?5)",
                params![m.account_id, m.folder, m.uid, m.id, data],
            )
            .map(drop)
            .map_err(err)
    }

    pub fn remove(&self, account: &str, id: &str) -> Result<(), String> {
        self.conn()
            .execute("DELETE FROM messages WHERE account = ?1 AND id = ?2", params![account, id])
            .map(drop)
            .map_err(err)
    }

    pub fn clear_folder(&self, account: &str, folder: &str) -> Result<Vec<String>, String> {
        let ids: Vec<String> = self.in_folder(account, folder)?.into_values().map(|m| m.id).collect();
        self.conn()
            .execute("DELETE FROM messages WHERE account = ?1 AND folder = ?2", params![account, folder])
            .map_err(err)?;
        Ok(ids)
    }

    pub fn forget_account(&self, account: &str) -> Result<(), String> {
        let conn = self.conn();
        conn.execute("DELETE FROM raw WHERE id IN (SELECT id FROM messages WHERE account = ?1)", [account])
            .map_err(err)?;
        for table in ["pop_seen", "local_accounts"] {
            conn.execute(&format!("DELETE FROM {table} WHERE account = ?1"), [account]).map_err(err)?;
        }
        conn.execute("DELETE FROM messages WHERE account = ?1", [account]).map_err(err)?;
        conn.execute("DELETE FROM folders WHERE account = ?1", [account]).map_err(err)?;
        conn.execute("DELETE FROM outbox WHERE account = ?1", [account]).map_err(err)?;
        Ok(())
    }

    /// UID successivo visto all'ultima sincronizzazione completa: oltre, la posta è nuova.
    pub fn next_uid(&self, account: &str, folder: &str) -> Result<Option<u32>, String> {
        self.conn()
            .query_row(
                "SELECT next_uid FROM folders WHERE account = ?1 AND name = ?2",
                params![account, folder],
                |r| r.get::<_, Option<u32>>(0),
            )
            .optional()
            .map(Option::flatten)
            .map_err(err)
    }

    pub fn set_next_uid(&self, account: &str, folder: &str, value: u32) -> Result<(), String> {
        self.conn()
            .execute(
                "UPDATE folders SET next_uid = ?3 WHERE account = ?1 AND name = ?2",
                params![account, folder, value],
            )
            .map(drop)
            .map_err(err)
    }

    pub fn mark_local(&self, account: &str) -> Result<(), String> {
        self.conn()
            .execute("INSERT OR IGNORE INTO local_accounts(account) VALUES(?1)", [account])
            .map(drop)
            .map_err(err)
    }

    pub fn raw(&self, id: &str) -> Result<Option<Vec<u8>>, String> {
        let value = self
            .conn()
            .query_row("SELECT data FROM raw WHERE id = ?1", [id], |r| r.get::<_, Value>(0))
            .optional()
            .map_err(err)?;
        value.map(|v| self.2.open(bytes(v))).transpose()
    }

    pub fn set_raw(&self, id: &str, data: &[u8]) -> Result<(), String> {
        let data = self.2.seal(data)?;
        self.conn()
            .execute("INSERT OR REPLACE INTO raw(id, data) VALUES(?1, ?2)", params![id, data])
            .map(drop)
            .map_err(err)
    }

    pub fn remove_raw(&self, id: &str) -> Result<(), String> {
        self.conn().execute("DELETE FROM raw WHERE id = ?1", [id]).map(drop).map_err(err)
    }

    /// Messaggio scaricato via POP: tutto o niente.
    pub fn save_pop(&self, m: &RemoteMessage, raw: &[u8], uidl: &str) -> Result<(), String> {
        let data = self.sealed(serde_json::to_string(m).map_err(|e| e.to_string())?)?;
        let raw = self.2.seal(raw)?;
        let mut conn = self.conn();
        let tx = conn.transaction().map_err(err)?;
        tx.execute(
            "INSERT INTO messages(account, folder, uid, id, data) VALUES(?1, ?2, ?3, ?4, ?5)",
            params![m.account_id, m.folder, m.uid, m.id, data],
        )
        .map_err(err)?;
        tx.execute("INSERT OR REPLACE INTO raw(id, data) VALUES(?1, ?2)", params![m.id, raw]).map_err(err)?;
        tx.execute(
            "INSERT OR REPLACE INTO pop_seen(account, uidl, fetched_at, id) VALUES(?1, ?2, ?3, ?4)",
            params![m.account_id, uidl, crate::outbox::now_ms(), m.id],
        )
        .map_err(err)?;
        tx.commit().map_err(err)
    }

    /// UIDL già scaricati, con quando e quale messaggio locale.
    pub fn pop_seen(&self, account: &str) -> Result<HashMap<String, (i64, String)>, String> {
        let conn = self.conn();
        let mut q = conn.prepare("SELECT uidl, fetched_at, id FROM pop_seen WHERE account = ?1").map_err(err)?;
        let rows = q
            .query_map([account], |r| Ok((r.get(0)?, (r.get(1)?, r.get(2)?))))
            .map_err(err)?;
        rows.collect::<Result<_, _>>().map_err(err)
    }

    /// Dimentica gli UIDL che il server non ha più.
    pub fn keep_pop_seen(&self, account: &str, present: &[&str]) -> Result<(), String> {
        let gone: Vec<String> = self
            .pop_seen(account)?
            .into_keys()
            .filter(|u| !present.contains(&u.as_str()))
            .collect();
        for uidl in gone {
            self.conn()
                .execute("DELETE FROM pop_seen WHERE account = ?1 AND uidl = ?2", params![account, uidl])
                .map_err(err)?;
        }
        Ok(())
    }

    pub fn pop_synced(&self, account: &str) -> Result<bool, String> {
        self.conn()
            .query_row("SELECT synced FROM local_accounts WHERE account = ?1", [account], |r| r.get(0))
            .optional()
            .map(|v| v.unwrap_or(false))
            .map_err(err)
    }

    pub fn set_pop_synced(&self, account: &str) -> Result<(), String> {
        self.conn()
            .execute("UPDATE local_accounts SET synced = 1 WHERE account = ?1", [account])
            .map(drop)
            .map_err(err)
    }

    pub fn queue(&self, id: &str, send_at: i64, job: &Job) -> Result<(), String> {
        let data = self.sealed(serde_json::to_string(job).map_err(|e| e.to_string())?)?;
        self.conn()
            .execute(
                "INSERT INTO outbox(id, account, send_at, state, data) VALUES(?1, ?2, ?3, 'waiting', ?4)",
                params![id, job.account.account_id, send_at, data],
            )
            .map(drop)
            .map_err(err)
    }

    pub fn outbox(&self) -> Result<Vec<Item>, String> {
        let conn = self.conn();
        let mut q = conn
            .prepare("SELECT id, send_at, state, error, data FROM outbox ORDER BY send_at")
            .map_err(err)?;
        let rows = q
            .query_map([], |r| {
                Ok((r.get::<_, String>(0)?, r.get(1)?, r.get(2)?, r.get(3)?, r.get::<_, Value>(4)?))
            })
            .map_err(err)?;
        let mut out = Vec::new();
        for row in rows {
            let (id, send_at, state, error, data) = row.map_err(err)?;
            if let Some(job) = self.unsealed(data).and_then(|d| serde_json::from_str(&d).ok()) {
                out.push(Item { id, send_at, state, error, job });
            }
        }
        Ok(out)
    }

    /// Prende in carico i messaggi scaduti: da qui non si possono più annullare.
    pub fn claim_due(&self, now: i64) -> Result<Vec<Item>, String> {
        let due: Vec<Item> = self
            .outbox()?
            .into_iter()
            .filter(|i| i.state == "waiting" && i.send_at <= now)
            .collect();
        let mut claimed = Vec::new();
        for item in due {
            let changed = self
                .conn()
                .execute("UPDATE outbox SET state = 'sending' WHERE id = ?1 AND state = 'waiting'", [&item.id])
                .map_err(err)?;
            if changed == 1 {
                claimed.push(item);
            }
        }
        Ok(claimed)
    }

    pub fn finish(&self, id: &str, error: Option<&str>) -> Result<(), String> {
        let conn = self.conn();
        match error {
            None => conn.execute("DELETE FROM outbox WHERE id = ?1", [id]),
            Some(e) => conn.execute("UPDATE outbox SET state = 'failed', error = ?2 WHERE id = ?1", [id, e]),
        }
        .map(drop)
        .map_err(err)
    }

    /// Toglie un messaggio non ancora partito e lo restituisce.
    pub fn cancel(&self, id: &str) -> Result<Job, String> {
        let item = self.outbox()?.into_iter().find(|i| i.id == id);
        let removed = self
            .conn()
            .execute("DELETE FROM outbox WHERE id = ?1 AND state <> 'sending'", [id])
            .map_err(err)?;
        match item {
            Some(item) if removed == 1 => Ok(item.job),
            _ => Err(tr!("store.too_late_the_message_has_already").into()),
        }
    }

    pub fn retry(&self, id: &str, now: i64) -> Result<(), String> {
        self.conn()
            .execute(
                "UPDATE outbox SET state = 'waiting', error = NULL, send_at = ?2 WHERE id = ?1 AND state = 'failed'",
                params![id, now],
            )
            .map(drop)
            .map_err(err)
    }

    /// Un invio interrotto a metà non si ripete da sé: potrebbe essere già arrivato.
    pub fn recover_outbox(&self) -> Result<(), String> {
        self.conn()
            .execute(
                "UPDATE outbox SET state = 'failed', error = ?1 WHERE state = 'sending'",
                [tr!("store.the_app_closed_while_sending_check")],
            )
            .map(drop)
            .map_err(err)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::mail::{Endpoint, OutgoingMail};
    use crate::AccountRef;

    #[test]
    fn contents_are_encrypted_on_disk() {
        let dir = std::env::temp_dir().join(format!("oma-crypt-{}", std::process::id()));
        let path = dir.join("mail.db");
        let on_disk = |needle: &str| {
            std::fs::read(&path).unwrap().windows(needle.len()).any(|w| w == needle.as_bytes())
        };
        let mail = crate::mail::parse_message(b"Subject: segretissimo\r\n\r\ntesto\r\n", "a", "inbox", 1, false, false, None).unwrap();

        // Un archivio di una versione precedente, in chiaro.
        let store = Store::open(&path, |_| Vault::plain()).unwrap();
        store.upsert(&mail).unwrap();
        store.set_raw(&mail.id, b"corpo riservato").unwrap();
        store.set_private_data("[\"amico@nascosto.it\"]".into()).unwrap();
        drop(store);
        assert!(on_disk("segretissimo") && on_disk("corpo riservato"));

        let store = Store::open(&path, |create| {
            assert!(create);
            Vault::new(&[7; 32])
        })
        .unwrap();
        assert!(!on_disk("segretissimo") && !on_disk("corpo riservato") && !on_disk("amico@nascosto"));
        assert_eq!(store.message("a", &mail.id).unwrap().unwrap().subject, "segretissimo");
        store.queue("m1", 1, &job()).unwrap();
        drop(store);

        let store = Store::open(&path, |create| {
            assert!(!create, "una chiave non si rimpiazza");
            Vault::new(&[7; 32])
        })
        .unwrap();
        assert_eq!(store.messages("a").unwrap().len(), 1);
        assert_eq!(store.raw(&mail.id).unwrap().unwrap(), b"corpo riservato");
        assert_eq!(store.outbox().unwrap().len(), 1);
        assert!(store.private_data().unwrap().unwrap().contains("amico"));
        drop(store);

        assert!(Store::open(&path, |_| Vault::plain()).is_err());
        assert!(Store::open(&path, |_| Vault::new(&[8; 32])).is_err());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn an_unreadable_message_is_not_a_missing_one() {
        let store = Store::in_memory().unwrap();
        assert!(store.message("a", "x").unwrap().is_none());
        store
            .conn()
            .execute("INSERT INTO messages(account, folder, uid, id, data) VALUES('a','INBOX',1,'x','{')", [])
            .unwrap();
        assert!(store.message("a", "x").is_err());
    }

    fn job() -> Job {
        let ep = Endpoint { host: "x".into(), port: 1 };
        Job {
            account: AccountRef { account_id: "a".into(), incoming: ep.clone(), username: "u".into(), protocol: None, remove_after: None, auth: None },
            outgoing: ep,
            mail: OutgoingMail::default(),
            draft_id: None,
        }
    }

    #[test]
    fn outbox_sends_once_and_only_when_due() {
        let store = Store::in_memory().unwrap();
        store.queue("m1", 100, &job()).unwrap();
        store.queue("m2", 500, &job()).unwrap();
        assert!(store.claim_due(50).unwrap().is_empty());
        assert_eq!(store.claim_due(100).unwrap().len(), 1);
        assert!(store.claim_due(100).unwrap().is_empty());
        assert!(store.cancel("m1").is_err(), "in invio non si annulla");
        store.recover_outbox().unwrap();
        assert_eq!(store.outbox().unwrap()[0].state, "failed");
        store.retry("m1", 100).unwrap();
        assert_eq!(store.claim_due(100).unwrap().len(), 1);
        store.finish("m1", None).unwrap();
        assert!(store.cancel("m2").is_ok());
        assert!(store.outbox().unwrap().is_empty());
    }

    #[test]
    fn private_data_replaces_the_old_contacts_entry() {
        let store = Store::in_memory().unwrap();
        store.conn().execute("INSERT INTO kv(key, data) VALUES('contacts', '[1]')", []).unwrap();
        assert_eq!(store.private_data().unwrap().as_deref(), Some("[1]"));
        store.set_private_data("{}".into()).unwrap();
        assert_eq!(store.private_data().unwrap().as_deref(), Some("{}"));
        let rows: i64 = store.conn().query_row("SELECT count(*) FROM kv", [], |r| r.get(0)).unwrap();
        assert_eq!(rows, 1);
    }
}
