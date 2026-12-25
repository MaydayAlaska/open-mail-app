//! Operazioni sulle caselle che esistono solo qui (account POP).

use std::sync::atomic::{AtomicU64, Ordering};

use crate::mail::{parse_message, RemoteMessage};
use crate::store::Store;
use crate::sync::{Delta, Folder, FolderOp};

const SYSTEM: [(&str, &str); 6] = [
    ("INBOX", "inbox"),
    ("Sent", "sent"),
    ("Drafts", "drafts"),
    ("Trash", "trash"),
    ("Junk", "junk"),
    ("Archive", "archive"),
];

fn folder(account: &str, name: &str, kind: Option<&str>) -> Folder {
    Folder {
        name: name.into(),
        path: name.into(),
        delimiter: None,
        kind: kind.map(str::to_string),
        mailbox: kind.map(str::to_string).unwrap_or_else(|| format!("folder:{account}:{name}")),
        selectable: true,
    }
}

fn save_folders(store: &Store, account: &str, folders: &[Folder]) -> Result<Vec<String>, String> {
    let removed = store.set_folders(account, folders)?;
    for f in folders {
        store.set_uidvalidity(account, &f.name, 1)?;
    }
    Ok(removed)
}

/// Crea, la prima volta, le caselle di sistema.
pub fn prepare(store: &Store, account: &str, sink: &(dyn Fn(Delta) + Send + Sync)) -> Result<(), String> {
    store.mark_local(account)?;
    let mut folders = store.folders(account)?;
    for (name, kind) in SYSTEM {
        if !folders.iter().any(|f| f.name == name) {
            folders.push(folder(account, name, Some(kind)));
        }
    }
    save_folders(store, account, &folders)?;
    sink(Delta { folders: Some(folders), ..Delta::new(account) });
    Ok(())
}

/// UID e identificativo per un nuovo messaggio locale.
pub fn next_id(store: &Store, account: &str, folder: &str) -> Result<(u32, String), String> {
    static COUNTER: AtomicU64 = AtomicU64::new(0);
    let uid = store.in_folder(account, folder)?.keys().max().copied().unwrap_or(0) + 1;
    let unique = format!("{}-{}", crate::outbox::now_ms(), COUNTER.fetch_add(1, Ordering::Relaxed));
    Ok((uid, format!("{account}:local:{unique}")))
}

fn get(store: &Store, account: &str, id: &str) -> Result<RemoteMessage, String> {
    store
        .message(account, id)?
        .ok_or_else(|| tr!("local.the_message_no_longer_exists").to_string())
}

fn target(store: &Store, account: &str, mailbox: &str) -> Result<Folder, String> {
    prepare(store, account, &|_| {})?;
    store
        .folders(account)?
        .into_iter()
        .find(|f| f.mailbox == mailbox)
        .ok_or_else(|| tr!("local.the_destination_mailbox_does_not_exist").into())
}

pub fn set_flags(
    store: &Store,
    account: &str,
    ids: &[String],
    seen: Option<bool>,
    flagged: Option<bool>,
) -> Result<Delta, String> {
    let mut delta = Delta::new(account);
    for id in ids {
        let mut m = get(store, account, id)?;
        m.unread = seen.map_or(m.unread, |s| !s);
        m.flagged = flagged.unwrap_or(m.flagged);
        store.upsert(&m)?;
        delta.upserted.push(m);
    }
    Ok(delta)
}

pub fn transfer(store: &Store, account: &str, ids: &[String], mailbox: &str, copy: bool) -> Result<Delta, String> {
    let dest = target(store, account, mailbox)?;
    let mut delta = Delta::new(account);
    for id in ids {
        let mut m = get(store, account, id)?;
        let raw = store.raw(id)?;
        let (uid, new_id) = next_id(store, account, &dest.name)?;
        if copy {
            m.id = new_id;
        } else {
            store.remove(account, id)?;
        }
        m.uid = uid;
        m.folder = dest.name.clone();
        m.mailbox = dest.mailbox.clone();
        store.upsert(&m)?;
        if let (true, Some(raw)) = (copy, raw) {
            store.set_raw(&m.id, &raw)?;
        }
        delta.upserted.push(m);
    }
    Ok(delta)
}

pub fn delete(store: &Store, account: &str, ids: &[String]) -> Result<Delta, String> {
    let mut delta = Delta::new(account);
    for id in ids {
        store.remove(account, id)?;
        store.remove_raw(id)?;
        delta.removed.push(id.clone());
    }
    Ok(delta)
}

/// Aggiunge un messaggio a una casella (inviati, bozze, importazione).
pub fn append(
    store: &Store,
    account: &str,
    mailbox: &str,
    raw: Option<&[u8]>,
    replace: Option<&str>,
) -> Result<Delta, String> {
    let mut delta = Delta::new(account);
    if let Some(raw) = raw {
        let dest = target(store, account, mailbox)?;
        let (uid, id) = next_id(store, account, &dest.name)?;
        let mut m = parse_message(raw, account, &dest.mailbox, uid, false, false, None)
            .ok_or(tr!("local.the_message_cannot_be_read"))?;
        m.id = id;
        m.folder = dest.name.clone();
        store.upsert(&m)?;
        store.set_raw(&m.id, raw)?;
        delta.upserted.push(m);
    }
    if let Some(id) = replace {
        if store.message(account, id)?.is_some() {
            delta.removed.extend(delete(store, account, &[id.to_string()])?.removed);
        }
    }
    Ok(delta)
}

/// Sostituisce il contenuto di un messaggio, che resta dov'è.
pub fn rewrite(store: &Store, account: &str, id: &str, raw: &[u8]) -> Result<Delta, String> {
    let old = get(store, account, id)?;
    let mut m = parse_message(raw, account, &old.mailbox, old.uid, old.unread, old.flagged, Some(old.date.clone()))
        .ok_or(tr!("local.the_message_cannot_be_read"))?;
    m.id = old.id;
    m.folder = old.folder;
    store.upsert(&m)?;
    store.set_raw(&m.id, raw)?;
    let mut delta = Delta::new(account);
    delta.upserted.push(m);
    Ok(delta)
}

pub fn raw(store: &Store, id: &str) -> Result<Vec<u8>, String> {
    store.raw(id)?.ok_or_else(|| tr!("local.the_message_content_is_not_available").into())
}

pub fn folder_op(
    store: &Store,
    account: &str,
    op: FolderOp,
    sink: &(dyn Fn(Delta) + Send + Sync),
) -> Result<(), String> {
    prepare(store, account, &|_| {})?;
    let mut folders = store.folders(account)?;
    let valid = |folders: &[Folder], name: &str| -> Result<String, String> {
        let name = name.trim().to_string();
        if name.is_empty() || name.chars().any(|c| c.is_control() || c == '/') {
            return Err(tr!("local.invalid_name").into());
        }
        if folders.iter().any(|f| f.name.eq_ignore_ascii_case(&name)) {
            return Err(tr!("local.a_mailbox_with_this_name_already").into());
        }
        Ok(name)
    };
    let user = |folders: &[Folder], name: &str| {
        folders
            .iter()
            .position(|f| f.name == name && f.kind.is_none())
            .ok_or_else(|| tr!("local.this_mailbox_cannot_be_changed").to_string())
    };
    let mut delta = Delta::new(account);
    match op {
        FolderOp::Create { name } => {
            let name = valid(&folders, &name)?;
            folders.push(folder(account, &name, None));
        }
        FolderOp::Rename { folder: old, name } => {
            let i = user(&folders, &old)?;
            let name = valid(&folders, &name)?;
            let new = folder(account, &name, None);
            folders.push(new.clone());
            save_folders(store, account, &folders)?;
            for mut m in store.in_folder(account, &old)?.into_values() {
                store.remove(account, &m.id)?;
                m.folder = new.name.clone();
                m.mailbox = new.mailbox.clone();
                store.upsert(&m)?;
                delta.upserted.push(m);
            }
            folders.remove(i);
        }
        FolderOp::Delete { folder: old } => {
            let i = user(&folders, &old)?;
            for m in store.in_folder(account, &old)?.into_values() {
                store.remove_raw(&m.id)?;
            }
            folders.remove(i);
        }
    }
    delta.removed = save_folders(store, account, &folders)?;
    delta.folders = Some(folders);
    sink(delta);
    Ok(())
}
