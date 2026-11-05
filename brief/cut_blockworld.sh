#!/bin/zsh
# 디싹 '블록 세계' Blender 영상(126초)에서 2~6장면(15초~1분 48초, 93초)을 잘라 31장 영상으로 넣어요.
# 사용: zsh brief/cut_blockworld.sh [원본 mp4 경로]
set -e
cd "${0:A:h}/.."
SRC="${1:-/Volumes/exDisk/AI-Work/261019_디싹_바이브코딩/보낼자료/만들기/motion_blender/블록세계_바이브코딩.mp4}"
OUT=assets/video/blockworld.mp4
[ -f "$SRC" ] || { echo "원본 영상이 아직 없어요: $SRC"; exit 1; }
# 정확한 구간을 위해 다시 인코딩. 1920×1080 → 1280×720으로 줄여 덱 용량을 가볍게.
ffmpeg -y -v error -ss 15 -i "$SRC" -t 93 -an \
  -vf "scale=1280:720:flags=lanczos,fps=30" \
  -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT"
ffmpeg -y -v error -ss 2 -i "$OUT" -frames:v 1 -q:v 2 assets/video/blockworld.jpg
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height -of default=nw=1 "$OUT"
