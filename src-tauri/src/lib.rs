use std::io::{BufRead, BufReader, Write};
use std::process::{Command, Stdio};

#[tauri::command]
fn mcp_stdio_call(
    command: String,
    args: Vec<String>,
    request_json: String,
) -> Result<String, String> {
    let mut child = Command::new(&command)
        .args(&args)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Impossibile avviare '{command}': {e}"))?;

    if let Some(mut stdin) = child.stdin.take() {
        let init = r#"{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"open-mail-app","version":"0.0.2b"}}}"#;
        let _ = writeln!(stdin, "{init}");
        let _ = writeln!(stdin, "{request_json}");
        let _ = stdin.flush();
    }

    let stdout = child
        .stdout
        .take()
        .ok_or_else(|| "Stdout non disponibile".to_string())?;
    let reader = BufReader::new(stdout);
    let mut lines = Vec::new();
    for line in reader.lines().take(4) {
        if let Ok(l) = line {
            if !l.trim().is_empty() {
                lines.push(l);
            }
        }
    }
    let _ = child.kill();

    if lines.is_empty() {
        return Err("Nessuna risposta JSON-RPC ricevuta dal server MCP.".to_string());
    }
    Ok(lines.join("\n"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::new().build())
        .invoke_handler(tauri::generate_handler![mcp_stdio_call])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
