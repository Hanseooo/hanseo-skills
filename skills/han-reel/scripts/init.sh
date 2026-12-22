#!/bin/sh
# Start a film project:  sh <skill>/scripts/init.sh videos/<slug> [landscape|portrait|square]
set -e
skill="$(cd "$(dirname "$0")/.." && pwd)"
dest="$1"
size="${2:-landscape}"
[ -n "$dest" ] || { echo "usage: sh init.sh videos/<slug> [landscape|portrait|square]"; exit 1; }
# a folder with files in it may belong to another film or another session
[ -z "$(ls -A "$dest" 2>/dev/null)" ] || { echo "$dest already has files in it. Choose another name."; exit 2; }
for tool in node npx ffmpeg ffprobe; do
  command -v "$tool" >/dev/null || { echo "$tool is not installed"; exit 3; }
done
parent="$(dirname "$dest")"
mkdir -p "$parent"
(cd "$parent" && npx --yes hyperframes init "$(basename "$dest")" --non-interactive --skip-skills --example blank --resolution "$size" >/dev/null)
(cd "$dest" && mkdir -p assets/fonts assets/music assets/sfx docs renders review)
cp "$skill/templates/brief.md" "$skill/templates/sound.json" "$skill/templates/ease.js" "$dest/"
echo "ready: $dest"
df -h "$dest" | awk 'END { print "free disk: " $(NF-2) }'
