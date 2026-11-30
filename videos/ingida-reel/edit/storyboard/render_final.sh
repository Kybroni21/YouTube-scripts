#!/usr/bin/env bash
# Full-res render with motion blur: 60 fps frames, blend pairs (180-degree shutter), output 30 fps.
set -euo pipefail
OUT="$1"; F="$2"; A="$3"; B="$4"
mkdir -p "$F"
node "$(dirname "$0")/render_frames.js" "$F" 60 "$A" "$B" 1
ffmpeg -v error -y -framerate 60 -start_number $((A*60)) -i "$F/f%05d.jpg" -vf "tmix=frames=2,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 14 -preset medium "$OUT"
rm -f -- "${F:?}"/f*.jpg
