#!/bin/bash
# Iron Curtain 2-min hybrid: cut the cartoon-atlas map renders into the ink film's three MAP placeholder shots.
# Video: hard cuts at the shot times. Audio: the ink film's continuous mix (VO + beds + hits), plus the map SFX
# only inside the map ranges, then loudnorm to -15 LUFS.
#   bash scripts/assemble_ironcurtain.sh films/IronCurtain/render/<ink>.mp4 out/ironcurtain_2min.mp4
set -e
cd "$(dirname "$0")/.."
INK=$1; OUT=${2:-out/ironcurtain_2min.mp4}
A0=36.38 A1=66.03 B0=69.54 B1=89.93 C0=94.42 C1=117.29
MA=36.3 MB=69.5 MC=94.3          # start time of each map render (out/icmap_X.silent.mp4)
INKA=films/IronCurtain/audio/mix.wav; SFX=out/icmap_full.wav
V="fps=30,scale=1920:1080,setsar=1,format=yuv420p"
seg() { echo "[$1:v]trim=start=$2:end=$3,setpts=PTS-STARTPTS,$V[$4];"; }
F="$(seg 0 0 $A0 v0)$(seg 1 $(python3 -c "print($A0-$MA)") $(python3 -c "print($A1-$MA)") v1)$(seg 0 $A1 $B0 v2)"
F+="$(seg 2 $(python3 -c "print($B0-$MB)") $(python3 -c "print($B1-$MB)") v3)$(seg 0 $B1 $C0 v4)"
F+="$(seg 3 $(python3 -c "print($C0-$MC)") $(python3 -c "print($C1-$MC)") v5)$(seg 0 $C1 999 v6)"
F+="[v0][v1][v2][v3][v4][v5][v6]concat=n=7:v=1:a=0[v];"
# map SFX gated to the map ranges (30 ms ramps), ink mix -3 dB under nothing: it already carries the VO
G="between(t,$A0,$A1)+between(t,$B0,$B1)+between(t,$C0,$C1)"
F+="[4:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.71[ia];"
F+="[5:a]aresample=48000,aformat=channel_layouts=stereo,volume='0.5*($G)':eval=frame[sa];"
F+="[ia][sa]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5:LRA=9[a]"
ffmpeg -v error -y -i "$INK" -i out/icmap_A.silent.mp4 -i out/icmap_B.silent.mp4 -i out/icmap_C.silent.mp4 -i "$INKA" -i "$SFX" \
  -filter_complex "$F" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo "wrote $OUT"
