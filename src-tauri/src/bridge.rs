//! Ponte di sviluppo: la pagina aperta in un browser su `localhost` usa il backend vero.
//!
//! Esiste solo nelle build di debug con la feature `bridge`. Ascolta su 127.0.0.1 e chiede il token
//! generato a ogni avvio, oltre all'origine della pagina di Vite. Le chiamate passano dal webview
//! principale, quindi valgono gli stessi comandi e gli stessi controlli dell'app.

use std::sync::Arc;

use ring::rand::{SecureRandom, SystemRandom};
use tauri::ipc::{CallbackFn, InvokeBody, InvokeResponse, InvokeResponseBody};
use tauri::webview::InvokeRequest;
use tauri::{AppHandle, Listener, Manager};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::{broadcast, oneshot};

const PORT: u16 = 5199;
const ORIGIN: &str = "http://localhost:5173";
const MAX_HEAD: usize = 16 * 1024;
const MAX_BODY: usize = 64 * 1024 * 1024;
const EVENTS: [&str; 5] = ["mail-delta", "mail-changed", "mail-outbox", "mail-warning", "launch-target"];
/// Avviano programmi, installano o chiudono: dal browser non si usano.
const BLOCKED: [&str; 6] =
    ["mcp_stdio_tools", "update_install", "update_restart", "quit_app", "hide_to_tray", "autostart_set"];

struct Bridge {
    app: AppHandle,
    token: String,
    events: broadcast::Sender<String>,
}

pub fn start(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let token = new_token()?;
    let path = app.path().app_config_dir()?.join("bridge-token");
    write_private(&path, &token)?;
    let (events, _) = broadcast::channel(256);
    for name in EVENTS {
        let events = events.clone();
        app.listen_any(name, move |event| {
            let _ = events.send(format!("{{\"event\":\"{name}\",\"payload\":{}}}", event.payload()));
        });
    }
    let bridge = Arc::new(Bridge { app: app.clone(), token, events });
    eprintln!("Ponte su http://127.0.0.1:{PORT}, token in {}", path.display());
    tauri::async_runtime::spawn(async move {
        let listener = match TcpListener::bind(("127.0.0.1", PORT)).await {
            Ok(listener) => listener,
            Err(e) => return eprintln!(tr!("bridge.the_bridge_cannot_start")),
        };
        while let Ok((stream, _)) = listener.accept().await {
            let bridge = bridge.clone();
            tauri::async_runtime::spawn(async move {
                let _ = serve(bridge, stream).await;
            });
        }
    });
    Ok(())
}

fn new_token() -> Result<String, &'static str> {
    let mut bytes = [0u8; 32];
    SystemRandom::new().fill(&mut bytes).map_err(|_| tr!("bridge.random_numbers_not_available"))?;
    Ok(bytes.iter().map(|b| format!("{b:02x}")).collect())
}

fn write_private(path: &std::path::Path, text: &str) -> std::io::Result<()> {
    use std::io::Write;
    let _ = std::fs::remove_file(path);
    let mut options = std::fs::OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    std::os::unix::fs::OpenOptionsExt::mode(&mut options, 0o600);
    options.open(path)?.write_all(text.as_bytes())
}

struct Head {
    method: String,
    path: String,
    host: String,
    origin: String,
    token: String,
    length: usize,
}

fn parse_head(text: &str) -> Option<Head> {
    let mut lines = text.split("\r\n");
    let mut first = lines.next()?.split(' ');
    let mut head = Head {
        method: first.next()?.into(),
        path: first.next()?.into(),
        host: String::new(),
        origin: String::new(),
        token: String::new(),
        length: 0,
    };
    for (name, value) in lines.filter_map(|l| l.split_once(':')) {
        let value = value.trim();
        match name.to_ascii_lowercase().as_str() {
            "host" => head.host = value.into(),
            "origin" => head.origin = value.into(),
            "authorization" => head.token = value.strip_prefix("Bearer ").unwrap_or_default().into(),
            "content-length" => head.length = value.parse().ok()?,
            _ => {}
        }
    }
    Some(head)
}

/// L'indirizzo richiesto e l'origine devono essere quelli attesi (contro il DNS rebinding).
fn from_page(head: &Head) -> bool {
    head.origin == ORIGIN && head.host == format!("127.0.0.1:{PORT}")
}

fn same_token(given: &str, expected: &str) -> bool {
    given.len() == expected.len()
        && given.bytes().zip(expected.bytes()).fold(0u8, |diff, (a, b)| diff | (a ^ b)) == 0
}

async fn serve(bridge: Arc<Bridge>, mut stream: TcpStream) -> std::io::Result<()> {
    let mut data = Vec::new();
    let mut chunk = [0u8; 8192];
    let end = loop {
        if let Some(at) = data.windows(4).position(|w| w == b"\r\n\r\n") {
            break at + 4;
        }
        let n = stream.read(&mut chunk).await?;
        if n == 0 || data.len() > MAX_HEAD {
            return Ok(());
        }
        data.extend_from_slice(&chunk[..n]);
    };
    let Some(head) = parse_head(&String::from_utf8_lossy(&data[..end])) else { return Ok(()) };
    if !from_page(&head) {
        return reply(&mut stream, "403 Forbidden", "text/plain", b"").await;
    }
    if head.method == "OPTIONS" {
        return reply(&mut stream, "204 No Content", "text/plain", b"").await;
    }
    if !same_token(&head.token, &bridge.token) {
        return reply(&mut stream, "401 Unauthorized", "text/plain", b"").await;
    }
    if head.length > MAX_BODY {
        return reply(&mut stream, "413 Payload Too Large", "text/plain", b"").await;
    }
    let mut body = data.split_off(end);
    while body.len() < head.length {
        let n = stream.read(&mut chunk).await?;
        if n == 0 {
            return Ok(());
        }
        body.extend_from_slice(&chunk[..n]);
    }
    match (head.method.as_str(), head.path.as_str()) {
        ("GET", "/events") => stream_events(&bridge, stream).await,
        ("POST", "/invoke") => {
            let (status, kind, out) = invoke(&bridge.app, &body).await;
            reply(&mut stream, status, kind, &out).await
        }
        _ => reply(&mut stream, "404 Not Found", "text/plain", b"").await,
    }
}

fn headers(status: &str, kind: &str) -> String {
    format!(
        "HTTP/1.1 {status}\r\nContent-Type: {kind}\r\nAccess-Control-Allow-Origin: {ORIGIN}\r\n\
         Access-Control-Allow-Headers: authorization, content-type\r\n\
         Access-Control-Allow-Methods: GET, POST\r\nCache-Control: no-store\r\nConnection: close\r\n"
    )
}

async fn reply(stream: &mut TcpStream, status: &str, kind: &str, body: &[u8]) -> std::io::Result<()> {
    let head = format!("{}Content-Length: {}\r\n\r\n", headers(status, kind), body.len());
    stream.write_all(head.as_bytes()).await?;
    stream.write_all(body).await
}

/// Un evento per riga, finché la pagina resta collegata.
async fn stream_events(bridge: &Bridge, mut stream: TcpStream) -> std::io::Result<()> {
    let mut events = bridge.events.subscribe();
    let head = format!("{}\r\n", headers("200 OK", "application/x-ndjson"));
    stream.write_all(head.as_bytes()).await?;
    loop {
        match events.recv().await {
            Ok(line) => stream.write_all(format!("{line}\n").as_bytes()).await?,
            Err(broadcast::error::RecvError::Lagged(_)) => {}
            Err(broadcast::error::RecvError::Closed) => return Ok(()),
        }
    }
}

type Answer = (&'static str, &'static str, Vec<u8>);

fn failure(status: &'static str, message: &str) -> Answer {
    (status, "application/json", serde_json::Value::from(message).to_string().into_bytes())
}

#[derive(serde::Deserialize)]
struct Call {
    cmd: String,
    #[serde(default)]
    args: serde_json::Value,
}

async fn invoke(app: &AppHandle, body: &[u8]) -> Answer {
    let Ok(Call { cmd, args }) = serde_json::from_slice(body) else {
        return failure("400 Bad Request", tr!("bridge.invalid_request"));
    };
    if cmd.starts_with("plugin:") || BLOCKED.contains(&cmd.as_str()) {
        return failure("422 Unprocessable Entity", tr!("bridge.command_not_available_through_the_bridge"));
    }
    let Some(window) = app.get_webview_window("main") else {
        return failure("503 Service Unavailable", tr!("bridge.the_bridge_window_is_closed"));
    };
    let Ok(url) = ORIGIN.parse() else { return failure("500 Internal Server Error", tr!("bridge.invalid_origin")) };
    let request = InvokeRequest {
        cmd,
        callback: CallbackFn(0),
        error: CallbackFn(1),
        url,
        body: InvokeBody::Json(args),
        headers: Default::default(),
        invoke_key: app.invoke_key().to_string(),
    };
    let (send, receive) = oneshot::channel();
    // Come le chiamate della pagina: partono dal thread principale.
    let queued = app.run_on_main_thread(move || {
        window.as_ref().clone().on_message(
            request,
            Box::new(move |_, _, response, _, _| {
                let _ = send.send(response);
            }),
        );
    });
    if queued.is_err() {
        return failure("503 Service Unavailable", tr!("bridge.the_app_is_closing"));
    }
    match receive.await {
        Ok(InvokeResponse::Ok(InvokeResponseBody::Json(json))) => ("200 OK", "application/json", json.into_bytes()),
        Ok(InvokeResponse::Ok(InvokeResponseBody::Raw(bytes))) => ("200 OK", "application/octet-stream", bytes),
        Ok(InvokeResponse::Err(e)) => ("422 Unprocessable Entity", "application/json", e.0.to_string().into_bytes()),
        Err(_) => failure("500 Internal Server Error", tr!("bridge.no_answer")),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_the_dev_page_gets_in() {
        let head = |host: &str, origin: &str| {
            parse_head(&format!(
                "POST /invoke HTTP/1.1\r\nHost: {host}\r\nOrigin: {origin}\r\nAuthorization: Bearer abc\r\n\r\n"
            ))
            .unwrap()
        };
        assert!(from_page(&head("127.0.0.1:5199", ORIGIN)));
        assert!(!from_page(&head("127.0.0.1:5199", "https://example.com")));
        assert!(!from_page(&head("evil.example:5199", ORIGIN)));
        assert!(same_token(&head("", "").token, "abc"));
        assert!(!same_token("abd", "abc") && !same_token("", "abc"));
    }
}
