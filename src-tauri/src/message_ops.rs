//! Operazioni su un messaggio o una casella dai menu: reindirizza, rimuovi allegati, ricostruisci.

use tauri::{AppHandle, State};

use crate::sync::{self, Delta};
use crate::{emit, local, mail, AccountRef, MailState};

/// Rispedisce il messaggio com'è ad altri destinatari, con le intestazioni `Resent-*`.
#[tauri::command]
pub async fn mail_redirect(
    state: State<'_, MailState>,
    account: AccountRef,
    outgoing: mail::Endpoint,
    id: String,
    from: String,
    to: Vec<String>,
) -> Result<(), String> {
    let raw = state.raw(&account, &id).await?;
    let secret = account.secret_for(Some(&outgoing)).await?;
    mail::redirect(&outgoing, &account.username, &secret, account.is_oauth(), &raw, &from, &to).await
}

/// Toglie gli allegati dal messaggio, qui e sul server.
#[tauri::command]
pub async fn mail_strip_attachments(
    state: State<'_, MailState>,
    account: AccountRef,
    id: String,
) -> Result<Delta, String> {
    let raw = state.raw(&account, &id).await?;
    let stripped = mail::without_attachments(&raw)?.ok_or("Il messaggio non ha allegati da rimuovere.")?;
    let _turn = state.turn(&account.account_id).await;
    if account.is_pop() {
        return local::rewrite(&state.store, &account.account_id, &id, &stripped);
    }
    let password = account.secret().await?;
    sync::replace(&account.creds(&password), &state.store, &id, &stripped).await
}

/// Riscarica da capo una casella. Con POP la copia locale è l'unica: non si tocca.
#[tauri::command]
pub async fn mail_rebuild(
    app: AppHandle,
    state: State<'_, MailState>,
    account: AccountRef,
    mailbox: String,
) -> Result<(), String> {
    if account.is_pop() {
        return Err("Con POP i messaggi stanno solo su questo computer: non c’è nulla da riscaricare.".into());
    }
    let _turn = state.turn(&account.account_id).await;
    let password = account.secret().await?;
    sync::rebuild(&account.creds(&password), &state.store, &mailbox, &emit(&app)).await
}
