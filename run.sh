#!/usr/bin/env bash
# Produce one episode end to end (after script.json and scenes.js exist).
# usage: ./run.sh episodes/<slug> [tts|scenes|words]
#   tts    : calls ElevenLabs (needs ELEVENLABS_API_KEY + voice id), exact timing
#   scenes : you put audio/scene1.mp3.. in place yourself
#   words  : audio/full.mp3 in place; Scribe words are fetched if audio/words.json is missing
set -euo pipefail
cd "$(dirname "$0")"
ep=${1:?usage: ./run.sh episodes/<slug> [tts|scenes|words]}; ep=${ep%/}
mode=${2:-$(python3 -c "import json;print(json.load(open('$ep/script.json')).get('audio',{}).get('mode','tts'))")}
[ -d node_modules/playwright-core ] || npm install --silent
echo "== 1/6 audio ($mode)"
if [ "$mode" = "tts" ]; then python3 tools/tts_elevenlabs.py "$ep"; fi
if [ "$mode" = "words" ] && [ ! -f "$ep/audio/words.json" ]; then python3 tools/scribe.py "$ep/audio/full.mp3" "$ep/audio/words.json"; fi
echo "== 2/6 timings"; python3 tools/make_data.py "$ep" --mode "$mode"
echo "== 3/6 build";   python3 engine/build.py "$ep"
echo "== 4/6 preview"; rm -rf "$ep/prev"; node engine/preview.js "$ep"; python3 tools/contact_sheet.py "$ep"
if [ "${PREVIEW_ONLY:-0}" = "1" ]; then echo "preview only: open $ep/prev/sheet_*.jpg, fix scenes.js, rerun"; exit 0; fi
echo "== 5/6 render"; rm -rf "$ep/frames"; mkdir -p "$ep/frames"
node engine/render.js "$ep" 0 2 & node engine/render.js "$ep" 1 2 & wait
echo "== 6/6 encode";  tools/encode.sh "$ep"
echo "DONE -> $ep/out/"
