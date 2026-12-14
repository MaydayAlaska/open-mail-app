//! Prova di un server MCP: inizializzazione ed elenco dei tool, via stdio o HTTP.
//! Sta nel backend perché la pagina non può contattare la rete né avviare programmi da sola.

use std::io::{BufRead, BufReader, Read, Write};
use std::process::{Command, Stdio};
use std::time::{Duration, Instant};

use serde::Serialize;
use serde_json::{json, Value};
use tauri::AppHandle;
use tauri_plugin_dialog::{DialogExt, MessageDialogButtons, MessageDialogKind};

const PROTOCOL: &str = "2025-06-18";
const MAX_RESPONSE: usize = 1 << 20;
/// Al primo avvio `npx` e simili devono prima scaricare il programma.
const TIMEOUT: Duration = Duration::from_secs(60);

#[derive(Serialize, Debug, PartialEq)]
pub struct Tool {
    name: String,
    description: Option<String>,
}

fn initialize() -> Value {
    json!({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
        "protocolVersion": PROTOCOL, "capabilities": {},
        "clientInfo": {"name": "open-mail-app", "version": env!("CARGO_PKG_VERSION")}
    }})
}

fn initialized() -> Value {
    json!({"jsonrpc": "2.0", "method": "notifications/initialized"})
}

fn list_tools() -> Value {
    json!({"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}})
}

/// La risposta alla richiesta `id`; `None` se il messaggio è altro, errore se il server rifiuta.
fn answer(message: &str, id: u64) -> Option<Result<Value, String>> {
    let message: Value = serde_json::from_str(message).ok()?;
    if message["id"] != id || message.get("method").is_some() {
        return None;
    }
    if let Some(error) = message.get("error") {
        let text = error["message"].as_str().unwrap_or("errore senza descrizione");
        return Some(Err(format!("Il server MCP ha risposto con un errore: {text}")));
    }
    Some(message.get("result").cloned().ok_or_else(|| "Risposta MCP senza risultato.".to_string()))
}

fn tools(result: Value) -> Result<Vec<Tool>, String> {
    let list = result["tools"].as_array().ok_or("Il server MCP non ha dato un elenco di tool.")?;
    Ok(list
        .iter()
        .filter_map(|t| {
            Some(Tool { name: t["name"].as_str()?.into(), description: t["description"].as_str().map(Into::into) })
        })
        .collect())
}

/// Divide gli argomenti agli spazi, tenendo insieme ciò che è tra virgolette.
fn split_args(line: &str) -> Result<Vec<String>, String> {
    let mut args = Vec::new();
    let mut current: Option<String> = None;
    let mut quote = None;
    for c in line.chars() {
        match quote {
            Some(q) if c == q => quote = None,
            Some(_) => current.get_or_insert_with(String::new).push(c),
            None if c == '"' || c == '\'' => {
                quote = Some(c);
                current.get_or_insert_with(String::new);
            }
            None if c.is_whitespace() => args.extend(current.take()),
            None => current.get_or_insert_with(String::new).push(c),
        }
    }
    if quote.is_some() {
        return Err("Negli argomenti manca la virgoletta di chiusura.".into());
    }
    args.extend(current);
    Ok(args)
}

/// Il comando come va mostrato: niente che possa nasconderne una parte nella finestra.
fn command_line(command: &str, args: &[String]) -> Result<String, String> {
    let shown = |a: &String| {
        if a.is_empty() || a.contains(char::is_whitespace) { format!("\"{a}\"") } else { a.clone() }
    };
    let line = std::iter::once(command.to_string()).chain(args.iter().map(shown)).collect::<Vec<_>>().join(" ");
    if line.chars().any(|c| c.is_control() || crate::is_invisible(c)) || line.chars().count() > 400 {
        return Err("Il comando è troppo lungo o contiene caratteri non ammessi.".into());
    }
    Ok(line)
}

fn stdio(command: &str, args: &[String]) -> Result<Vec<Tool>, String> {
    let mut child = Command::new(command)
        .args(args)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|e| format!("Impossibile avviare '{command}': {e}"))?;
    let result = talk(&mut child);
    let _ = child.kill();
    let _ = child.wait();
    result
}

fn talk(child: &mut std::process::Child) -> Result<Vec<Tool>, String> {
    let mut stdin = child.stdin.take().ok_or("Stdin non disponibile.")?;
    let stdout = child.stdout.take().ok_or("Stdout non disponibile.")?;
    // In un thread, con una scadenza: un programma muto non deve bloccare l'app.
    let (sender, receiver) = std::sync::mpsc::channel();
    std::thread::spawn(move || {
        for line in BufReader::new(stdout.take(MAX_RESPONSE as u64)).lines() {
            let Ok(line) = line else { break };
            if sender.send(line).is_err() {
                break;
            }
        }
    });
    let deadline = Instant::now() + TIMEOUT;
    let wait = |id: u64| loop {
        let line = receiver
            .recv_timeout(deadline.saturating_duration_since(Instant::now()))
            .map_err(|_| "Il server MCP non ha risposto.".to_string())?;
        if let Some(found) = answer(&line, id) {
            return found;
        }
    };
    let mut send = |message: Value| {
        writeln!(stdin, "{message}").and_then(|_| stdin.flush()).map_err(|e| format!("Il server MCP si è chiuso: {e}"))
    };
    send(initialize())?;
    wait(1)?;
    send(initialized())?;
    send(list_tools())?;
    tools(wait(2)?)
}

/// Vero per gli indirizzi di questo computer.
fn is_local(url: &reqwest::Url) -> bool {
    matches!(url.host_str(), Some("localhost" | "127.0.0.1" | "[::1]"))
}

fn endpoint(text: &str) -> Result<reqwest::Url, String> {
    let url = reqwest::Url::parse(text.trim()).map_err(|_| "Indirizzo MCP non valido.".to_string())?;
    match url.scheme() {
        "https" => Ok(url),
        "http" if is_local(&url) => Ok(url),
        _ => Err("Serve un indirizzo https://, oppure http:// solo per questo computer.".into()),
    }
}

/// Il messaggio alla richiesta `id` dentro un flusso di eventi già ricevuto per righe intere.
fn event_answer(body: &str, id: u64) -> Option<Result<Value, String>> {
    let complete = &body[..body.rfind('\n')?];
    complete.lines().filter_map(|l| l.strip_prefix("data:")).find_map(|data| answer(data.trim(), id))
}

async fn post(
    client: &reqwest::Client,
    url: &reqwest::Url,
    session: &Option<String>,
    message: Value,
) -> Result<reqwest::Response, String> {
    let mut request = client
        .post(url.clone())
        .header("Accept", "application/json, text/event-stream")
        .header("MCP-Protocol-Version", PROTOCOL)
        .json(&message);
    if let Some(id) = session {
        request = request.header("Mcp-Session-Id", id);
    }
    let response = request.send().await.map_err(|e| format!("Server MCP non raggiungibile: {e}"))?;
    if !response.status().is_success() {
        return Err(format!("Il server MCP ha risposto {}.", response.status()));
    }
    Ok(response)
}

/// La risposta può essere un JSON o un flusso di eventi, che il server può lasciare aperto.
async fn read_answer(mut response: reqwest::Response, id: u64) -> Result<Value, String> {
    let events = response
        .headers()
        .get("content-type")
        .and_then(|v| v.to_str().ok())
        .is_some_and(|v| v.starts_with("text/event-stream"));
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|e| format!("Risposta MCP interrotta: {e}"))? {
        body.extend_from_slice(&chunk);
        if body.len() > MAX_RESPONSE {
            return Err("La risposta del server MCP è troppo grande.".into());
        }
        if events {
            if let Some(found) = event_answer(&String::from_utf8_lossy(&body), id) {
                return found;
            }
        }
    }
    let text = String::from_utf8_lossy(&body);
    let found = if events { event_answer(&format!("{text}\n"), id) } else { answer(&text, id) };
    found.unwrap_or_else(|| Err("Risposta MCP non riconosciuta.".into()))
}

async fn http(url: reqwest::Url) -> Result<Vec<Tool>, String> {
    // Niente reindirizzamenti: porterebbero altrove senza che l'utente lo sappia.
    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .timeout(TIMEOUT)
        .build()
        .map_err(|e| e.to_string())?;
    let response = post(&client, &url, &None, initialize()).await?;
    let session = response.headers().get("mcp-session-id").and_then(|v| v.to_str().ok()).map(str::to_string);
    read_answer(response, 1).await?;
    post(&client, &url, &session, initialized()).await?;
    tools(read_answer(post(&client, &url, &session, list_tools()).await?, 2).await?)
}

/// Chiede conferma con una finestra di sistema, che uno script nella pagina non può premere.
async fn confirm(app: AppHandle, title: &'static str, message: String) -> Result<(), String> {
    let allowed = tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .message(message)
            .title(title)
            .kind(MessageDialogKind::Warning)
            .buttons(MessageDialogButtons::OkCancelCustom("Continua".into(), "Annulla".into()))
            .blocking_show()
    })
    .await
    .map_err(|e| e.to_string())?;
    if allowed {
        Ok(())
    } else {
        Err("Operazione annullata.".into())
    }
}

/// Avvia il programma scelto nelle impostazioni e ne elenca i tool.
#[tauri::command]
pub async fn mcp_stdio_tools(app: AppHandle, command: String, args: String) -> Result<Vec<Tool>, String> {
    let args = split_args(&args)?;
    let line = command_line(&command, &args)?;
    let message = format!("Mail sta per eseguire questo programma con i tuoi permessi:\n\n{line}");
    confirm(app, "Eseguire il server MCP?", message).await?;
    tauri::async_runtime::spawn_blocking(move || stdio(&command, &args)).await.map_err(|e| e.to_string())?
}

/// Contatta un server HTTP e ne elenca i tool. Fuori da questo computer si chiede conferma.
#[tauri::command]
pub async fn mcp_http_tools(app: AppHandle, url: String) -> Result<Vec<Tool>, String> {
    let url = endpoint(&url)?;
    if !is_local(&url) {
        let shown: String = url.as_str().chars().take(300).collect();
        confirm(app, "Contattare il server MCP?", format!("Mail sta per collegarsi a:\n\n{shown}")).await?;
    }
    http(url).await
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn quoted_arguments_stay_together() {
        assert_eq!(split_args(r#"-y pkg "/tmp/la mia" --x='a b' """#).unwrap(), ["-y", "pkg", "/tmp/la mia", "--x=a b", ""]);
        assert!(split_args("\"aperta").is_err());
    }

    #[test]
    fn commands_are_shown_whole() {
        assert_eq!(command_line("npx", &["a b".into()]).unwrap(), "npx \"a b\"");
        assert!(command_line("sh", &["a\nb".into()]).is_err());
        assert!(command_line("sh", &["\u{202E}x".into()]).is_err());
        assert!(command_line("sh", &["x".repeat(500)]).is_err());
    }

    #[test]
    fn only_this_computer_may_be_reached_without_tls() {
        assert!(endpoint("http://localhost:3100/mcp").is_ok() && endpoint("https://esempio.it/mcp").is_ok());
        assert!(endpoint("http://esempio.it/mcp").is_err() && endpoint("file:///etc/passwd").is_err());
    }

    /// Un server severo: rifiuta l'elenco se l'inizializzazione non è completa.
    #[cfg(unix)]
    #[test]
    fn stdio_completes_the_handshake_without_waiting_for_the_program_to_end() {
        let script = r#"read a; echo avviso; echo '{"jsonrpc":"2.0","id":1,"result":{}}'
read b; case "$b" in *notifications/initialized*) ;; *) exit 1;; esac
read c; echo '{"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"cerca"}]}}'; exec sleep 30"#;
        let started = Instant::now();
        let found = stdio("sh", &["-c".into(), script.into()]).unwrap();
        assert_eq!(found, [Tool { name: "cerca".into(), description: None }]);
        assert!(started.elapsed() < Duration::from_secs(5));
    }

    #[cfg(unix)]
    #[test]
    fn a_server_error_is_not_a_success() {
        let script = r#"read a; echo '{"jsonrpc":"2.0","id":1,"error":{"code":-1,"message":"no"}}'"#;
        assert!(stdio("sh", &["-c".into(), script.into()]).unwrap_err().ends_with(": no"));
    }

    #[test]
    fn http_keeps_the_session_and_reads_event_streams() {
        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let url = format!("http://127.0.0.1:{}/mcp", listener.local_addr().unwrap().port());
        let server = std::thread::spawn(move || {
            let replies = [
                "200 OK\r\nContent-Type: application/json\r\nMcp-Session-Id: s1\r\n\r\n{\"id\":1,\"result\":{}}",
                "202 Accepted\r\n\r\n",
                "200 OK\r\nContent-Type: text/event-stream\r\n\r\nevent: message\r\ndata: {\"id\":2,\"result\":{\"tools\":[{\"name\":\"a\"}]}}\r\n\r\n",
            ];
            let mut requests = Vec::new();
            for reply in replies {
                let (mut stream, _) = listener.accept().unwrap();
                let mut request = Vec::new();
                let mut chunk = [0u8; 4096];
                // Il corpo è un oggetto JSON: la richiesta è completa quando si chiude.
                while !request.ends_with(b"}") {
                    let n = stream.read(&mut chunk).unwrap();
                    assert!(n > 0);
                    request.extend_from_slice(&chunk[..n]);
                }
                requests.push(String::from_utf8(request).unwrap().to_lowercase());
                let (head, body) = reply.split_once("\r\n\r\n").unwrap();
                let full = format!("HTTP/1.1 {head}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}", body.len());
                stream.write_all(full.as_bytes()).unwrap();
            }
            requests
        });
        let found = tauri::async_runtime::block_on(http(endpoint(&url).unwrap())).unwrap();
        assert_eq!(found, [Tool { name: "a".into(), description: None }]);
        let requests = server.join().unwrap();
        assert!(requests[0].contains("text/event-stream") && !requests[0].contains("mcp-session-id: s1"));
        assert!(requests[1].contains("mcp-session-id: s1") && requests[2].contains("mcp-session-id: s1"));
    }
}
