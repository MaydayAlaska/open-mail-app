//! OAuth2 per Google e Microsoft: codice con PKCE e ritorno su un indirizzo locale.
//! L'ID client lo registra l'utente presso il provider; i token stanno solo nel keyring.

use std::collections::HashMap;
use std::sync::Mutex;
use std::time::{Duration, Instant};

use base64::Engine as _;
use ring::rand::SecureRandom;
use serde::{Deserialize, Serialize};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;

use crate::mail;

struct Provider {
    auth: &'static str,
    token: &'static str,
    scope: &'static str,
    /// Gli unici server a cui il token può essere inviato.
    hosts: &'static [&'static str],
}

fn provider(name: &str) -> Result<Provider, String> {
    match name {
        "google" => Ok(Provider {
            auth: "https://accounts.google.com/o/oauth2/v2/auth",
            token: "https://oauth2.googleapis.com/token",
            scope: "https://mail.google.com/",
            hosts: &["imap.gmail.com", "imap.googlemail.com", "smtp.gmail.com", "smtp.googlemail.com"],
        }),
        "exchange" => Ok(Provider {
            auth: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
            token: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
            scope: "offline_access https://outlook.office.com/IMAP.AccessAsUser.All https://outlook.office.com/SMTP.Send",
            hosts: &["outlook.office365.com", "imap-mail.outlook.com", "smtp.office365.com", "smtp-mail.outlook.com"],
        }),
        _ => Err("OAuth2 è disponibile solo per Google e Microsoft.".into()),
    }
}

/// Quel che serve per rinnovare l'accesso, salvato nel keyring.
#[derive(Serialize, Deserialize)]
struct Grant {
    provider: String,
    client_id: String,
    client_secret: String,
    refresh_token: String,
}

#[derive(Deserialize)]
struct Tokens {
    access_token: Option<String>,
    refresh_token: Option<String>,
    expires_in: Option<u64>,
    error: Option<String>,
    error_description: Option<String>,
}

/// Token, scadenza e provider di ogni account.
static CACHE: Mutex<Option<HashMap<String, (String, Instant, String)>>> = Mutex::new(None);

struct ActiveSession {
    url: String,
    cancel: Option<tokio::sync::oneshot::Sender<()>>,
}

/// Sessione OAuth2 attualmente in attesa nel browser.
static ACTIVE: Mutex<Option<ActiveSession>> = Mutex::new(None);

/// Riapre nel browser la pagina di accesso della sessione OAuth2 attiva.
pub fn reopen() -> Result<(), String> {
    let url = ACTIVE
        .lock()
        .unwrap_or_else(|p| p.into_inner())
        .as_ref()
        .map(|s| s.url.clone())
        .ok_or_else(|| "Nessun accesso OAuth2 in corso.".to_string())?;
    crate::external::open(&url).map_err(|e| format!("Impossibile aprire il browser: {e}"))
}

/// Annulla subito la sessione OAuth2 attiva e libera la porta locale.
pub fn cancel() {
    if let Some(mut session) = ACTIVE.lock().unwrap_or_else(|p| p.into_inner()).take() {
        if let Some(tx) = session.cancel.take() {
            let _ = tx.send(());
        }
    }
}

fn clear_active(expected_url: &str) {
    let mut active = ACTIVE.lock().unwrap_or_else(|p| p.into_inner());
    if active.as_ref().map(|s| s.url.as_str()) == Some(expected_url) {
        *active = None;
    }
}

fn allowed(provider_name: &str, hosts: &[&str]) -> Result<(), String> {
    let known = provider(provider_name)?.hosts;
    match hosts.iter().find(|h| !known.contains(&mail::host_key(h).as_str())) {
        None => Ok(()),
        Some(host) => Err(format!("Il token OAuth2 non si invia a {host}: non è un server di questo provider.")),
    }
}

fn key(account_id: &str) -> String {
    format!("oauth:{account_id}")
}

fn remember(account_id: &str, provider_name: &str, tokens: &Tokens) {
    let Some(token) = &tokens.access_token else { return };
    let life = Duration::from_secs(tokens.expires_in.unwrap_or(3600).saturating_sub(60));
    CACHE
        .lock()
        .unwrap_or_else(|p| p.into_inner())
        .get_or_insert_with(HashMap::new)
        .insert(account_id.into(), (token.clone(), Instant::now() + life, provider_name.into()));
}

pub fn forget(account_id: &str) {
    if let Some(cache) = CACHE.lock().unwrap_or_else(|p| p.into_inner()).as_mut() {
        cache.remove(account_id);
    }
    let _ = mail::forget_password(&key(account_id));
}

fn random() -> Result<String, String> {
    let mut bytes = [0u8; 32];
    ring::rand::SystemRandom::new()
        .fill(&mut bytes)
        .map_err(|_| "Impossibile generare un numero casuale.".to_string())?;
    Ok(base64::engine::general_purpose::URL_SAFE_NO_PAD.encode(bytes))
}

fn challenge(verifier: &str) -> String {
    let digest = ring::digest::digest(&ring::digest::SHA256, verifier.as_bytes());
    base64::engine::general_purpose::URL_SAFE_NO_PAD.encode(digest)
}

async fn request(url: &str, form: &[(&str, &str)]) -> Result<Tokens, String> {
    let fail = |e: reqwest::Error| format!("Richiesta al provider non riuscita: {e}");
    let client = reqwest::Client::builder()
        .https_only(true)
        .timeout(Duration::from_secs(30))
        .build()
        .map_err(fail)?;
    let tokens: Tokens = client.post(url).form(form).send().await.map_err(fail)?.json().await.map_err(fail)?;
    if let Some(error) = &tokens.error {
        return Err(format!(
            "Il provider ha rifiutato l’accesso: {}",
            tokens.error_description.as_deref().unwrap_or(error)
        ));
    }
    Ok(tokens)
}

/// Il codice nella richiesta di ritorno, solo se lo stato è quello atteso.
fn callback(request: &str, state: &str) -> Option<Result<String, String>> {
    let path = request.lines().next()?.split_whitespace().nth(1)?;
    let url = reqwest::Url::parse(&format!("http://localhost{path}")).ok()?;
    let q: HashMap<_, _> = url.query_pairs().into_owned().collect();
    if q.get("state").map(String::as_str) != Some(state) {
        return None;
    }
    Some(match q.get("code") {
        Some(code) => Ok(code.clone()),
        None => Err("Accesso annullato.".into()),
    })
}

async fn wait_for_code(listener: TcpListener, state: &str) -> Result<String, String> {
    loop {
        let (mut stream, _) = listener.accept().await.map_err(|e| e.to_string())?;
        let mut buf = vec![0u8; 8192];
        let n = match tokio::time::timeout(Duration::from_secs(5), stream.read(&mut buf)).await {
            Ok(Ok(n)) => n,
            _ => continue,
        };
        let result = callback(&String::from_utf8_lossy(&buf[..n]), state);
        let page = if matches!(result, Some(Ok(_))) {
            "Accesso completato. Puoi chiudere questa pagina e tornare a Mail."
        } else {
            "Accesso non riuscito."
        };
        let _ = stream
            .write_all(
                format!(
                    "HTTP/1.1 200 OK\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{page}",
                    page.len()
                )
                .as_bytes(),
            )
            .await;
        if let Some(result) = result {
            return result;
        }
    }
}

/// Apre il browser, attende l'autorizzazione e salva il token di rinnovo.
pub async fn login(
    account_id: &str,
    name: &str,
    client_id: &str,
    client_secret: &str,
    email: &str,
) -> Result<(), String> {
    let p = provider(name)?;
    if client_id.is_empty() {
        return Err("Indica l’ID client registrato presso il provider.".into());
    }
    let listener = TcpListener::bind("127.0.0.1:0").await.map_err(|e| e.to_string())?;
    let redirect = format!("http://localhost:{}", listener.local_addr().map_err(|e| e.to_string())?.port());
    let (verifier, state) = (random()?, random()?);
    let url = reqwest::Url::parse_with_params(
        p.auth,
        [
            ("client_id", client_id),
            ("redirect_uri", &redirect),
            ("response_type", "code"),
            ("scope", p.scope),
            ("state", &state),
            ("code_challenge", &challenge(&verifier)),
            ("code_challenge_method", "S256"),
            ("login_hint", email),
            ("access_type", "offline"),
            ("prompt", "consent"),
        ],
    )
    .map_err(|e| e.to_string())?;
    let url_str = url.to_string();
    let (cancel_tx, cancel_rx) = tokio::sync::oneshot::channel();
    {
        let mut active = ACTIVE.lock().unwrap_or_else(|p| p.into_inner());
        if let Some(mut prev) = active.take() {
            if let Some(tx) = prev.cancel.take() {
                let _ = tx.send(());
            }
        }
        *active = Some(ActiveSession {
            url: url_str.clone(),
            cancel: Some(cancel_tx),
        });
    }
    if let Err(e) = crate::external::open(&url_str) {
        clear_active(&url_str);
        return Err(format!("Impossibile aprire il browser: {e}"));
    }
    let code = tokio::select! {
        res = tokio::time::timeout(Duration::from_secs(300), wait_for_code(listener, &state)) => {
            res.map_err(|_| "Tempo scaduto in attesa dell’autorizzazione.".to_string())?
        }
        _ = cancel_rx => Err("Accesso annullato.".into()),
    };
    clear_active(&url_str);
    let code = code?;

    let mut form = vec![
        ("client_id", client_id),
        ("grant_type", "authorization_code"),
        ("code", &code),
        ("redirect_uri", &redirect),
        ("code_verifier", &verifier),
    ];
    if !client_secret.is_empty() {
        form.push(("client_secret", client_secret));
    }
    let tokens = request(p.token, &form).await?;
    let grant = Grant {
        provider: name.into(),
        client_id: client_id.into(),
        client_secret: client_secret.into(),
        refresh_token: tokens.refresh_token.clone().ok_or("Il provider non ha concesso il rinnovo dell’accesso.")?,
    };
    mail::store_password(&key(account_id), &serde_json::to_string(&grant).map_err(|e| e.to_string())?)?;
    remember(account_id, name, &tokens);
    Ok(())
}

/// Un token valido, solo se `hosts` sono server del provider che l'ha concesso.
pub async fn access_token(account_id: &str, hosts: &[&str]) -> Result<String, String> {
    if let Some((token, until, name)) = CACHE.lock().unwrap_or_else(|p| p.into_inner()).as_ref().and_then(|c| c.get(account_id)) {
        allowed(name, hosts)?;
        if Instant::now() < *until {
            return Ok(token.clone());
        }
    }
    let saved = mail::read_password(&key(account_id))?;
    let mut grant: Grant = serde_json::from_str(&saved).map_err(|_| "Accesso OAuth2 da rifare.".to_string())?;
    allowed(&grant.provider, hosts)?;
    let p = provider(&grant.provider)?;
    let mut form = vec![
        ("client_id", grant.client_id.as_str()),
        ("grant_type", "refresh_token"),
        ("refresh_token", grant.refresh_token.as_str()),
    ];
    if !grant.client_secret.is_empty() {
        form.push(("client_secret", grant.client_secret.as_str()));
    }
    let tokens = request(p.token, &form).await?;
    // Microsoft cambia il token di rinnovo a ogni uso.
    if let Some(new) = tokens.refresh_token.clone() {
        grant.refresh_token = new;
        mail::store_password(&key(account_id), &serde_json::to_string(&grant).map_err(|e| e.to_string())?)?;
    }
    remember(account_id, &grant.provider, &tokens);
    tokens.access_token.ok_or_else(|| "Il provider non ha dato un token di accesso.".into())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tokens_stay_with_their_provider() {
        assert!(allowed("google", &["IMAP.gmail.com", "smtp.gmail.com"]).is_ok());
        assert!(allowed("google", &["imap.gmail.com", "altrove.it"]).is_err());
        assert!(allowed("exchange", &["outlook.office365.com", "smtp.office365.com"]).is_ok());
        assert!(allowed("exchange", &["imap.gmail.com"]).is_err());
    }

    #[test]
    fn pkce_and_callback() {
        // Esempio dell'RFC 7636.
        assert_eq!(challenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"), "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM");
        assert_eq!(callback("GET /?code=4%2Fabc&state=s HTTP/1.1", "s"), Some(Ok("4/abc".into())));
        assert_eq!(callback("GET /?code=x&state=altro HTTP/1.1", "s"), None);
        assert!(callback("GET /?error=access_denied&state=s HTTP/1.1", "s").unwrap().is_err());
    }

    #[test]
    fn cancel_active_session() {
        let (tx, mut rx) = tokio::sync::oneshot::channel();
        *ACTIVE.lock().unwrap_or_else(|p| p.into_inner()) = Some(ActiveSession {
            url: "https://example.test/auth".into(),
            cancel: Some(tx),
        });
        cancel();
        assert!(rx.try_recv().is_ok());
        assert!(ACTIVE.lock().unwrap_or_else(|p| p.into_inner()).is_none());
    }
}
