#!/bin/bash
# Planche de captures côte à côte. usage: board.sh sortie.png img1.png img2.png ... (images dans out/)
D=$(cd "$(dirname "$0")" && pwd)/out
OUT=$1;shift
H="<html><body style=\"margin:0;background:#2E2219;display:flex;gap:16px;padding:16px\">"
for f in "$@"; do H="$H<img src=\"file://$D/$f\" style=\"width:390px;height:844px;border-radius:18px\">"; done
echo "$H</body></html>" > "$D/bd.html"
W=$(( $# * 406 + 16 ))
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=$W,876 --force-device-scale-factor=2 --screenshot="$D/bdraw.png" "file://$D/bd.html" >/dev/null 2>&1
sips -Z 1600 "$D/bdraw.png" --out "$D/$OUT" >/dev/null
