#!/bin/sh
# Installa Mail per l'utente corrente, con icona e voce nel menu (senza sudo).
set -eu

src=$(cd "$(dirname "$0")" && pwd)
bin="$HOME/.local/bin"
data="${XDG_DATA_HOME:-$HOME/.local/share}"
desktop="$data/applications/mail-linux.desktop"

install -Dm755 "$src/mail-linux" "$bin/mail-linux"
install -Dm644 "$src/mail-linux.png" "$data/icons/hicolor/256x256/apps/mail-linux.png"
mkdir -p "$data/applications"

# Il percorso completo: ~/.local/bin non è nel PATH di tutte le sessioni grafiche.
{
  grep -v '^Exec=' "$src/mail-linux.desktop"
  printf 'Exec="%s/mail-linux" %%u\n' "$bin"
} > "$desktop.tmp"
mv "$desktop.tmp" "$desktop"

# Una cache delle icone già presente non vede la nuova icona finché non viene rigenerata.
touch "$data/icons/hicolor"
if command -v gtk-update-icon-cache >/dev/null 2>&1; then
  gtk-update-icon-cache -f -t -q "$data/icons/hicolor" || true
fi

if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$data/applications" || true
fi

case "${LC_ALL:-${LC_MESSAGES:-${LANG:-}}}" in
  it*) echo "Mail installata. Per rimuoverla:" ;;
  *) echo "Mail installed. To remove it:" ;;
esac
echo "  rm '$bin/mail-linux' '$desktop' '$data/icons/hicolor/256x256/apps/mail-linux.png'"
