#!/bin/sh
# Installa Open Mail App per l'utente corrente, con icona e voce nel menu (senza sudo).
set -eu

src=$(cd "$(dirname "$0")" && pwd)
bin="$HOME/.local/bin"
data="${XDG_DATA_HOME:-$HOME/.local/share}"
desktop="$data/applications/mail-linux.desktop"

install -Dm755 "$src/mail-linux" "$bin/mail-linux"
install -Dm644 "$src/mail-linux.png" "$data/icons/hicolor/256x256/apps/mail-linux.png"
install -Dm644 "$src/mail-linux.desktop" "$desktop"

# Il percorso completo: ~/.local/bin non è nel PATH di tutte le sessioni grafiche.
{
  grep -v '^Exec=' "$src/mail-linux.desktop"
  printf 'Exec="%s/mail-linux" %%u\n' "$bin"
} > "$desktop"

if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$data/applications" || true
fi

echo "Open Mail App installata. Per rimuoverla:"
echo "  rm '$bin/mail-linux' '$desktop' '$data/icons/hicolor/256x256/apps/mail-linux.png'"
