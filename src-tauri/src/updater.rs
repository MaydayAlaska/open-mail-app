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

/// Chiave pubblica Ed25519 con cui si firmano le release. La chiave privata sta solo nel segreto
/// `UPDATE_SIGNING_KEY` del workflow di release: chi controlla soltanto GitHub non può firmare.
const UPDATE_PUBLIC_KEY: [u8; 32] = [
    0xac, 0x95, 0x89, 0xa9, 0x1d, 0x65, 0x98, 0xcc, 0x28, 0x17, 0xe8, 0x3f, 0xc3, 0x9a, 0x8f, 0x9c, 0x52, 0xac, 0x5a, 0xd2, 0xe2, 0xb4, 0xbb, 0x99, 0x68, 0x12, 0x45, 0xe3, 0x67, 0x04, 0x8f, 0xce,
];
/// Lunghezza di una firma Ed25519.
const SIGNATURE_LEN: usize = 64;

/// Il testo che si firma: versione, nome e impronta del file, con un prefisso che lo lega a questo
/// uso. La versione è dentro la firma: un file vecchio non si può presentare come nuovo.
fn signed_message(version: &str, name: &str, sha256_hex: &str) -> Vec<u8> {
    format!("open-mail-app-update:v2\n{version}\n{name}\n{}\n", sha256_hex.to_ascii_lowercase()).into_bytes()
}

fn verify_signature(public_key: &[u8], version: &str, name: &str, sha256_hex: &str, signature: &[u8]) -> bool {
    ring::signature::UnparsedPublicKey::new(&ring::signature::ED25519, public_key)
        .verify(&signed_message(version, name, sha256_hex), signature)
        .is_ok()
}

/// Una versione come `0.0.18b` (beta), `v1.2.3` (stabile) o `0.0.18-b` (come in Cargo), ordinabile:
/// a parità di numeri la stabile viene dopo la beta.
fn parse_version(text: &str) -> Option<(u64, u64, u64, u8)> {
    let text = text.trim().trim_start_matches('v').replace('-', "");
    let (numbers, stable) = match text.strip_suffix('b') {
        Some(rest) => (rest.to_string(), 0),
        None => (text, 1),
    };
    let mut parts = numbers.split('.').map(|p| p.parse::<u64>().ok());
    let version = (parts.next()??, parts.next()??, parts.next()??, stable);
    parts.next().is_none().then_some(version)
}

/// Vero se `offered` è una versione leggibile e non più vecchia di quella installata.
fn is_not_older(offered: &str, installed: &str) -> bool {
    match (parse_version(offered), parse_version(installed)) {
        (Some(offered), Some(installed)) => offered >= installed,
        _ => false,
    }
}

#[derive(Deserialize)]
struct Release {
    draft: bool,
    assets: Vec<Asset>,
}

#[derive(Deserialize, Clone)]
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
    /// Il programma installato dal tar.gz con `install.sh`, in `~/.local/bin`.
    Tar(PathBuf),
    Windows,
    /// La cartella `.app`.
    Mac(PathBuf),
}

impl Target {
    /// `None` per deb, rpm e Flatpak: li aggiorna il gestore dei pacchetti o l'utente.
    fn current() -> Option<Self> {
        if cfg!(target_os = "linux") {
            let exe = std::env::current_exe().ok()?;
            return own_appimage(std::env::var_os("APPIMAGE"), std::env::var_os("APPDIR"), &exe)
                .map(Self::AppImage)
                .or_else(|| own_tar_install(std::env::var_os("HOME"), &exe).map(Self::Tar));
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
            Self::Tar(_) if arm => "-linux-arm64.tar.gz",
            Self::Tar(_) => "-linux-x86_64.tar.gz",
            Self::Windows if arm => "_arm64-setup.exe",
            Self::Windows => "_x64-setup.exe",
            Self::Mac(_) if arm => "_aarch64.app.tar.gz",
            Self::Mac(_) => "_x64.app.tar.gz",
        }
    }

    /// Dove scaricare: accanto all'app, così la sostituzione è un semplice cambio di nome.
    fn download_path(&self) -> PathBuf {
        match self {
            Self::AppImage(path) | Self::Tar(path) | Self::Mac(path) => {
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

/// Vale solo per il programma messo lì da `install.sh`: gli altri li aggiorna chi li ha installati.
fn own_tar_install(home: Option<OsString>, exe: &Path) -> Option<PathBuf> {
    let installed = PathBuf::from(home.filter(|h| !h.is_empty())?).join(".local/bin/mail-linux");
    // Dopo la sostituzione Linux indica l'eseguibile in uso come "… (deleted)".
    let running = exe.to_str()?.trim_end_matches(" (deleted)");
    (Path::new(running) == installed).then_some(installed)
}

/// Toglie ciò che un aggiornamento precedente può aver lasciato: download interrotti, cartelle di
/// lavoro e, su Windows, l'installer già usato. Si chiama all'avvio, prima di ogni nuovo download.
pub fn clean_leftovers() {
    if let Some(target) = Target::current() {
        remove_leftovers(&target);
    }
}

fn remove_leftovers(target: &Target) {
    let _ = std::fs::remove_file(target.download_path());
    if let Target::Tar(path) | Target::Mac(path) = target {
        let _ = std::fs::remove_dir_all(path.with_extension("aggiornamento-dir"));
    }
}

#[derive(Clone, Serialize)]
struct Progress {
    percent: u64,
}

async fn find_asset(client: &reqwest::Client, release_id: u64, suffix: &str) -> Result<(Asset, Asset), String> {
    let release: Release = client
        .get(format!("{RELEASES_API}/{release_id}"))
        .send()
        .await
        .and_then(|r| r.error_for_status())
        .map_err(|e| format!("Impossibile contattare GitHub: {e}"))?
        .json()
        .await
        .map_err(|e| format!("Risposta di GitHub non valida: {e}"))?;
    if release.draft {
        return Err("La nuova versione non ha un file per questo computer.".into());
    }
    let official = |a: &&Asset| a.browser_download_url.starts_with(DOWNLOADS);
    let file = release
        .assets
        .iter()
        .filter(official)
        .find(|a| a.name.ends_with(suffix))
        .ok_or("La nuova versione non ha un file per questo computer.")?;
    let signature = release
        .assets
        .iter()
        .filter(official)
        .find(|a| a.name == format!("{}.sig", file.name))
        .ok_or("La nuova versione non è firmata: installazione annullata.")?;
    Ok((file.clone(), signature.clone()))
}

/// Versione e firma di un file: un breve testo `versione\nfirma-in-base64`, scaricato dalla release.
async fn fetch_signature(client: &reqwest::Client, asset: &Asset) -> Result<(String, Vec<u8>), String> {
    let invalid = || "La firma della nuova versione non è valida: installazione annullata.".to_string();
    if asset.size == 0 || asset.size > 512 {
        return Err(invalid());
    }
    let text = client
        .get(&asset.browser_download_url)
        .send()
        .await
        .and_then(|r| r.error_for_status())
        .map_err(|e| format!("Scaricamento della firma non riuscito: {e}"))?
        .text()
        .await
        .map_err(|e| format!("Scaricamento della firma non riuscito: {e}"))?;
    parse_signature_file(&text).ok_or_else(invalid)
}

fn parse_signature_file(text: &str) -> Option<(String, Vec<u8>)> {
    use base64::Engine as _;
    let mut lines = text.lines();
    let version = lines.next()?.trim().to_string();
    let signature = base64::engine::general_purpose::STANDARD.decode(lines.next()?.trim()).ok()?;
    (lines.next().is_none() && signature.len() == SIGNATURE_LEN && parse_version(&version).is_some())
        .then_some((version, signature))
}

async fn download(
    client: &reqwest::Client,
    asset: &Asset,
    to: &Path,
    progress: impl Fn(u64),
) -> Result<String, String> {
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
    let hash = hash.finish();
    if !matches_digest(hash.as_ref(), expected) {
        return Err("Il file scaricato è danneggiato: l’impronta non corrisponde.".into());
    }
    // L'impronta calcolata qui, non quella dichiarata da GitHub, è ciò che la firma deve coprire.
    Ok(hash.as_ref().iter().map(|b| format!("{b:02x}")).collect())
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

/// Anche con un archivio firmato: nessun proprietario imposto dall'archivio.
const TAR_SAFE: [&str; 1] = ["--no-same-owner"];

/// Estrae dal tar.gz il solo programma e lo mette al posto di quello attuale.
fn replace_from_tar(archive: &Path, current: &Path) -> Result<(), String> {
    let error = |e: std::io::Error| format!("Impossibile sostituire {}: {e}", current.display());
    let work = current.with_extension("aggiornamento-dir");
    let _ = std::fs::remove_dir_all(&work);
    std::fs::create_dir(&work).map_err(error)?;
    let result = (|| {
        let unpacked = external::command("tar")
            .args(["-xzf"])
            .arg(archive)
            .args(TAR_SAFE)
            .arg("-C")
            .arg(&work)
            .status()
            .map_err(error)?;
        // Nell'archivio c'è una sola cartella, con dentro il programma.
        let new = std::fs::read_dir(&work)
            .map_err(error)?
            .filter_map(|e| Some(e.ok()?.path().join("mail-linux")))
            .find(|p| p.is_file())
            .filter(|_| unpacked.success())
            .ok_or("L’archivio scaricato non contiene l’app.")?;
        replace_appimage(&new, current)
    })();
    let _ = std::fs::remove_dir_all(&work);
    if result.is_ok() {
        let _ = std::fs::remove_file(archive);
    }
    result
}

/// Scompatta la nuova `.app` in una cartella di lavoro e la scambia con quella attuale.
fn replace_bundle(archive: &Path, bundle: &Path) -> Result<(), String> {
    let error = |e: std::io::Error| format!("Impossibile sostituire {}: {e}", bundle.display());
    let work = bundle.with_extension("aggiornamento-dir");
    let _ = std::fs::remove_dir_all(&work);
    std::fs::create_dir(&work).map_err(error)?;
    let unpacked = external::command("/usr/bin/tar")
        .args(["-xzf"])
        .arg(archive)
        .args(TAR_SAFE)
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
    let (asset, signature) = find_asset(&client, release_id, target.suffix()).await?;
    let (version, signature) = fetch_signature(&client, &signature).await?;
    // Con la versione ancora da confermare con la firma: se è più vecchia si evita il download.
    if !is_not_older(&version, env!("CARGO_PKG_VERSION")) {
        return Err("La versione offerta è più vecchia di quella installata: installazione annullata.".into());
    }
    let file = target.download_path();
    let progress = |percent| {
        let _ = app.emit("update-progress", Progress { percent });
    };
    let installed = match download(&client, &asset, &file, progress).await {
        Err(e) => Err(e),
        // Prima di sostituire l'app: senza una firma valida il file scaricato non si usa.
        Ok(hash) if !verify_signature(&UPDATE_PUBLIC_KEY, &version, &asset.name, &hash, &signature) => {
            Err("La firma della nuova versione non è valida: installazione annullata.".into())
        }
        Ok(_) => match &target {
            Target::AppImage(current) => replace_appimage(&file, current),
            Target::Tar(current) => replace_from_tar(&file, current),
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
        Target::AppImage(path) | Target::Tar(path) | Target::Mac(path) => {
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
    fn only_the_installed_binary_is_replaced() {
        let home = || Some(OsString::from("/home/a"));
        let installed = Some(PathBuf::from("/home/a/.local/bin/mail-linux"));
        assert_eq!(own_tar_install(home(), Path::new("/home/a/.local/bin/mail-linux")), installed);
        assert_eq!(own_tar_install(home(), Path::new("/home/a/.local/bin/mail-linux (deleted)")), installed);
        assert_eq!(own_tar_install(home(), Path::new("/usr/bin/mail-linux")), None);
    }

    #[cfg(unix)]
    #[test]
    fn binary_is_replaced_from_the_archive() {
        let dir = std::env::temp_dir().join(format!("oma-tar-{}", std::process::id()));
        std::fs::create_dir_all(dir.join("pacchetto")).unwrap();
        std::fs::write(dir.join("pacchetto/mail-linux"), "nuova").unwrap();
        let archive = dir.join("a.tar.gz");
        let packed = std::process::Command::new("tar")
            .arg("-czf")
            .arg(&archive)
            .arg("-C")
            .arg(&dir)
            .arg("pacchetto")
            .status()
            .unwrap();
        assert!(packed.success());
        let current = dir.join("mail-linux");
        std::fs::write(&current, "vecchia").unwrap();
        replace_from_tar(&archive, &current).unwrap();
        assert_eq!(std::fs::read_to_string(&current).unwrap(), "nuova");
        assert!(!archive.exists());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn leftovers_are_removed_and_the_app_stays() {
        let dir = std::env::temp_dir().join(format!("oma-leftovers-{}", std::process::id()));
        let current = dir.join("mail-linux");
        let target = Target::Tar(current.clone());
        std::fs::create_dir_all(dir.join("mail-linux.aggiornamento-dir/pacchetto")).unwrap();
        std::fs::write(&current, "app").unwrap();
        std::fs::write(target.download_path(), "parziale").unwrap();
        remove_leftovers(&target);
        assert_eq!(std::fs::read_dir(&dir).unwrap().count(), 1);
        assert!(current.exists());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn signature_covers_version_name_and_hash() {
        use ring::signature::{Ed25519KeyPair, KeyPair};
        let pair = Ed25519KeyPair::from_seed_unchecked(&[7; 32]).unwrap();
        let public = pair.public_key().as_ref();
        let hash = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
        let sig = pair.sign(&signed_message("v0.0.18b", "Mail_amd64.AppImage", hash));
        let ok = |version: &str, name: &str, hash: &str, sig: &[u8]| verify_signature(public, version, name, hash, sig);
        assert!(ok("v0.0.18b", "Mail_amd64.AppImage", hash, sig.as_ref()));
        assert!(ok("v0.0.18b", "Mail_amd64.AppImage", &hash.to_uppercase(), sig.as_ref()));
        // Altra versione, altro nome, altra impronta o firma alterata: tutti rifiutati.
        assert!(!ok("v0.0.19b", "Mail_amd64.AppImage", hash, sig.as_ref()));
        assert!(!ok("v0.0.18b", "Mail_arm64.AppImage", hash, sig.as_ref()));
        assert!(!ok("v0.0.18b", "Mail_amd64.AppImage", &hash.replace('b', "c"), sig.as_ref()));
        let mut bad = sig.as_ref().to_vec();
        bad[0] ^= 1;
        assert!(!ok("v0.0.18b", "Mail_amd64.AppImage", hash, &bad));
        // Un'altra chiave, e la chiave incorporata, non accettano questa firma.
        let other = Ed25519KeyPair::from_seed_unchecked(&[8; 32]).unwrap();
        assert!(!verify_signature(other.public_key().as_ref(), "v0.0.18b", "Mail_amd64.AppImage", hash, sig.as_ref()));
        assert!(!verify_signature(&UPDATE_PUBLIC_KEY, "v0.0.18b", "Mail_amd64.AppImage", hash, sig.as_ref()));
    }

    /// Firma fatta con `openssl pkeyutl -sign -rawin` come nel workflow di release: la chiave
    /// incorporata e il formato del testo firmato devono corrispondere a quelli della CI.
    #[test]
    fn signature_made_by_the_release_workflow_is_accepted() {
        const SIGNATURE: &str = "2b45ca4a1c376f775a8acd697a8ce0b166e368eb4d664d8899cf956312b6483c1faaefceae113e4c6bac1a145fe2223d3d1b41e579461b99e2b71900594f880b";
        let sig: Vec<u8> = (0..SIGNATURE.len()).step_by(2).map(|i| u8::from_str_radix(&SIGNATURE[i..i + 2], 16).unwrap()).collect();
        let hash = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
        assert!(verify_signature(&UPDATE_PUBLIC_KEY, "v0.0.18b", "Mail_amd64.AppImage", hash, &sig));
        // Con un'altra versione la stessa firma non vale: un file vecchio non passa per nuovo.
        assert!(!verify_signature(&UPDATE_PUBLIC_KEY, "v0.0.17b", "Mail_amd64.AppImage", hash, &sig));
        assert!(!verify_signature(&UPDATE_PUBLIC_KEY, "v0.0.18b", "Mail_arm64.AppImage", hash, &sig));
    }

    #[test]
    fn an_older_version_is_refused() {
        // `0.0.18-b` è la versione di Cargo, `v0.0.18b` quella della release.
        assert!(is_not_older("v0.0.18b", "0.0.18-b"));
        assert!(is_not_older("v0.0.19b", "0.0.18-b"));
        assert!(is_not_older("v0.1.0", "0.0.18-b"));
        assert!(is_not_older("v0.0.18", "0.0.18-b"));
        assert!(!is_not_older("v0.0.17b", "0.0.18-b"));
        assert!(!is_not_older("v0.0.9", "0.0.18-b"));
        // La beta di una versione viene prima della stabile della stessa.
        assert!(!is_not_older("v0.0.18b", "0.0.18"));
        for unreadable in ["", "beta", "v1.2", "v1.2.3.4", "v1.x.3", "1.2.3c"] {
            assert!(!is_not_older(unreadable, "0.0.18-b"), "{unreadable}");
        }
    }

    #[test]
    fn signature_file_has_version_then_signature() {
        use base64::Engine as _;
        let b64 = base64::engine::general_purpose::STANDARD.encode([5u8; 64]);
        assert_eq!(parse_signature_file(&format!("v0.0.18b\n{b64}\n")), Some(("v0.0.18b".into(), vec![5u8; 64])));
        for bad in [
            String::new(),
            format!("{b64}\n"),
            format!("beta\n{b64}\n"),
            format!("v0.0.18b\n{b64}\nextra\n"),
            "v0.0.18b\nAAAA\n".to_string(),
        ] {
            assert_eq!(parse_signature_file(&bad), None, "{bad:?}");
        }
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
