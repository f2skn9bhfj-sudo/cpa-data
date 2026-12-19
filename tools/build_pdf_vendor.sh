#!/usr/bin/env bash
# build_pdf_vendor.sh — (re)construit vendor/pdf/ : générateur de PDF côté navigateur
# utilisé par js/pdf_maker.js (boutons « 📄 PDF » des fiches, export groupé, Audit).
#   - pdfmake (mise en page + écriture du PDF)
#   - html-to-pdfmake (HTML des fiches → structure pdfmake)
#   - DejaVu Sans normal + gras, réduites aux plages Unicode utiles (accents, flèches,
#     symboles mathématiques, ①②③, ✓ ✗ ⚠, filets…), encodées dans vfs_dejavu.js.
# Roboto (police livrée avec pdfmake) n'a ni « → » ni « ① » ni « ✓ » : d'où DejaVu.
#
# Usage (racine du dépôt) : bash tools/build_pdf_vendor.sh [dossier des polices DejaVu]
# Prérequis : npm, python3 + fonttools (pyftsubset).
set -euo pipefail

PDFMAKE=0.2.15
HTML2PDFMAKE=2.5.13
FONTS_DIR="${1:-/usr/share/fonts/truetype/dejavu}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/vendor/pdf"
WORK="$(mktemp -d)"
trap 'rm -rf -- "$WORK"' EXIT
mkdir -p "$OUT"

cd "$WORK"
npm pack --silent "pdfmake@$PDFMAKE" "html-to-pdfmake@$HTML2PDFMAKE" >/dev/null
mkdir pm h2p
tar -xzf "pdfmake-$PDFMAKE.tgz" -C pm
tar -xzf "html-to-pdfmake-$HTML2PDFMAKE.tgz" -C h2p

# Bibliothèques (sans le commentaire de source map : pas de requête inutile)
grep -v '^//# sourceMappingURL=' pm/package/build/pdfmake.min.js > "$OUT/pdfmake.min.js"
cp h2p/package/browser.js "$OUT/html-to-pdfmake.js"
cp pm/package/LICENSE "$OUT/LICENSE-pdfmake.txt"
cp h2p/package/LICENSE "$OUT/LICENSE-html-to-pdfmake.txt"

# Polices réduites
RANGES="U+0020-007E,U+00A0-024F,U+02B0-02FF,U+0391-03C9,U+1D00-1DBF,U+2000-206F,U+20A0-20CF,U+2100-218F,U+2190-23FF,U+2460-24FF,U+2500-27BF,U+FFFD"
for f in DejaVuSans DejaVuSans-Bold; do
  pyftsubset "$FONTS_DIR/$f.ttf" --unicodes="$RANGES" --layout-features='kern,liga' \
    --no-hinting --desubroutinize --output-file="$WORK/$f.ttf"
done
cp "$FONTS_DIR/../../../doc/fonts-dejavu-core/copyright" "$OUT/LICENSE-DejaVu.txt" 2>/dev/null \
  || echo "DejaVu fonts — Bitstream Vera Fonts Copyright + Arev Fonts Copyright (licence libre). https://dejavu-fonts.github.io/License.html" > "$OUT/LICENSE-DejaVu.txt"

python3 - "$WORK" "$OUT/vfs_dejavu.js" <<'PY'
import base64, sys
work, out = sys.argv[1], sys.argv[2]
files = {name + '.ttf': base64.b64encode(open(f'{work}/{name}.ttf', 'rb').read()).decode()
         for name in ('DejaVuSans', 'DejaVuSans-Bold')}
js = ['/* DejaVu Sans (sous-ensemble) pour pdfmake — généré par tools/build_pdf_vendor.sh */',
      '(function () {', '  var vfs = {']
js += [f'    "{k}": "{v}",' for k, v in files.items()]
js += ['  };',
       '  if (typeof pdfMake === "undefined") return;',
       '  if (pdfMake.addVirtualFileSystem) pdfMake.addVirtualFileSystem(vfs); else pdfMake.vfs = Object.assign(pdfMake.vfs || {}, vfs);',
       '  pdfMake.fonts = Object.assign(pdfMake.fonts || {}, { DejaVu: { normal: "DejaVuSans.ttf", bold: "DejaVuSans-Bold.ttf", italics: "DejaVuSans.ttf", bolditalics: "DejaVuSans-Bold.ttf" } });',
       '})();', '']
open(out, 'w').write('\n'.join(js))
PY

printf 'pdfmake           : %s\nhtml-to-pdfmake   : %s\nDejaVu Sans       : sous-ensemble (%s)\nconstruit par tools/build_pdf_vendor.sh\n' \
  "$PDFMAKE" "$HTML2PDFMAKE" "$RANGES" > "$OUT/VERSIONS.txt"
ls -la "$OUT"
