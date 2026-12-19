#!/bin/sh
cd "$(dirname "$0")" || exit 1
# Port 8000 (Ariane utilise 8001)
PORT=8000
[ -f corpus/liste.json ] || { echo "corpus/liste.json introuvable"; exit 1; }
echo "Serveur lance : http://localhost:$PORT (Ctrl+C pour arreter)"
( sleep 1; command -v open >/dev/null && open http://localhost:$PORT || xdg-open http://localhost:$PORT ) >/dev/null 2>&1 &
python3 -m http.server $PORT
