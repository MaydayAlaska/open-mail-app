use std::{env, fs, path::PathBuf};

/// Ogni file di `locales/` è una lingua: si aggiunge senza toccare il codice.
fn embed_locales() {
    let dir = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join("locales");
    println!("cargo:rerun-if-changed={}", dir.display());
    let mut files: Vec<PathBuf> = fs::read_dir(&dir)
        .expect("locales/")
        .map(|entry| entry.expect("locales/").path())
        .filter(|path| path.extension().is_some_and(|e| e == "json"))
        .collect();
    files.sort();
    let entries: String = files
        .iter()
        .map(|path| {
            let code = path.file_stem().unwrap().to_string_lossy();
            format!("    ({code:?}, include_str!({:?})),\n", path.display())
        })
        .collect();
    let out = PathBuf::from(env::var("OUT_DIR").unwrap()).join("locales.rs");
    fs::write(out, format!("const LOCALES: &[(&str, &str)] = &[\n{entries}];\n")).unwrap();
}

fn main() {
    embed_locales();
    tauri_build::build()
}
