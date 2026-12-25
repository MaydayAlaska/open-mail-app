//! Sincronizzazione IMAP. Ogni modifica va prima al server e solo dopo nell'archivio locale.

use std::collections::{HashMap, HashSet};
use std::future::Future;

use async_imap::types::{Capabilities, Fetch, Flag, NameAttribute};
use futures::TryStreamExt;
use serde::{Deserialize, Serialize};
use tokio::time::{timeout, Duration};

use crate::mail::{classify_mailbox, imap_login, parse_message, Endpoint, ImapSession, RemoteMessage};
use crate::store::Store;
use crate::utf7;

/// Quanti messaggi nuovi scaricare prima di mostrarli.
const BATCH: usize = 50;
/// Oltre questa dimensione si scarica solo l'intestazione. Nei test è piccola, per provarlo.
const DOWNLOAD_LIMIT: usize = if cfg!(test) { 64 * 1024 } else { crate::pop3::MAX_MESSAGE };
/// Oltre questo tempo un singolo comando è considerato bloccato.
const COMMAND_TIMEOUT: Duration = Duration::from_secs(120);

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Folder {
    /// Nome come lo conosce il server.
    pub name: String,
    /// Percorso leggibile, con "/" tra i livelli.
    pub path: String,
    pub delimiter: Option<String>,
    /// inbox, sent, drafts, trash, junk, archive, all; assente per le cartelle dell'utente.
    pub kind: Option<String>,
    /// La casella dell'interfaccia in cui compaiono i suoi messaggi.
    pub mailbox: String,
    pub selectable: bool,
}

impl Folder {
    /// "Tutti i messaggi" di Gmail ripeterebbe ogni messaggio: non si scarica.
    fn synced(&self) -> bool {
        self.selectable && self.kind.as_deref() != Some("all")
    }
}

#[derive(Serialize, Debug, Clone, Default)]
#[serde(rename_all = "camelCase")]
pub struct Delta {
    pub account_id: String,
    pub upserted: Vec<RemoteMessage>,
    pub removed: Vec<String>,
    /// Tra gli `upserted`, la posta appena arrivata (non quella del primo scaricamento).
    pub arrived: Vec<String>,
    pub folders: Option<Vec<Folder>>,
}

impl Delta {
    pub fn new(account_id: &str) -> Self {
        Delta { account_id: account_id.to_string(), ..Default::default() }
    }

    fn is_empty(&self) -> bool {
        self.upserted.is_empty() && self.removed.is_empty() && self.folders.is_none()
    }
}

pub struct Creds<'a> {
    pub account_id: &'a str,
    pub ep: &'a Endpoint,
    pub username: &'a str,
    pub password: &'a str,
    /// La "password" è un token OAuth2.
    pub oauth: bool,
}

impl Creds<'_> {
    async fn login(&self) -> Result<ImapSession, String> {
        limit(&tr!("sync.sign_in"), async { imap_login(self.ep, self.username, self.password, self.oauth).await }).await
    }
}

async fn limit<T>(what: &str, fut: impl Future<Output = Result<T, String>>) -> Result<T, String> {
    timeout(COMMAND_TIMEOUT, fut)
        .await
        .map_err(|_| tr!("sync.the_server_is_not_responding", what = what))?
}

fn failed(what: &str) -> impl Fn(async_imap::error::Error) -> String + '_ {
    move |e| tr!("sync.failed", what = what, e = e)
}

fn quoted(name: &str) -> String {
    name.replace('\\', "\\\\").replace('"', "\\\"")
}

/// La libreria lascia le sequenze di escape nei nomi tra virgolette.
fn unquoted(name: &str) -> String {
    let mut out = String::new();
    let mut chars = name.chars();
    while let Some(c) = chars.next() {
        out.push(if c == '\\' { chars.next().unwrap_or(c) } else { c });
    }
    out
}

fn uid_set(uids: &[u32]) -> String {
    uids.iter().map(u32::to_string).collect::<Vec<_>>().join(",")
}

// ───────────────────────── Cartelle ─────────────────────────

async fn list_folders(session: &mut ImapSession, account_id: &str) -> Result<Vec<Folder>, String> {
    let names: Vec<_> = limit(&tr!("sync.folder_list"), async {
        session
            .list(Some(""), Some("*"))
            .await
            .map_err(failed(&tr!("sync.folder_list")))?
            .try_collect()
            .await
            .map_err(failed(&tr!("sync.folder_list")))
    })
    .await?;

    // Le viste virtuali "Contrassegnati" e "Importanti" ripetono messaggi di altre cartelle.
    let names: Vec<_> = names
        .into_iter()
        .filter(|n| {
            !n.attributes().iter().any(|a| match a {
                NameAttribute::Flagged => true,
                NameAttribute::Extension(x) => x.eq_ignore_ascii_case("\\Important"),
                _ => false,
            })
        })
        .collect();

    // Prima chi dichiara il proprio ruolo (SPECIAL-USE), poi si indovina dal nome.
    let mut kinds: Vec<Option<&'static str>> = vec![None; names.len()];
    let mut taken = HashSet::new();
    for by_name in [false, true] {
        for (i, n) in names.iter().enumerate() {
            let found = if by_name {
                classify_mailbox(n.name(), &[])
            } else {
                classify_mailbox("", n.attributes())
            };
            if let Some(k) = found {
                if kinds[i].is_none() && taken.insert(k) {
                    kinds[i] = Some(k);
                }
            }
        }
    }

    Ok(names
        .iter()
        .zip(kinds)
        .map(|(n, kind)| {
            let name = unquoted(n.name());
            let delimiter = n.delimiter().map(str::to_string);
            let path = match delimiter.as_deref() {
                Some(d) if !d.is_empty() => name.split(d).map(utf7::decode).collect::<Vec<_>>().join("/"),
                _ => utf7::decode(&name),
            };
            let mailbox = kind
                .map(str::to_string)
                .unwrap_or_else(|| format!("folder:{account_id}:{name}"));
            Folder {
                name,
                path,
                delimiter,
                kind: kind.map(str::to_string),
                mailbox,
                selectable: !n.attributes().iter().any(|a| matches!(a, NameAttribute::NoSelect)),
            }
        })
        .collect())
}

async fn refresh_folders(
    session: &mut ImapSession,
    store: &Store,
    account_id: &str,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<Vec<Folder>, String> {
    let folders = list_folders(session, account_id).await?;
    let removed = store.set_folders(account_id, &folders)?;
    sink(Delta { removed, folders: Some(folders.clone()), ..Delta::new(account_id) });
    Ok(folders)
}

// ───────────────────────── Scaricamento ─────────────────────────

async fn fetch_uids(session: &mut ImapSession, set: &str, query: &str) -> Result<Vec<Fetch>, String> {
    limit(&tr!("sync.reading"), async {
        session
            .uid_fetch(set, query)
            .await
            .map_err(failed(&tr!("sync.reading")))?
            .try_collect()
            .await
            .map_err(failed(&tr!("sync.reading")))
    })
    .await
}

fn flags_of(f: &Fetch) -> (bool, bool, bool) {
    let (mut unread, mut flagged, mut deleted) = (true, false, false);
    for flag in f.flags() {
        match flag {
            Flag::Seen => unread = false,
            Flag::Flagged => flagged = true,
            Flag::Deleted => deleted = true,
            _ => {}
        }
    }
    (unread, flagged, deleted)
}

/// Categorie di Gmail (`X-GM-EXT-1`) per i messaggi della cartella attualmente aperta.
const GMAIL_CATEGORIES: [(&str, &str); 4] = [
    ("updates", "updates"),
    ("social", "social"),
    ("promotions", "promotions"),
    ("primary", "primary"),
];

async fn has_gmail_ext(session: &mut ImapSession) -> bool {
    capabilities(session).await.is_ok_and(|c| c.has_str("X-GM-EXT-1"))
}

async fn gmail_categories(session: &mut ImapSession) -> HashMap<u32, String> {
    let mut map = HashMap::new();
    for (query, label) in GMAIL_CATEGORIES {
        let cmd = format!("X-GM-RAW \"category:{query}\"");
        if let Ok(uids) = limit(&tr!("sync.gmail_categories"), async {
            session.uid_search(&cmd).await.map_err(failed(&tr!("sync.gmail_categories")))
        })
        .await
        {
            for uid in uids {
                map.insert(uid, label.to_string());
            }
        }
    }
    map
}

async fn sync_folder(
    session: &mut ImapSession,
    store: &Store,
    account_id: &str,
    folder: &Folder,
    has_gmail: bool,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    let what = tr!("sync.opening", p0 = folder.path);
    let selected = limit(&what, async { session.examine(&folder.name).await.map_err(failed(&what)) }).await?;
    let validity = selected.uid_validity.unwrap_or(0);
    let fetch_gmail_cats = has_gmail && folder.kind.as_deref() == Some("inbox");

    let mut delta = Delta::new(account_id);
    if store.uidvalidity(account_id, &folder.name)? != Some(validity) {
        // Gli UID noti non valgono più: si riparte da zero.
        delta.removed = store.clear_folder(account_id, &folder.name)?;
        store.set_uidvalidity(account_id, &folder.name, validity)?;
    }

    let previous_next = store.next_uid(account_id, &folder.name)?;
    let next = selected.uid_next.unwrap_or(0);
    let mut known = store.in_folder(account_id, &folder.name)?;
    let mut new = Vec::new();
    let categories = if fetch_gmail_cats && selected.exists > 0 {
        gmail_categories(session).await
    } else {
        HashMap::new()
    };
    if selected.exists > 0 {
        for f in fetch_uids(session, "1:*", "(UID FLAGS)").await? {
            let Some(uid) = f.uid else { continue };
            let (unread, flagged, deleted) = flags_of(&f);
            if deleted {
                continue;
            }
            match known.remove(&uid) {
                Some(mut m) => {
                    let cat = if fetch_gmail_cats {
                        categories.get(&uid).cloned()
                    } else {
                        m.category.clone()
                    };
                    if m.unread != unread || m.flagged != flagged || m.mailbox != folder.mailbox || m.category != cat {
                        m.unread = unread;
                        m.flagged = flagged;
                        m.mailbox = folder.mailbox.clone();
                        m.category = cat;
                        store.upsert(&m)?;
                        delta.upserted.push(m);
                    }
                }
                None => new.push(uid),
            }
        }
    }
    // Quel che resta non c'è più sul server.
    for m in known.into_values() {
        store.remove(account_id, &m.id)?;
        delta.removed.push(m.id);
    }
    if !delta.is_empty() {
        sink(delta);
    }

    new.sort_unstable_by(|a, b| b.cmp(a));
    // Se il server non dice UIDNEXT, lo si ricava dagli UID visti.
    let fetch_next = new.first().map_or(previous_next.unwrap_or(1), |u| u + 1);
    for chunk in new.chunks(BATCH) {
        // Prima le dimensioni: un messaggio enorme non deve riempire memoria e archivio.
        let big: HashSet<u32> = fetch_uids(session, &uid_set(chunk), "(UID RFC822.SIZE)")
            .await?
            .into_iter()
            .filter(|f| f.size.is_some_and(|s| s as usize > DOWNLOAD_LIMIT))
            .filter_map(|f| f.uid)
            .collect();
        let (large, small): (Vec<u32>, Vec<u32>) = chunk.iter().copied().partition(|u| big.contains(u));
        let mut fetched = Vec::new();
        if !small.is_empty() {
            fetched = fetch_uids(session, &uid_set(&small), "(UID FLAGS INTERNALDATE BODY.PEEK[])").await?;
        }
        if !large.is_empty() {
            fetched.extend(
                fetch_uids(session, &uid_set(&large), "(UID FLAGS INTERNALDATE BODY.PEEK[HEADER])").await?,
            );
        }
        let mut delta = Delta::new(account_id);
        for f in fetched {
            let Some(uid) = f.uid else { continue };
            let Some(raw) = f.body().or_else(|| f.header()) else { continue };
            let (unread, flagged, _) = flags_of(&f);
            let fallback = f.internal_date().map(|d| d.to_rfc3339());
            if let Some(mut m) =
                parse_message(raw, account_id, &folder.mailbox, uid, unread, flagged, fallback)
            {
                if big.contains(&uid) {
                    m.too_big = true;
                    m.body = crate::store::too_big();
                    m.preview = crate::store::too_big();
                    m.html = None;
                    m.attachments = vec![];
                    // Di questi si è scaricata solo l'intestazione.
                    m.size = 0;
                    m.invite = None;
                    m.pgp = None;
                }
                m.id = format!("{account_id}:{validity}:{uid}:{}", folder.name);
                m.folder = folder.name.clone();
                if fetch_gmail_cats {
                    m.category = categories.get(&uid).cloned();
                }
                store.upsert(&m)?;
                if folder.mailbox == "inbox" && previous_next.is_some_and(|n| uid >= n) {
                    delta.arrived.push(m.id.clone());
                }
                delta.upserted.push(m);
            }
        }
        if !delta.is_empty() {
            sink(delta);
        }
    }
    let highest = fetch_next.max(next);
    if highest > 0 {
        store.set_next_uid(account_id, &folder.name, highest)?;
    }
    Ok(())
}

async fn sync_all(
    session: &mut ImapSession,
    store: &Store,
    account_id: &str,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    let mut folders = refresh_folders(session, store, account_id, sink).await?;
    folders.sort_by_key(|f| f.kind.as_deref() != Some("inbox"));
    let has_gmail = has_gmail_ext(session).await;
    // Una cartella che non si apre non deve fermare le altre.
    let mut first_error = None;
    for f in folders.iter().filter(|f| f.synced()) {
        if let Err(e) = sync_folder(session, store, account_id, f, has_gmail, sink).await {
            first_error.get_or_insert(e);
        }
    }
    first_error.map_or(Ok(()), Err)
}

pub async fn sync_account(
    creds: &Creds<'_>,
    store: &Store,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    let mut session = creds.login().await?;
    let result = sync_all(&mut session, store, creds.account_id, sink).await;
    let _ = session.logout().await;
    result
}

// ───────────────────────── Modifiche ─────────────────────────

/// UID dei messaggi indicati, raggruppati per cartella.
fn group(store: &Store, account_id: &str, ids: &[String]) -> Result<HashMap<String, Vec<(u32, u32, String)>>, String> {
    let mut out: HashMap<String, Vec<(u32, u32, String)>> = HashMap::new();
    for id in ids {
        let loc = store
            .location(account_id, id)?
            .ok_or(tr!("sync.the_message_is_no_longer_where"))?;
        out.entry(loc.folder).or_default().push((loc.uidvalidity, loc.uid, id.clone()));
    }
    Ok(out)
}

/// Apre in scrittura una cartella, controllando che gli UID salvati valgano ancora.
async fn select_for_write(session: &mut ImapSession, folder: &str, items: &[(u32, u32, String)]) -> Result<(), String> {
    let selected = limit(&tr!("sync.opening_folder"), async {
        session.select(folder).await.map_err(failed(&tr!("sync.opening_folder")))
    })
    .await?;
    let validity = selected.uid_validity.unwrap_or(0);
    if items.iter().any(|(v, ..)| *v != validity) {
        return Err(tr!("sync.the_mailbox_changed_on_the_server").into());
    }
    Ok(())
}

async fn store_flags(session: &mut ImapSession, set: &str, query: &str) -> Result<(), String> {
    limit(&tr!("sync.change"), async {
        session
            .uid_store(set, query)
            .await
            .map_err(failed(&tr!("sync.change")))?
            .try_collect::<Vec<_>>()
            .await
            .map(drop)
            .map_err(failed(&tr!("sync.change")))
    })
    .await
}

pub async fn set_flags(
    creds: &Creds<'_>,
    store: &Store,
    ids: &[String],
    seen: Option<bool>,
    flagged: Option<bool>,
) -> Result<Delta, String> {
    let groups = group(store, creds.account_id, ids)?;
    let mut session = creds.login().await?;
    let mut delta = Delta::new(creds.account_id);
    for (folder, items) in groups {
        select_for_write(&mut session, &folder, &items).await?;
        for chunk in items.chunks(500) {
            let set = uid_set(&chunk.iter().map(|i| i.1).collect::<Vec<_>>());
            for (value, name) in [(seen, "\\Seen"), (flagged, "\\Flagged")] {
                if let Some(on) = value {
                    let sign = if on { '+' } else { '-' };
                    store_flags(&mut session, &set, &format!("{sign}FLAGS.SILENT ({name})")).await?;
                }
            }
            for (.., id) in chunk {
                if let Some(mut m) = store.message(creds.account_id, id)? {
                    m.unread = seen.map_or(m.unread, |s| !s);
                    m.flagged = flagged.unwrap_or(m.flagged);
                    store.upsert(&m)?;
                    delta.upserted.push(m);
                }
            }
        }
    }
    let _ = session.logout().await;
    Ok(delta)
}

/// Toglie definitivamente dalla cartella aperta i messaggi indicati.
async fn expunge(session: &mut ImapSession, caps: &Capabilities, set: &str) -> Result<(), String> {
    store_flags(session, set, "+FLAGS.SILENT (\\Deleted)").await?;
    limit(&tr!("sync.delete"), async {
        // Senza UIDPLUS si usa EXPUNGE, che toglie anche ciò che altri hanno già segnato eliminato.
        if caps.has_str("UIDPLUS") {
            session
                .uid_expunge(set)
                .await
                .map_err(failed(&tr!("sync.delete")))?
                .try_collect::<Vec<_>>()
                .await
                .map(drop)
                .map_err(failed(&tr!("sync.delete")))
        } else {
            session
                .expunge()
                .await
                .map_err(failed(&tr!("sync.delete")))?
                .try_collect::<Vec<_>>()
                .await
                .map(drop)
                .map_err(failed(&tr!("sync.delete")))
        }
    })
    .await
}

async fn capabilities(session: &mut ImapSession) -> Result<Capabilities, String> {
    limit(&tr!("sync.server_capabilities"), async {
        session.capabilities().await.map_err(failed(&tr!("sync.reading_capabilities")))
    })
    .await
}

/// La cartella che corrisponde a una casella dell'interfaccia, creandola se serve.
async fn destination(session: &mut ImapSession, account_id: &str, mailbox: &str) -> Result<Folder, String> {
    let folders = list_folders(session, account_id).await?;
    let by_kind = |k: &str| folders.iter().find(|f| f.kind.as_deref() == Some(k));
    if let Some(f) = folders.iter().find(|f| f.mailbox == mailbox) {
        return Ok(f.clone());
    }
    // In Gmail archiviare significa lasciare il messaggio solo in "Tutti i messaggi".
    if mailbox == "archive" {
        if let Some(f) = by_kind("all") {
            return Ok(f.clone());
        }
    }
    let default = match mailbox {
        "sent" => "Sent",
        "drafts" => "Drafts",
        "trash" => "Trash",
        "junk" => "Junk",
        "archive" => "Archive",
        _ => return Err(tr!("sync.the_destination_folder_no_longer_exists").into()),
    };
    // Alcuni server vogliono tutte le cartelle sotto INBOX.
    let others: Vec<_> = folders.iter().filter(|f| f.kind.as_deref() != Some("inbox")).collect();
    let prefix = others
        .first()
        .and_then(|f| f.delimiter.clone())
        .map(|d| format!("INBOX{d}"))
        .filter(|p| others.iter().all(|f| f.name.starts_with(p.as_str())))
        .unwrap_or_default();
    let name = format!("{prefix}{default}");
    limit(&tr!("sync.creating_folder"), async {
        session.create(&name).await.map_err(failed(&tr!("sync.creating_folder")))
    })
    .await?;
    let _ = session.subscribe(&name).await;
    Ok(Folder {
        name,
        path: default.into(),
        delimiter: None,
        kind: Some(mailbox.into()),
        mailbox: mailbox.into(),
        selectable: true,
    })
}

/// Aggiorna la cartella di destinazione dopo avervi aggiunto qualcosa.
async fn refresh_destination(
    session: &mut ImapSession,
    store: &Store,
    account_id: &str,
    dest: &Folder,
) -> Result<Delta, String> {
    let collected = std::sync::Mutex::new(Delta::new(account_id));
    let sink = |d: Delta| {
        let mut all = collected.lock().unwrap_or_else(|p| p.into_inner());
        all.upserted.extend(d.upserted);
        all.removed.extend(d.removed);
        all.arrived.extend(d.arrived);
        all.folders = d.folders.or(all.folders.take());
    };
    if !store.folders(account_id)?.iter().any(|f| f.name == dest.name) {
        refresh_folders(session, store, account_id, &sink).await?;
    }
    if dest.synced() {
        let has_gmail = dest.kind.as_deref() == Some("inbox") && has_gmail_ext(session).await;
        sync_folder(session, store, account_id, dest, has_gmail, &sink).await?;
    }
    Ok(collected.into_inner().unwrap_or_else(|p| p.into_inner()))
}

/// Sposta (o copia) i messaggi nella casella indicata.
pub async fn transfer(
    creds: &Creds<'_>,
    store: &Store,
    ids: &[String],
    mailbox: &str,
    copy: bool,
) -> Result<Delta, String> {
    let groups = group(store, creds.account_id, ids)?;
    let mut session = creds.login().await?;
    let caps = capabilities(&mut session).await?;
    let dest = destination(&mut session, creds.account_id, mailbox).await?;
    let mut removed = Vec::new();
    for (folder, items) in groups {
        if folder == dest.name {
            continue;
        }
        select_for_write(&mut session, &folder, &items).await?;
        for chunk in items.chunks(500) {
            let set = uid_set(&chunk.iter().map(|i| i.1).collect::<Vec<_>>());
            if !copy && caps.has_str("MOVE") {
                limit(&tr!("sync.move"), async {
                    session.uid_mv(&set, &dest.name).await.map_err(failed(&tr!("sync.move")))
                })
                .await?;
            } else {
                limit(&tr!("sync.copy"), async {
                    session
                        .uid_copy(&set, format!("\"{}\"", quoted(&dest.name)))
                        .await
                        .map_err(failed(&tr!("sync.copy")))
                })
                .await?;
                if !copy {
                    expunge(&mut session, &caps, &set).await?;
                }
            }
            if !copy {
                for (.., id) in chunk {
                    store.remove(creds.account_id, id)?;
                    removed.push(id.clone());
                }
            }
        }
    }
    let mut delta = refresh_destination(&mut session, store, creds.account_id, &dest).await?;
    delta.removed.extend(removed);
    let _ = session.logout().await;
    Ok(delta)
}

/// Eliminazione definitiva.
pub async fn delete(creds: &Creds<'_>, store: &Store, ids: &[String]) -> Result<Delta, String> {
    let groups = group(store, creds.account_id, ids)?;
    let mut session = creds.login().await?;
    let caps = capabilities(&mut session).await?;
    let mut delta = Delta::new(creds.account_id);
    for (folder, items) in groups {
        select_for_write(&mut session, &folder, &items).await?;
        for chunk in items.chunks(500) {
            let set = uid_set(&chunk.iter().map(|i| i.1).collect::<Vec<_>>());
            expunge(&mut session, &caps, &set).await?;
            for (.., id) in chunk {
                store.remove(creds.account_id, id)?;
                delta.removed.push(id.clone());
            }
        }
    }
    let _ = session.logout().await;
    Ok(delta)
}

/// Deposita un messaggio in Inviati o Bozze. `replace` è la bozza che il nuovo testo sostituisce:
/// viene tolta solo dopo che il server ha accettato la nuova.
pub async fn append(
    creds: &Creds<'_>,
    store: &Store,
    mailbox: &str,
    raw: Option<&[u8]>,
    replace: Option<&str>,
) -> Result<Delta, String> {
    let old = match replace {
        Some(id) => store.location(creds.account_id, id)?.map(|l| (l, id.to_string())),
        None => None,
    };
    let mut session = creds.login().await?;
    let mut delta = Delta::new(creds.account_id);
    if let Some(raw) = raw {
        let dest = destination(&mut session, creds.account_id, mailbox).await?;
        let flags = if mailbox == "drafts" { "(\\Seen \\Draft)" } else { "(\\Seen)" };
        limit(&tr!("sync.saving_on_the_server"), async {
            session
                .append(quoted(&dest.name), Some(flags), None, raw)
                .await
                .map_err(failed(&tr!("sync.saving_on_the_server")))
        })
        .await?;
        delta = refresh_destination(&mut session, store, creds.account_id, &dest).await?;
    }
    if let Some((loc, id)) = old {
        let caps = capabilities(&mut session).await?;
        let items = [(loc.uidvalidity, loc.uid, id.clone())];
        select_for_write(&mut session, &loc.folder, &items).await?;
        expunge(&mut session, &caps, &loc.uid.to_string()).await?;
        store.remove(creds.account_id, &id)?;
        delta.removed.push(id);
    }
    let _ = session.logout().await;
    Ok(delta)
}

/// Mette `raw` al posto di un messaggio: prima si aggiunge la copia nuova, poi si toglie la vecchia.
pub async fn replace(creds: &Creds<'_>, store: &Store, id: &str, raw: &[u8]) -> Result<Delta, String> {
    let message = store.message(creds.account_id, id)?.ok_or(tr!("sync.message_not_found"))?;
    let loc = store.location(creds.account_id, id)?.ok_or(tr!("sync.message_not_found"))?;
    let mut session = creds.login().await?;
    let dest = list_folders(&mut session, creds.account_id)
        .await?
        .into_iter()
        .find(|f| f.name == loc.folder)
        .ok_or(tr!("sync.the_mailbox_is_no_longer_on"))?;
    let mut flags = Vec::new();
    if !message.unread {
        flags.push("\\Seen");
    }
    if message.flagged {
        flags.push("\\Flagged");
    }
    let flags = format!("({})", flags.join(" "));
    let date = chrono::DateTime::parse_from_rfc3339(&message.date)
        .ok()
        .map(|d| d.format("\"%d-%b-%Y %H:%M:%S %z\"").to_string());
    limit(&tr!("sync.saving_on_the_server"), async {
        session
            .append(quoted(&dest.name), Some(flags.as_str()), date.as_deref(), raw)
            .await
            .map_err(failed(&tr!("sync.saving_on_the_server")))
    })
    .await?;
    let caps = capabilities(&mut session).await?;
    let items = [(loc.uidvalidity, loc.uid, id.to_string())];
    select_for_write(&mut session, &loc.folder, &items).await?;
    expunge(&mut session, &caps, &loc.uid.to_string()).await?;
    store.remove(creds.account_id, id)?;
    let mut delta = refresh_destination(&mut session, store, creds.account_id, &dest).await?;
    delta.removed.push(id.to_string());
    let _ = session.logout().await;
    Ok(delta)
}

/// Dimentica la copia locale delle cartelle di una casella e le riscarica.
pub async fn rebuild(
    creds: &Creds<'_>,
    store: &Store,
    mailbox: &str,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    // Si entra prima di cancellare: senza rete la copia resta com'è.
    let mut session = creds.login().await?;
    let folders = list_folders(&mut session, creds.account_id).await?;
    let has_gmail = mailbox == "inbox" && has_gmail_ext(&mut session).await;
    for folder in folders.iter().filter(|f| f.mailbox == mailbox && f.synced()) {
        let old = store.clear_folder(creds.account_id, &folder.name)?;
        let seen = std::sync::Mutex::new(HashSet::new());
        let collect = |delta: Delta| {
            let mut seen = seen.lock().unwrap_or_else(|p| p.into_inner());
            seen.extend(delta.upserted.iter().map(|m| m.id.clone()));
            sink(delta);
        };
        sync_folder(&mut session, store, creds.account_id, folder, has_gmail, &collect).await?;
        let seen = seen.into_inner().unwrap_or_else(|p| p.into_inner());
        let removed: Vec<String> = old.into_iter().filter(|id| !seen.contains(id)).collect();
        sink(Delta { removed, ..Delta::new(creds.account_id) });
    }
    let _ = session.logout().await;
    Ok(())
}

// ───────────────────────── Gestione cartelle ─────────────────────────

#[derive(Deserialize, Debug)]
#[serde(tag = "op", rename_all = "camelCase")]
pub enum FolderOp {
    Create { name: String },
    Rename { folder: String, name: String },
    Delete { folder: String },
}

fn leaf_name(name: &str, delimiter: Option<&str>) -> Result<String, String> {
    let name = name.trim();
    if name.is_empty() {
        return Err(tr!("sync.enter_the_mailbox_name").into());
    }
    if name.chars().any(char::is_control) || delimiter.is_some_and(|d| !d.is_empty() && name.contains(d)) {
        return Err(tr!("sync.the_name_contains_characters_that_are").into());
    }
    Ok(utf7::encode(name))
}

/// Le caselle di sistema non si rinominano né si eliminano.
fn user_folder<'a>(folders: &'a [Folder], name: &str) -> Result<&'a Folder, String> {
    folders
        .iter()
        .find(|f| f.name == name && f.kind.is_none())
        .ok_or_else(|| tr!("sync.this_mailbox_cannot_be_changed").into())
}

/// I nomi della casella e delle sue sottocaselle, dalle più profonde alla madre.
fn with_children(folders: &[Folder], parent: &Folder) -> Result<Vec<String>, String> {
    let mut names = Vec::new();
    if let Some(delimiter) = parent.delimiter.as_deref().filter(|d| !d.is_empty()) {
        let prefix = format!("{}{delimiter}", parent.name);
        for child in folders.iter().filter(|f| f.name.starts_with(&prefix)) {
            // Una casella di sistema al suo interno ferma tutto, prima di cancellare qualcosa.
            if child.kind.is_some() {
                return Err(tr!("sync.contains_a_system_mailbox_it_cannot", p0 = parent.path));
            }
            names.push(child.name.clone());
        }
    }
    names.sort_by_key(|n| std::cmp::Reverse(n.len()));
    names.push(parent.name.clone());
    Ok(names)
}

pub async fn folder_op(
    creds: &Creds<'_>,
    store: &Store,
    op: FolderOp,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    let mut session = creds.login().await?;
    let folders = list_folders(&mut session, creds.account_id).await?;
    match op {
        FolderOp::Create { name } => {
            let delimiter = folders.iter().find_map(|f| f.delimiter.clone());
            let name = leaf_name(&name, delimiter.as_deref())?;
            limit(&tr!("sync.creating_mailbox"), async {
                session.create(&name).await.map_err(failed(&tr!("sync.creating_mailbox")))
            })
            .await?;
            let _ = session.subscribe(&name).await;
        }
        FolderOp::Rename { folder, name } => {
            let old = user_folder(&folders, &folder)?;
            let delimiter = old.delimiter.as_deref().filter(|d| !d.is_empty());
            let leaf = leaf_name(&name, delimiter)?;
            let new = match delimiter.and_then(|d| old.name.rsplit_once(d).map(|(p, _)| format!("{p}{d}"))) {
                Some(parent) => format!("{parent}{leaf}"),
                None => leaf,
            };
            limit(&tr!("sync.renaming_mailbox"), async {
                session.rename(&old.name, &new).await.map_err(failed(&tr!("sync.renaming_mailbox")))
            })
            .await?;
            let _ = session.subscribe(&new).await;
        }
        FolderOp::Delete { folder } => {
            let old = user_folder(&folders, &folder)?;
            // Il server toglie solo la casella indicata: le figlie resterebbero da sole.
            for name in with_children(&folders, old)? {
                limit(&tr!("sync.deleting_mailbox"), async {
                    session.delete(&name).await.map_err(failed(&tr!("sync.deleting_mailbox")))
                })
                .await?;
            }
        }
    }
    let result = sync_all(&mut session, store, creds.account_id, sink).await;
    let _ = session.logout().await;
    result
}

/// Più messaggi interi con una sola connessione, per l'esportazione.
pub async fn fetch_raws(creds: &Creds<'_>, store: &Store, ids: &[String]) -> Result<Vec<Vec<u8>>, String> {
    let mut session = creds.login().await?;
    let mut out = Vec::new();
    for (folder, items) in group(store, creds.account_id, ids)? {
        let selected = limit(&tr!("sync.opening_folder"), async {
            session.examine(&folder).await.map_err(failed(&tr!("sync.opening_folder")))
        })
        .await?;
        if items.iter().any(|(validity, _, _)| selected.uid_validity.unwrap_or(0) != *validity) {
            return Err(tr!("sync.the_mailbox_changed_on_the_server").into());
        }
        // Uno alla volta: ognuno ha il suo tempo massimo.
        for (_, uid, _) in &items {
            let fetched = fetch_uids(&mut session, &uid.to_string(), "(UID BODY.PEEK[])").await?;
            out.extend(fetched.first().and_then(|f| f.body()).map(<[u8]>::to_vec));
        }
    }
    let _ = session.logout().await;
    Ok(out)
}

/// Aggiunge messaggi a una casella, per l'importazione.
pub async fn append_many(
    creds: &Creds<'_>,
    store: &Store,
    mailbox: &str,
    messages: &[Vec<u8>],
) -> Result<Delta, String> {
    let mut session = creds.login().await?;
    let dest = destination(&mut session, creds.account_id, mailbox).await?;
    for (i, raw) in messages.iter().enumerate() {
        limit(&tr!("sync.import"), async {
            session
                .append(quoted(&dest.name), Some("(\\Seen)"), None, raw)
                .await
                .map_err(failed(&tr!("sync.import")))
        })
        .await
        .map_err(|e| tr!("sync.imported_messages_of", i = i, p0 = messages.len(), e = e))?;
    }
    let delta = refresh_destination(&mut session, store, creds.account_id, &dest).await?;
    let _ = session.logout().await;
    Ok(delta)
}

/// Spazio occupato e massimo, in KB, se il server ha le quote.
pub async fn quota(creds: &Creds<'_>) -> Result<Option<(u64, u64)>, String> {
    use async_imap::types::QuotaResourceName;
    let mut session = creds.login().await?;
    if !capabilities(&mut session).await?.has_str("QUOTA") {
        let _ = session.logout().await;
        return Ok(None);
    }
    let (_, quotas) = limit(&tr!("check.quota"), async {
        session.get_quota_root("INBOX").await.map_err(failed(&tr!("check.quota")))
    })
    .await?;
    let _ = session.logout().await;
    Ok(quotas
        .iter()
        .flat_map(|q| &q.resources)
        .find(|r| matches!(r.name, QuotaResourceName::Storage))
        .map(|r| (r.usage, r.limit)))
}

/// Il messaggio intero, per leggerne gli allegati.
pub async fn fetch_raw(creds: &Creds<'_>, store: &Store, id: &str) -> Result<Vec<u8>, String> {
    let groups = group(store, creds.account_id, &[id.to_string()])?;
    let (folder, items) = groups.into_iter().next().ok_or(tr!("sync.message_not_found"))?;
    let mut session = creds.login().await?;
    let selected = limit(&tr!("sync.opening_folder"), async {
        session.examine(&folder).await.map_err(failed(&tr!("sync.opening_folder")))
    })
    .await?;
    let (validity, uid, _) = &items[0];
    if selected.uid_validity.unwrap_or(0) != *validity {
        return Err(tr!("sync.the_mailbox_changed_on_the_server").into());
    }
    let fetched = fetch_uids(&mut session, &uid.to_string(), "(UID BODY.PEEK[])").await?;
    let _ = session.logout().await;
    fetched
        .first()
        .and_then(|f| f.body())
        .map(<[u8]>::to_vec)
        .ok_or_else(|| tr!("sync.the_message_is_no_longer_on").into())
}

// ───────────────────────── IDLE ─────────────────────────

/// Resta in ascolto sulla posta in arrivo e chiama `changed` quando il server segnala novità.
/// Torna `Ok` se il server non sa fare IDLE, altrimenti solo per un errore.
pub async fn watch(creds: &Creds<'_>, changed: &(dyn Fn() + Send + Sync)) -> Result<(), String> {
    use async_imap::extensions::idle::IdleResponse;
    use async_imap::imap_proto::{MailboxDatum, Response};

    let mut session = creds.login().await?;
    if !capabilities(&mut session).await?.has_str("IDLE") {
        let _ = session.logout().await;
        return Ok(());
    }
    limit(&tr!("sync.inbox"), async {
        session.examine("INBOX").await.map_err(failed(&tr!("sync.inbox")))
    })
    .await?;
    // Quel che è arrivato mentre non si ascoltava.
    changed();
    loop {
        let mut idle = session.idle();
        limit("IDLE", async { idle.init().await.map_err(failed("IDLE")) }).await?;
        // I server chiudono l'IDLE dopo 30 minuti: si rinnova prima.
        let (wait, stop) = idle.wait_with_timeout(Duration::from_secs(28 * 60));
        let response = wait.await.map_err(failed("IDLE"))?;
        drop(stop);
        let news = matches!(
            &response,
            IdleResponse::NewData(data) if matches!(
                data.parsed(),
                Response::Expunge(_)
                    | Response::Fetch(..)
                    | Response::MailboxData(MailboxDatum::Exists(_))
            )
        );
        session = limit("IDLE", async { idle.done().await.map_err(failed("IDLE")) }).await?;
        if news {
            changed();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn deleting_a_folder_takes_its_children_first() {
        let folder = |name: &str, kind: Option<&str>| Folder {
            name: name.into(),
            path: name.into(),
            delimiter: Some("/".into()),
            kind: kind.map(Into::into),
            mailbox: String::new(),
            selectable: true,
        };
        let all = [folder("A", None), folder("A/b", None), folder("A/b/c", None), folder("AB", None)];
        assert_eq!(with_children(&all, &all[0]).unwrap(), ["A/b/c", "A/b", "A"]);
        let system = [folder("A", None), folder("A/Cestino", Some("trash"))];
        assert!(with_children(&system, &system[0]).is_err());
    }

    use std::sync::Mutex;

    fn nothing(_: Delta) {}

    /// Quel che un archivio vuoto trova sul server: la verifica che la modifica è arrivata.
    async fn server_view(creds: &Creds<'_>) -> Store {
        let store = Store::in_memory().unwrap();
        sync_account(creds, &store, &nothing).await.unwrap();
        store
    }

    fn in_box(store: &Store, mailbox: &str) -> Vec<RemoteMessage> {
        let mut v: Vec<_> = store.messages("acc").unwrap().into_iter().filter(|m| m.mailbox == mailbox).collect();
        v.sort_by_key(|m| m.uid);
        v
    }

    fn subject(store: &Store, mailbox: &str, subject: &str) -> Option<RemoteMessage> {
        in_box(store, mailbox).into_iter().find(|m| m.subject == subject)
    }

    /// Da eseguire con `tests/imap.sh`.
    #[tokio::test]
    #[ignore]
    async fn live_sync() {
        let Ok(target) = std::env::var("OMA_IMAP_TEST") else { return };
        let (host, port) = target.split_once(':').unwrap();
        let ep = Endpoint { host: host.into(), port: port.parse().unwrap() };
        let creds = Creds { account_id: "acc", ep: &ep, username: "mario@esempio.com", password: "segreta", oauth: false };
        let wrong = Creds { password: "sbagliata", ..creds };
        let store = Store::in_memory().unwrap();

        let err = sync_account(&wrong, &store, &nothing).await.unwrap_err();
        assert!(err.contains("rifiutato") && !err.contains("sbagliata"), "{err}");

        let token = Creds { password: "gettone", oauth: true, ..creds };
        assert_eq!(quota(&token).await.unwrap(), Some((2048, 10240)));
        assert!(quota(&Creds { password: "scaduto", ..token }).await.is_err());

        // Tutti i messaggi, non solo gli ultimi 50, a blocchi.
        let batches = Mutex::new(0);
        sync_account(&creds, &store, &|d| *batches.lock().unwrap() += usize::from(!d.upserted.is_empty()))
            .await
            .unwrap();
        assert_eq!(in_box(&store, "inbox").len(), 120);
        assert_eq!(*batches.lock().unwrap(), 3);

        // Un secondo giro non riscarica nulla.
        sync_account(&creds, &store, &|d| assert!(d.upserted.is_empty() && d.removed.is_empty()))
            .await
            .unwrap();

        let first = subject(&store, "inbox", "Messaggio 1").unwrap().id;
        let second = subject(&store, "inbox", "Messaggio 2").unwrap().id;
        let d = set_flags(&creds, &store, &[first.clone()], Some(true), Some(true)).await.unwrap();
        assert!(!d.upserted[0].unread && d.upserted[0].flagged);
        let view = server_view(&creds).await;
        let m = subject(&view, "inbox", "Messaggio 1").unwrap();
        assert!(!m.unread && m.flagged);

        // Il Cestino non esiste ancora: viene creato.
        let d = transfer(&creds, &store, &[second.clone()], "trash", false).await.unwrap();
        assert!(d.removed.contains(&second));
        assert_eq!(d.upserted.len(), 1);
        assert_eq!(d.upserted[0].mailbox, "trash");
        let view = server_view(&creds).await;
        assert_eq!(in_box(&view, "inbox").len(), 119);
        assert!(subject(&view, "trash", "Messaggio 2").is_some());

        transfer(&creds, &store, &[first.clone()], "archive", true).await.unwrap();
        let view = server_view(&creds).await;
        assert!(subject(&view, "inbox", "Messaggio 1").is_some());
        assert!(subject(&view, "archive", "Messaggio 1").is_some());

        let trashed = in_box(&store, "trash")[0].id.clone();
        delete(&creds, &store, &[trashed]).await.unwrap();
        assert!(in_box(&server_view(&creds).await, "trash").is_empty());

        // Bozze: la nuova versione sostituisce la vecchia.
        let draft = |s: &str| {
            format!("From: mario@esempio.com\r\nSubject: {s}\r\n\r\ntesto\r\n").into_bytes()
        };
        append(&creds, &store, "drafts", Some(&draft("v1")), None).await.unwrap();
        let v1 = in_box(&store, "drafts")[0].id.clone();
        let d = append(&creds, &store, "drafts", Some(&draft("v2")), Some(&v1)).await.unwrap();
        assert!(d.removed.contains(&v1));
        let drafts = in_box(&server_view(&creds).await, "drafts");
        assert_eq!(drafts.len(), 1);
        assert_eq!(drafts[0].subject, "v2");
        append(&creds, &store, "sent", Some(&draft("spedito")), None).await.unwrap();
        assert!(!subject(&server_view(&creds).await, "sent", "spedito").unwrap().unread);

        // Cartelle con nomi non ASCII e virgolette.
        folder_op(&creds, &store, FolderOp::Create { name: "Attività \"2026\"".into() }, &nothing)
            .await
            .unwrap();
        let folder = store.folders("acc").unwrap().into_iter().find(|f| f.kind.is_none()).unwrap();
        assert_eq!(folder.path, "Attività \"2026\"");
        transfer(&creds, &store, &[first.clone()], &folder.mailbox, false).await.unwrap();
        assert!(subject(&server_view(&creds).await, &folder.mailbox, "Messaggio 1").is_some());
        append(&creds, &store, "sent", Some(&draft("in più")), None).await.unwrap();

        folder_op(&creds, &store, FolderOp::Rename { folder: folder.name, name: "Lavoro".into() }, &nothing)
            .await
            .unwrap();
        let renamed = store.folders("acc").unwrap().into_iter().find(|f| f.kind.is_none()).unwrap();
        assert_eq!(renamed.path, "Lavoro");
        assert_eq!(in_box(&store, &renamed.mailbox).len(), 1);

        assert!(folder_op(&creds, &store, FolderOp::Delete { folder: "INBOX".into() }, &nothing).await.is_err());
        folder_op(&creds, &store, FolderOp::Delete { folder: renamed.name }, &nothing).await.unwrap();
        assert!(in_box(&store, &renamed.mailbox).is_empty());
        assert!(store.folders("acc").unwrap().iter().all(|f| f.kind.is_some()));

        // Le modifiche fatte altrove arrivano alla sincronizzazione successiva.
        let other = Store::in_memory().unwrap();
        sync_account(&creds, &other, &nothing).await.unwrap();
        let third = subject(&other, "inbox", "Messaggio 3").unwrap().id;
        let fourth = subject(&other, "inbox", "Messaggio 4").unwrap().id;
        delete(&creds, &other, &[third]).await.unwrap();
        set_flags(&creds, &other, &[fourth], Some(true), None).await.unwrap();
        sync_account(&creds, &store, &nothing).await.unwrap();
        assert!(subject(&store, "inbox", "Messaggio 3").is_none());
        assert!(!subject(&store, "inbox", "Messaggio 4").unwrap().unread);

        // Allegati: si riscaricano dal server quando servono.
        let with_file = b"From: a@b.it\r\nSubject: f\r\nContent-Type: multipart/mixed; boundary=b\r\n\r\n--b\r\n\r\ntesto\r\n--b\r\nContent-Disposition: attachment; filename=n.txt\r\n\r\nciao\r\n--b--\r\n";
        append(&creds, &store, "sent", Some(with_file), None).await.unwrap();
        let id = subject(&store, "sent", "f").unwrap().id;
        let raw = fetch_raw(&creds, &store, &id).await.unwrap();
        assert_eq!(crate::mail::extract_attachments(&raw).unwrap()[0].0, "n.txt");

        // Oltre il limite arriva solo l'intestazione.
        let huge = format!("Subject: enorme\r\n\r\n{}\r\n", "x".repeat(DOWNLOAD_LIMIT)).into_bytes();
        append(&creds, &store, "sent", Some(&huge), None).await.unwrap();
        assert_eq!(subject(&store, "sent", "enorme").unwrap().body, crate::store::too_big());

        // IDLE: un messaggio nuovo sveglia chi ascolta.
        let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
        let changed = move || {
            let _ = tx.send(());
        };
        let listening = watch(&creds, &changed);
        let trigger = async {
            rx.recv().await.unwrap(); // primo avviso, all'apertura
            tokio::time::sleep(Duration::from_millis(300)).await;
            let mut session = creds.login().await.unwrap();
            session.append("INBOX", None, None, draft("nuovo")).await.unwrap();
            rx.recv().await.unwrap();
        };
        timeout(Duration::from_secs(10), async {
            tokio::select! {
                r = listening => panic!("ascolto terminato: {r:?}"),
                _ = trigger => {}
            }
        })
        .await
        .expect("nessun avviso da IDLE");
    }
}
