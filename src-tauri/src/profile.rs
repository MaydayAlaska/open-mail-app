//! Il file del profilo. La pagina può soltanto leggerlo e riscriverlo: il percorso lo decide il
//! backend, così nessuno script può toccare altri file.

use std::path::Path;

use serde_json::{json, Value};
use tauri::{AppHandle, Manager};

const FILE: &str = "profile.json";
/// Il contenuto sta sotto questa chiave, come lo scrivevano le versioni precedenti.
const KEY: &str = "profile";

pub(crate) fn read(dir: &Path) -> Result<Option<Value>, String> {
    let fail = |e: String| tr!("profile.could_not_read_the_profile", e = e);
    let data = match std::fs::read(dir.join(FILE)) {
        Ok(data) => data,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(None),
        Err(e) => return Err(fail(e.to_string())),
    };
    let mut file: Value = serde_json::from_slice(&data).map_err(|e| fail(e.to_string()))?;
    Ok(file.get_mut(KEY).map(Value::take))
}

/// Si scrive accanto e poi si rinomina: un'interruzione non lascia il profilo a metà.
fn write(dir: &Path, profile: Value) -> Result<(), String> {
    let fail = |e: std::io::Error| tr!("profile.could_not_save_the_profile", e = e);
    let data = serde_json::to_vec_pretty(&json!({ KEY: profile })).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(dir).map_err(fail)?;
    let temp = dir.join(format!("{FILE}.tmp"));
    std::fs::write(&temp, data).map_err(fail)?;
    std::fs::rename(temp, dir.join(FILE)).map_err(fail)
}

#[tauri::command]
pub fn profile_load(app: AppHandle) -> Result<Option<Value>, String> {
    read(&app.path().app_data_dir().map_err(|e| e.to_string())?)
}

#[tauri::command]
pub fn profile_save(app: AppHandle, profile: Value) -> Result<(), String> {
    write(&app.path().app_data_dir().map_err(|e| e.to_string())?, profile)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn keeps_the_format_of_earlier_versions() {
        let dir = std::env::temp_dir().join(format!("oma-profile-{}", std::process::id()));
        assert_eq!(read(&dir), Ok(None));
        write(&dir, json!({"settings": {"theme": "dark"}})).unwrap();
        let saved: Value = serde_json::from_slice(&std::fs::read(dir.join(FILE)).unwrap()).unwrap();
        assert_eq!(saved["profile"]["settings"]["theme"], "dark");
        assert_eq!(read(&dir).unwrap(), Some(json!({"settings": {"theme": "dark"}})));
        std::fs::write(dir.join(FILE), "{rotto").unwrap();
        assert!(read(&dir).is_err());
        std::fs::remove_dir_all(dir).unwrap();
    }
}
