//! Avvio di programmi esterni (browser, lettore dei file, l'app stessa dopo un aggiornamento).
//!
//! L'AppImage aggiunge alle variabili d'ambiente le proprie librerie: un programma di sistema che le
//! eredita spesso non parte. Vanno tolte prima di avviarlo.

use std::ffi::{OsStr, OsString};
use std::path::Path;
use std::process::Command;

/// Senza le voci che stanno dentro `appdir`; `None` se non resta niente.
fn outside(value: &OsStr, appdir: &Path) -> Option<OsString> {
    let kept: Vec<_> = std::env::split_paths(value)
        .filter(|p| !p.as_os_str().is_empty() && !p.starts_with(appdir))
        .collect();
    if kept.is_empty() {
        return None;
    }
    std::env::join_paths(kept).ok()
}

/// Un comando con l'ambiente che avrebbe fuori dall'AppImage.
pub fn command(program: impl AsRef<OsStr>) -> Command {
    let mut command = Command::new(program);
    let Some(appdir) = std::env::var_os("APPDIR").filter(|d| !d.is_empty()) else {
        return command;
    };
    let appdir = Path::new(&appdir);
    for (name, value) in std::env::vars_os() {
        let inside = std::env::split_paths(&value).any(|p| p.starts_with(appdir));
        if !inside {
            continue;
        }
        match outside(&value, appdir) {
            Some(rest) => command.env(name, rest),
            None => command.env_remove(name),
        };
    }
    command
}

/// Apre un file o un indirizzo con l'applicazione predefinita.
pub fn open(target: impl AsRef<OsStr>) -> std::io::Result<()> {
    if cfg!(target_os = "linux") && std::env::var_os("APPDIR").is_some() {
        let mut child = command("xdg-open").arg(target).spawn()?;
        // Senza attesa il processo resterebbe zombie.
        std::thread::spawn(move || child.wait());
        return Ok(());
    }
    open::that_detached(target)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn appimage_entries_are_removed() {
        let appdir = Path::new("/tmp/.mount_Mail");
        let path = OsStr::new("/tmp/.mount_Mail/usr/bin/:/usr/bin:/tmp/.mount_Mail/bin");
        assert_eq!(outside(path, appdir), Some(OsString::from("/usr/bin")));
        assert_eq!(outside(OsStr::new("/tmp/.mount_Mail/usr/lib/:"), appdir), None);
    }
}
