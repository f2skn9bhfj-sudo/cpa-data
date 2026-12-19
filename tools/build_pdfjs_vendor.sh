#!/usr/bin/env bash
# build_pdfjs_vendor.sh — (re)construit vendor/pdfjs/ : lecteur PDF (PDF.js, build « legacy »
# pour les Safari iOS un peu anciens) utilisé par js/normes.js pour afficher les PDF que
# l'utilisateur charge lui-même (NA-CH, MSA). Les PDF ne sont JAMAIS dans le dépôt :
# ils restent dans le navigateur (IndexedDB).
#
# Usage (racine du dépôt) : bash tools/build_pdfjs_vendor.sh
# Prérequis : npm.
set -euo pipefail

PDFJS=4.10.38

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/vendor/pdfjs"
WORK="$(mktemp -d)"
trap 'rm -rf -- "$WORK"' EXIT
mkdir -p "$OUT/standard_fonts"

cd "$WORK"
npm pack --silent "pdfjs-dist@$PDFJS" >/dev/null
mkdir p
tar -xzf "pdfjs-dist-$PDFJS.tgz" -C p

# Bibliothèque + worker (sans commentaire de source map)
sed -e '/^\/\/# sourceMappingURL=/d' p/package/legacy/build/pdf.min.mjs > "$OUT/pdf.min.mjs"
sed -e '/^\/\/# sourceMappingURL=/d' p/package/legacy/build/pdf.worker.min.mjs > "$OUT/pdf.worker.min.mjs"
# Polices standard (Helvetica non incorporée dans certains PDF)
cp p/package/standard_fonts/* "$OUT/standard_fonts/"
cp p/package/LICENSE "$OUT/LICENSE"
echo "pdfjs-dist $PDFJS -> $OUT"
ls -la "$OUT"
