#!/bin/bash
# Test de bout en bout : le script injecté écrit ses résultats dans <title>. usage: e2e.sh "requete" [inject] [budget_ms]
D=$(cd "$(dirname "$0")" && pwd); mkdir -p "$D/out"
INJ=${2:-inject-e2e.txt}; SRC=${SRC:-$D/../../index.html}
python3 -c "
import sys;s=open(sys.argv[1]).read();i=open(sys.argv[2]).read();open(sys.argv[3],'w').write(s.replace('</body>',i+'</body>'))" "$SRC" "$D/$INJ" "$D/out/test.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --allow-file-access-from-files ${WS:+--window-size=$WS} --virtual-time-budget=${3:-5000} --dump-dom "file://$D/out/test.html?$1" 2>/dev/null | grep -o '<title>.*</title>'
