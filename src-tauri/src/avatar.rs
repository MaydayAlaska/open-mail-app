//! Foto dei mittenti: dalla rubrica CardDAV o da Gravatar, conservate sul computer.
//!
//! Le scarica solo il backend; la pagina riceve l'immagine come `data:`.

use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime};

use base64::Engine;
use tauri::{AppHandle, Manager};

pub const MAX_PHOTO: usize = 512 * 1024;
/// Dopo, Gravatar si interroga di nuovo, anche per chi non aveva un avatar.
const GRAVATAR_TTL: Duration = Duration::from_secs(7 * 24 * 3600);

#[derive(serde::Deserialize, Clone, Copy, Debug)]
#[serde(rename_all = "lowercase")]
pub enum Source {
    CardDav,
    Gravatar,
}

/// Il tipo si riconosce dai primi byte: si accettano solo JPEG e PNG.
pub fn image_type(bytes: &[u8]) -> Option<&'static str> {
    if bytes.len() > MAX_PHOTO {
        None
    } else if bytes.starts_with(&[0xFF, 0xD8, 0xFF]) {
        Some("image/jpeg")
    } else if bytes.starts_with(b"\x89PNG\r\n\x1a\n") {
        Some("image/png")
    } else {
        None
    }
}

/// L'impronta SHA-256 dell'indirizzo: la chiave di Gravatar e il nome del file.
fn hash(email: &str) -> String {
    let digest = ring::digest::digest(&ring::digest::SHA256, email.trim().to_lowercase().as_bytes());
    digest.as_ref().iter().map(|b| format!("{b:02x}")).collect()
}

fn folder(app: &AppHandle, source: Source) -> Result<PathBuf, String> {
    let base = match source {
        Source::CardDav => app.path().app_data_dir(),
        Source::Gravatar => app.path().app_cache_dir(),
    }
    .map_err(|e| e.to_string())?;
    Ok(base.join("photos").join(match source {
        Source::CardDav => "carddav",
        Source::Gravatar => "gravatar",
    }))
}

fn data_url(bytes: &[u8]) -> Option<String> {
    let kind = image_type(bytes)?;
    Some(format!("data:{kind};base64,{}", base64::engine::general_purpose::STANDARD.encode(bytes)))
}

fn fresh(path: &Path) -> bool {
    path.metadata()
        .and_then(|m| m.modified())
        .is_ok_and(|at| SystemTime::now().duration_since(at).is_ok_and(|age| age < GRAVATAR_TTL))
}

async fn gravatar(dir: &Path, key: &str) -> Option<Vec<u8>> {
    let path = dir.join(key);
    if fresh(&path) {
        return std::fs::read(path).ok();
    }
    let client = reqwest::Client::builder().https_only(true).timeout(Duration::from_secs(15)).build().ok()?;
    let url = format!("https://gravatar.com/avatar/{key}?s=80&d=404&r=g");
    let response = client.get(url).send().await.ok()?;
    let bytes = if response.status() == reqwest::StatusCode::NOT_FOUND {
        Vec::new()
    } else {
        download(response).await?
    };
    std::fs::create_dir_all(dir).ok()?;
    std::fs::write(path, &bytes).ok()?;
    Some(bytes)
}

/// Il corpo di una risposta riuscita, se non supera il limite di una foto.
pub async fn download(mut response: reqwest::Response) -> Option<Vec<u8>> {
    if !response.status().is_success() {
        return None;
    }
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.ok()? {
        body.extend_from_slice(&chunk);
        if body.len() > MAX_PHOTO {
            return None;
        }
    }
    Some(body)
}

/// Sostituisce le foto della rubrica con quelle appena scaricate.
pub fn save_contact_photos(app: &AppHandle, photos: &[(String, Vec<u8>)]) -> Result<(), String> {
    let dir = folder(app, Source::CardDav)?;
    let _ = std::fs::remove_dir_all(&dir);
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    for (email, bytes) in photos.iter().filter(|(_, b)| image_type(b).is_some()) {
        std::fs::write(dir.join(hash(email)), bytes).map_err(|e| e.to_string())?;
    }
    Ok(())
}

/// La prima foto disponibile, nell'ordine delle fonti richieste.
#[tauri::command]
pub async fn sender_photo(app: AppHandle, email: String, sources: Vec<Source>) -> Result<Option<String>, String> {
    let key = hash(&email);
    for source in sources {
        let dir = folder(&app, source)?;
        let bytes = match source {
            Source::CardDav => std::fs::read(dir.join(&key)).ok(),
            Source::Gravatar => gravatar(&dir, &key).await,
        };
        if let Some(url) = bytes.as_deref().and_then(data_url) {
            return Ok(Some(url));
        }
    }
    Ok(None)
}

#[tauri::command]
pub fn clear_photos(app: AppHandle) -> Result<(), String> {
    for source in [Source::CardDav, Source::Gravatar] {
        let _ = std::fs::remove_dir_all(folder(&app, source)?);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hashes_the_normalised_address() {
        assert_eq!(hash(" A@Example.COM "), hash("a@example.com"));
        assert_eq!(hash("a@example.com").len(), 64);
    }

    #[test]
    fn accepts_only_small_images() {
        assert_eq!(image_type(&[0xFF, 0xD8, 0xFF, 0]), Some("image/jpeg"));
        assert_eq!(image_type(b"<svg/>"), None);
        assert_eq!(image_type(b""), None);
        assert_eq!(image_type(&[0xFF; MAX_PHOTO + 1]), None);
    }
}
