#!/usr/bin/env bash
# Pubblica la bozza di una release (lo fa il workflow; a mano solo se serve): `scripts/publish-release.sh beta` oppure `... v1.0.0`.
set -euo pipefail
export TAG="${1:?uso: $0 beta|vX.Y.Z}"
repo=MaydayAlaska/open-mail-app

if [[ -n "${RELEASE_ID:-}" ]]; then
  draft="$RELEASE_ID"
else
  draft=$(gh api "repos/$repo/releases" --jq '.[] | select(.draft and .tag_name == env.TAG) | .id' | head -n 1)
fi
[[ -n "$draft" ]] || { echo "Nessuna bozza per $TAG" >&2; exit 1; }
# SHA256SUMS si allega per ultimo: senza, la compilazione non è finita.
# Con --paginate: GitHub elenca 30 file per pagina, e con le firme la bozza ne ha di più.
names=$(gh api --paginate "repos/$repo/releases/$draft/assets" --jq '.[].name')
grep -qx SHA256SUMS <<< "$names" || { echo "La bozza non è completa" >&2; exit 1; }

# GitHub ammette una sola release pubblicata per tag: la beta precedente lascia il posto.
if [[ "$TAG" == beta ]]; then
  for id in $(gh api "repos/$repo/releases" --jq '.[] | select((.draft | not) and .tag_name == "beta") | .id'); do
    gh api --method DELETE "repos/$repo/releases/$id"
  done
fi

gh api --method PATCH "repos/$repo/releases/$draft" -f tag_name="$TAG" -F draft=false --jq '"\(.name): \(.html_url)"'
