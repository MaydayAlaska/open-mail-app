//! "In uscita": messaggi in attesa dell'ora di invio. Serve sia all'annullamento dell'invio sia
//! all'invio programmato.

use serde::{Deserialize, Serialize};

use crate::mail::{Endpoint, OutgoingMail};
use crate::AccountRef;

/// Tutto ciò che serve per spedire, tranne la password, che resta nel portachiavi.
#[derive(Serialize, Deserialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Job {
    pub account: AccountRef,
    pub outgoing: Endpoint,
    pub mail: OutgoingMail,
    pub draft_id: Option<String>,
}

#[derive(Serialize, Debug, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Item {
    pub id: String,
    /// Millisecondi dall'epoca Unix.
    pub send_at: i64,
    /// waiting, sending, failed.
    pub state: String,
    pub error: Option<String>,
    pub job: Job,
}

pub fn now_ms() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or_default()
}
