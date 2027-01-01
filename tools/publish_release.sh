#!/usr/bin/env bash
# Upload finished files as a GitHub release (needs gh + GH_TOKEN). Usage: tools/publish_release.sh episodes/<slug>
set -e
EP="$1"; SLUG=$(basename "$EP")
gh release create "ep-$SLUG" --title "$SLUG" --notes "ByteKazi episode $SLUG" "$EP"/out/*.mp4 "$EP"/out/thumbnail.png "$EP"/out/animation-source.html "$EP"/out/fb-post-kit.txt 2>/dev/null \
 || gh release upload "ep-$SLUG" "$EP"/out/* --clobber
echo "release ep-$SLUG ready"
