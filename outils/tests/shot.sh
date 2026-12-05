#!/bin/bash
# Capture iPhone 390x844. usage: shot.sh sortie.png "requete" [budget_ms] [inject]   (SRC=fichier.html, défaut ../../index.html)
D=$(cd "$(dirname "$0")" && pwd); mkdir -p "$D/out"
INJ=${4:-inject-v.txt}; SRC=${SRC:-$D/../../index.html}
python3 -c "
import sys;s=open(sys.argv[1]).read();i=open(sys.argv[2]).read();open(sys.argv[3],'w').write(s.replace('</body>',i+'</body>'))" "$SRC" "$D/$INJ" "$D/out/test.html"
echo "<html><body style=\"margin:0;background:#000\"><iframe src=\"file://$D/out/test.html?$2\" style=\"border:0;width:390px;height:844px;margin-left:55px;display:block\"></iframe></body></html>" > "$D/out/w.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --autoplay-policy=no-user-gesture-required --window-size=500,844 --force-device-scale-factor=2 --virtual-time-budget=${3:-3000} --screenshot="$D/out/raw.png" "file://$D/out/w.html" >/dev/null 2>&1
sips -c 1688 780 "$D/out/raw.png" --out "$D/out/$1" >/dev/null
