//! Installazione degli aggiornamenti: scarica il file della release per questa piattaforma, ne
//! controlla l'impronta SHA-256 pubblicata da GitHub e sostituisce l'app.
//!
//! Dalla pagina arriva solo il numero della release: indirizzi e nomi dei file si leggono qui.

use std::ffi::OsString;
use std::io::Write;
use std::path::{Path, PathBuf};

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Emitter};

use crate::external;

const RELEASES_API: &str = "https://api.github.com/repos/MaydayAlaska/open-mail-app/releases";
const DOWNLOADS: &str = "https://github.com/MaydayAlaska/open-mail-app/releases/download/";

#[derive(Deserialize)]
struct Release {
    draft: bool,
    assets: Vec<Asset>,
}

#[derive(Deserialize)]
struct Asset {
    name: String,
    size: u64,
    digest: Option<String>,
    browser_download_url: String,
}

/// Come è installata l'app: decide quale file serve e come si installa.
enum Target {
    /// Il file AppImage in esecuzione.
    AppImage(PathBuf),
    Windows,
    /// La cartella `.app`.
    Mac(PathBuf),
}

impl Target {
    /// `None` per deb, rpm, Flatpak e tar.gz: li aggiorna il gestore dei pacchetti o l'utente.
    fn current() -> Option<Self> {
        if cfg!(target_os = "linux") {
            let exe = std::env::current_exe().ok()?;
            return own_appimage(std::env::var_os("APPIMAGE"), std::env::var_os("APPDIR"), &exe).map(Self::AppImage);
        }
        if cfg!(windows) {
            return Some(Self::Windows);
        }
        if cfg!(target_os = "macos") {
            let exe = std::env::current_exe().ok()?;
            let bundle = exe.ancestors().find(|p| p.extension().is_some_and(|e| e == "app"))?;
            return Some(Self::Mac(bundle.to_path_buf()));
        }
        None
    }

    /// Fine del nome del file di questa piattaforma tra quelli della release.
    fn suffix(&self) -> &'static str {
        let arm = cfg!(target_arch = "aarch64");
        match self {
            Self::AppImage(_) if arm => "_aarch64.AppImage",
            Self::AppImage(_) => "_amd64.AppImage",
            Self::Windows if arm => "_arm64-setup.exe",
            Self::Windows => "_x64-setup.exe",
            Self::Mac(_) if arm => "_aarch64.app.tar.gz",
            Self::Mac(_) => "_x64.app.tar.gz",
        }
    }

    /// Dove scaricare: accanto all'app, così la sostituzione è un semplice cambio di nome.
    fn download_path(&self) -> PathBuf {
        match self {
            Self::AppImage(path) | Self::Mac(path) => {
                let mut name = path.file_name().unwrap_or_default().to_os_string();
                name.push(".aggiornamento");
                path.with_file_name(name)
            }
            Self::Windows => std::env::temp_dir().join("open-mail-app-setup.exe"),
        }
    }
}

/// Le variabili passano anche ai programmi avviati da un'AppImage: valgono solo se l'eseguibile sta
/// proprio dentro quella cartella, altrimenti si sovrascriverebbe un'altra app.
fn own_appimage(appimage: Option<OsString>, appdir: Option<OsString>, exe: &Path) -> Option<PathBuf> {
    let appdir = appdir.filter(|d| !d.is_empty())?;
    exe.starts_with(appdir).then(|| appimage.map(PathBuf::from))?
}

#[derive(Clone, Serialize)]
struct Progress {
    percent: u64,
}

async fn find_asset(client: &reqwest::Client, release_id: u64, suffix: &str) -> Result<Asset, String> {
    let release: Release = client
        .get(format!("{RELEASES_API}/{release_id}"))
        .send()
        .await
        .and_then(|r| r.error_for_status())
        .map_err(|e| format!("Impossibile contattare GitHub: {e}"))?
        .json()
        .await
        .map_err(|e| format!("Risposta di GitHub non valida: {e}"))?;
    release
        .assets
        .into_iter()
        .filter(|_| !release.draft)
        .find(|a| a.name.ends_with(suffix) && a.browser_download_url.starts_with(DOWNLOADS))
        .ok_or_else(|| "La nuova versione non ha un file per questo computer.".into())
}

async fn download(
    client: &reqwest::Client,
    asset: &Asset,
    to: &Path,
    progress: impl Fn(u64),
) -> Result<(), String> {
    let expected = asset
        .digest
        .as_deref()
        .and_then(|d| d.strip_prefix("sha256:"))
        .ok_or("GitHub non ha pubblicato l’impronta del file: installazione annullata.")?;
    let mut response = client
        .get(&asset.browser_download_url)
        .send()
        .await
        .and_then(|r| r.error_for_status())
        .map_err(|e| format!("Scaricamento non riuscito: {e}"))?;
    let write_error = |e: std::io::Error| format!("Impossibile salvare l’aggiornamento in {}: {e}", to.display());
    let mut file = std::fs::File::create(to).map_err(write_error)?;
    let mut hash = ring::digest::Context::new(&ring::digest::SHA256);
    let (mut received, mut shown) = (0u64, 0u64);
    while let Some(chunk) = response.chunk().await.map_err(|e| format!("Scaricamento interrotto: {e}"))? {
        received += chunk.len() as u64;
        if received > asset.size {
            return Err("Il file scaricato è più grande del previsto.".into());
        }
        hash.update(&chunk);
        file.write_all(&chunk).map_err(write_error)?;
        let percent = received * 100 / asset.size.max(1);
        if percent > shown {
            shown = percent;
            progress(percent);
        }
    }
    file.sync_all().map_err(write_error)?;
    if !matches_digest(hash.finish().as_ref(), expected) {
        return Err("Il file scaricato è danneggiato: l’impronta non corrisponde.".into());
    }
    Ok(())
}

fn matches_digest(hash: &[u8], expected: &str) -> bool {
    let hex: String = hash.iter().map(|b| format!("{b:02x}")).collect();
    hex.eq_ignore_ascii_case(expected)
}

#[cfg(unix)]
fn replace_appimage(downloaded: &Path, current: &Path) -> Result<(), String> {
    use std::os::unix::fs::PermissionsExt;
    std::fs::set_permissions(downloaded, std::fs::Permissions::from_mode(0o755))
        .and_then(|_| std::fs::rename(downloaded, current))
        .map_err(|e| format!("Impossibile sostituire {}: {e}", current.display()))
}

#[cfg(not(unix))]
fn replace_appimage(_: &Path, _: &Path) -> Result<(), String> {
    Err("AppImage non disponibile su questo sistema.".into())
}

/// Scompatta la nuova `.app` in una cartella di lavoro e la scambia con quella attuale.
fn replace_bundle(archive: &Path, bundle: &Path) -> Result<(), String> {
    let error = |e: std::io::Error| format!("Impossibile sostituire {}: {e}", bundle.display());
    let work = bundle.with_extension("aggiornamento-dir");
    let _ = std::fs::remove_dir_all(&work);
    std::fs::create_dir(&work).map_err(error)?;
    let unpacked = external::command("/usr/bin/tar")
        .arg("-xzf")
        .arg(archive)
        .arg("-C")
        .arg(&work)
        .status()
        .map_err(error)?;
    let new = std::fs::read_dir(&work)
        .map_err(error)?
        .filter_map(|e| Some(e.ok()?.path()))
        .find(|p| p.extension().is_some_and(|e| e == "app"))
        .filter(|_| unpacked.success())
        .ok_or("L’archivio scaricato non contiene l’app.")?;
    let old = work.join("precedente");
    std::fs::rename(bundle, &old).map_err(error)?;
    if let Err(e) = std::fs::rename(&new, bundle) {
        let _ = std::fs::rename(&old, bundle);
        return Err(error(e));
    }
    let _ = std::fs::remove_dir_all(&work);
    let _ = std::fs::remove_file(archive);
    Ok(())
}

#[tauri::command]
pub fn update_install_supported() -> bool {
    Target::current().is_some()
}

#[tauri::command]
pub async fn update_install(app: AppHandle, release_id: u64) -> Result<(), String> {
    let target = Target::current().ok_or("Questa installazione non si può aggiornare da sola.")?;
    let client = reqwest::Client::builder()
        .user_agent("open-mail-app")
        .https_only(true)
        .build()
        .map_err(|e| e.to_string())?;
    let asset = find_asset(&client, release_id, target.suffix()).await?;
    let file = target.download_path();
    let progress = |percent| {
        let _ = app.emit("update-progress", Progress { percent });
    };
    let installed = match download(&client, &asset, &file, progress).await {
        Err(e) => Err(e),
        Ok(()) => match &target {
            Target::AppImage(current) => replace_appimage(&file, current),
            Target::Mac(bundle) => replace_bundle(&file, bundle),
            // L'installer parte al riavvio: deve trovare l'app chiusa.
            Target::Windows => Ok(()),
        },
    };
    if installed.is_err() {
        let _ = std::fs::remove_file(&file);
    }
    installed
}

/// Chiude l'app e avvia la versione appena installata (su Windows, l'installer).
#[tauri::command]
pub fn update_restart(app: AppHandle) -> Result<(), String> {
    let target = Target::current().ok_or("Riavvio non disponibile.")?;
    let started = match &target {
        Target::Windows => external::command(target.download_path()).args(["/P", "/R"]).spawn(),
        Target::AppImage(path) | Target::Mac(path) => {
            // Si aspetta la chiusura: finché questa è aperta, la nuova le passerebbe il comando.
            let program = if matches!(target, Target::Mac(_)) { "open -n \"$2\"" } else { "exec \"$2\"" };
            external::command("/bin/sh")
                .arg("-c")
                .arg(format!("while kill -0 \"$1\" 2>/dev/null; do sleep 0.2; done; {program}"))
                .arg("sh")
                .arg(std::process::id().to_string())
                .arg(path)
                .spawn()
        }
    };
    started.map_err(|e| format!("Impossibile riavviare: {e}. Chiudi e riapri Mail."))?;
    app.exit(0);
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn another_appimage_is_left_alone() {
        let var = |v: &str| Some(OsString::from(v));
        let inside = Path::new("/tmp/.mount_Mail/usr/bin/mail-linux");
        let found = own_appimage(var("/a/Mail.AppImage"), var("/tmp/.mount_Mail"), inside);
        assert_eq!(found, Some(PathBuf::from("/a/Mail.AppImage")));
        let system = Path::new("/usr/bin/mail-linux");
        assert_eq!(own_appimage(var("/a/Altro.AppImage"), var("/tmp/.mount_Altro"), system), None);
        assert_eq!(own_appimage(var("/a/Altro.AppImage"), None, system), None);
    }

    #[test]
    fn digest_must_match() {
        let hash = ring::digest::digest(&ring::digest::SHA256, b"abc");
        let expected = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
        assert!(matches_digest(hash.as_ref(), expected));
        assert!(!matches_digest(hash.as_ref(), &expected.replace('b', "c")));
    }

    /// Risponde una volta con `body`, come il server dei file.
    fn serve(body: &'static [u8]) -> String {
        use std::io::Read;
        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let url = format!("http://{}/file", listener.local_addr().unwrap());
        std::thread::spawn(move || {
            let (mut stream, _) = listener.accept().unwrap();
            let _ = stream.read(&mut [0; 1024]);
            write!(stream, "HTTP/1.1 200 OK\r\nContent-Length: {}\r\nConnection: close\r\n\r\n", body.len()).unwrap();
            stream.write_all(body).unwrap();
        });
        url
    }

    #[tokio::test]
    async fn download_saves_only_the_expected_file() {
        const ABC: &str = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
        let to = std::env::temp_dir().join(format!("oma-download-{}", std::process::id()));
        let client = reqwest::Client::builder().no_proxy().build().unwrap();
        for (body, ok) in [(&b"abc"[..], true), (b"abd", false), (b"abcd", false)] {
            let asset = Asset {
                name: "file".into(),
                size: 3,
                digest: Some(format!("sha256:{ABC}")),
                browser_download_url: serve(body),
            };
            let last = std::cell::Cell::new(0);
            let result = download(&client, &asset, &to, |p| last.set(p)).await;
            assert_eq!(result.is_ok(), ok, "{result:?}");
            if ok {
                assert_eq!(std::fs::read(&to).unwrap(), b"abc");
                assert_eq!(last.get(), 100);
            }
        }
        std::fs::remove_file(to).unwrap();
    }

    #[cfg(unix)]
    #[test]
    fn appimage_is_replaced_in_place() {
        use std::os::unix::fs::PermissionsExt;
        let dir = std::env::temp_dir().join(format!("oma-update-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let target = Target::AppImage(dir.join("Mail.AppImage"));
        let current = dir.join("Mail.AppImage");
        std::fs::write(&current, "vecchia").unwrap();
        std::fs::write(target.download_path(), "nuova").unwrap();
        replace_appimage(&target.download_path(), &current).unwrap();
        assert_eq!(std::fs::read_to_string(&current).unwrap(), "nuova");
        assert_eq!(std::fs::metadata(&current).unwrap().permissions().mode() & 0o111, 0o111);
        assert!(!target.download_path().exists());
        std::fs::remove_dir_all(dir).unwrap();
    }
}
