use std::{env, fs, path::PathBuf};

/// Ogni file di una cartella è una lingua: si aggiunge senza toccare il codice.
fn embed(folder: &str, constant: &str) {
    let dir = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join(folder);
    println!("cargo:rerun-if-changed={}", dir.display());
    let mut files: Vec<PathBuf> = fs::read_dir(&dir)
        .expect(folder)
        .map(|entry| entry.expect(folder).path())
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
    let out = PathBuf::from(env::var("OUT_DIR").unwrap()).join(format!("{folder}.rs"));
    fs::write(out, format!("const {constant}: &[(&str, &str)] = &[\n{entries}];\n")).unwrap();
}

/// Gli allegati della demo, una cartella per lingua: `("en/team.jpg", byte)`.
fn embed_demo() {
    let root = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join("../public/demo");
    println!("cargo:rerun-if-changed={}", root.display());
    let mut entries: Vec<String> = Vec::new();
    for folder in fs::read_dir(&root).expect("public/demo/").map(|e| e.expect("public/demo/").path()) {
        if !folder.is_dir() {
            continue;
        }
        for file in fs::read_dir(&folder).expect("public/demo/").map(|e| e.expect("public/demo/").path()) {
            let name = format!(
                "{}/{}",
                folder.file_name().unwrap().to_string_lossy(),
                file.file_name().unwrap().to_string_lossy()
            );
            entries.push(format!("    ({name:?}, include_bytes!({:?})),\n", file.display()));
        }
    }
    entries.sort();
    let out = PathBuf::from(env::var("OUT_DIR").unwrap()).join("demo.rs");
    fs::write(out, format!("const FILES: &[(&str, &[u8])] = &[\n{}];\n", entries.concat())).unwrap();
}

fn main() {
    embed("locales", "LOCALES");
    embed("words", "WORDS");
    embed_demo();
    tauri_build::build()
}
