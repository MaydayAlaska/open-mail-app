#!/bin/sh
# Prova sync.rs contro fake_imap.py, con un certificato usa e getta.
set -eu
cd "$(dirname "$0")/.."
dir=$(mktemp -d)
pid=
trap 'if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; fi; rm -rf "$dir"' EXIT

openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=CA-di-prova \
  -keyout "$dir/ca.key" -out "$dir/ca.pem" 2>/dev/null
openssl req -newkey rsa:2048 -nodes -subj /CN=localhost \
  -keyout "$dir/key.pem" -out "$dir/req.pem" 2>/dev/null
printf 'subjectAltName=DNS:localhost\nbasicConstraints=CA:FALSE\n' > "$dir/ext"
openssl x509 -req -in "$dir/req.pem" -CA "$dir/ca.pem" -CAkey "$dir/ca.key" -CAcreateserial \
  -days 1 -extfile "$dir/ext" -out "$dir/cert.pem" 2>/dev/null

# Due giri: server moderno, e server senza MOVE né UIDPLUS.
for caps in "MOVE UIDPLUS IDLE" "IDLE"; do
  python3 -I tests/fake_imap.py "$dir/cert.pem" "$dir/key.pem" $caps > "$dir/port" &
  pid=$!
  i=0
  while [ ! -s "$dir/port" ] && [ $i -lt 50 ]; do sleep 0.1; i=$((i + 1)); done
  echo "== capacità: $caps"
  SSL_CERT_FILE="$dir/ca.pem" OMA_IMAP_TEST="localhost:$(cat "$dir/port")" \
    cargo test --quiet live_sync -- --ignored
  kill "$pid"
  pid=
  : > "$dir/port"
done

echo "== OpenPGP"
cargo test --quiet pgp_round_trip -- --ignored

python3 -I tests/fake_pop.py "$dir/cert.pem" "$dir/key.pem" > "$dir/port" &
pid=$!
i=0
while [ ! -s "$dir/port" ] && [ $i -lt 50 ]; do sleep 0.1; i=$((i + 1)); done
echo "== POP3"
SSL_CERT_FILE="$dir/ca.pem" OMA_POP_TEST="localhost:$(cat "$dir/port")" \
  cargo test --quiet live_pop -- --ignored
kill "$pid"
pid=
