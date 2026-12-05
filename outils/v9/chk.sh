#!/bin/bash
# Construit index.html puis vérifie la syntaxe du script
D=$(cd "$(dirname "$0")" && pwd)
python3 "$D/build.py" || exit 1
awk '/<script>/{f=1;next}/<\/script>/{f=0}f' "$D/../../index.html" > "$D/../tests/out/chk.js" && node --check "$D/../tests/out/chk.js" && echo "SYNTAXE OK"
