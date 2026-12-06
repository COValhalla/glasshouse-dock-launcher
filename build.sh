#!/bin/sh
# Packs launcher/ into dist/glasshouse-dock-launcher.zip, for Glasshouse's
# Home tab: Choose your launcher, Custom, Upload a launcher.
# seed.json, if present beside this script, goes in too: the settings the
# launcher starts with when Glasshouse has none saved for it yet.
# NO_SEED=1 leaves it out (for a public release); OUT=path names the zip.
set -e
cd "$(dirname "$0")"
OUT=${OUT:-dist/glasshouse-dock-launcher.zip}
STAGE=$(mktemp -d)
trap 'rm -rf "$STAGE"' EXIT
cp -R launcher/. "$STAGE/"
if [ -z "$NO_SEED" ] && [ -f seed.json ]; then cp seed.json "$STAGE/seed.json"; echo "seed.json packed in"; fi
mkdir -p "$(dirname "$OUT")"
rm -f "$OUT"
( cd "$STAGE" && zip -q -r -X -9 "$OLDPWD/$OUT" . -x '.*' )
ls -l "$OUT" | awk '{printf "%s  %.1f MB\n", $9, $5/1048576}'
unzip -l "$OUT" | tail -1
