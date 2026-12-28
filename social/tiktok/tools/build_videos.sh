#!/bin/bash
# Builds the 3 vertical videos from Sara's real clips and photos. No sound (music is picked in the app).
# Usage: build_videos.sh <build folder holding text-01..03.png> <repo root>
set -e
B=$1; R=$2; SRC=$R/content/from-sara/fish-tanks-and-shrimp; OUT=$R/social/tiktok/videos
ENC="-r 30 -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -movflags +faststart -an"
# layout: a 4:5 window (576x720 of the 720p clip, scaled 1.5x) over a blurred copy of the same clip
win() { # $1 clip  $2 start  $3 length  $4 crop-x expression  $5 text png  $6 out
ffmpeg -v error -y -ss $2 -t $3 -i "$1" -loop 1 -t $3 -i "$5" -filter_complex "
[0]fps=30,split[a][b];
[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=36,eq=brightness=-0.10:saturation=1.1[bg];
[b]crop=576:720:x='$4':y=0,scale=1080:1350:flags=lanczos,unsharp=5:5:0.5[fg];
[bg][fg]overlay=0:360[v];[v][1]overlay=0:0:shortest=1,format=yuv420p" $ENC "$6"; }
win $SRC/videos/01-tank-full-grown-pan.mp4 1.2 5.1 "max(190\,430-160*t)" $B/text-01.png $OUT/01-the-grown-tank.mp4
win $SRC/videos/04-tank-freshly-planted-shrimp-closeup.mp4 11 8 "352" $B/text-02.png $OUT/02-just-planted.mp4
# video 3: slow push over four photos (frames made by photo_pass.py)
python3 "$(dirname "$0")/photo_pass.py" $SRC/photos $B/v3
ffmpeg -v error -y -framerate 30 -i $B/v3/%04d.jpg -loop 1 -i $B/text-03.png -filter_complex "[0][1]overlay=0:0:shortest=1,format=yuv420p" $ENC $OUT/03-meet-the-shrimp.mp4
