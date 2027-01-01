#!/usr/bin/env bash
# usage: tools/encode.sh <episodeDir>   -> <ep>/out/<slug>.mp4 + thumbnail.png
set -euo pipefail
ep=${1%/}; slug=$(basename "$ep"); mkdir -p "$ep/out"
stale=$(find "$ep/frames" -name '*.jpg' ! -newer "$ep/index.html" | wc -l)
if [ "$stale" != "0" ]; then echo "ERROR: $stale stale frames (older than index.html). Re-render."; exit 1; fi
want=$(python3 -c "import json,math;print(math.ceil(json.load(open('$ep/data.json'))['total']*30))")
have=$(ls "$ep/frames" | wc -l)
if [ "$have" != "$want" ]; then echo "ERROR: frames $have != expected $want"; exit 1; fi
ffmpeg -y -loglevel error -framerate 30 -i "$ep/frames/f%05d.jpg" -i "$ep/voiceover.mp3" \
  -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$ep/out/$slug.mp4"
# thumbnail: frame at thumb_time (default 2.3s = end of cover), override with THUMB_T
t=${THUMB_T:-$(python3 -c "import json;d=json.load(open('$ep/data.json'));print(max(0.1,(d['cover']-0.1) if d['cover']>0 else d['total']*0.25))")}
ffmpeg -y -loglevel error -ss "$t" -i "$ep/out/$slug.mp4" -frames:v 1 "$ep/out/thumbnail.png"
cp "$ep/index.html" "$ep/out/animation-source.html"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$ep/out/$slug.mp4"
