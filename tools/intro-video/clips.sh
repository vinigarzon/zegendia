#!/bin/bash
# Recortes de pantallas de producto (no van al repo: pesan 76 MB). Salen de los videos de
# PuntosPlus y Oh My Rewards ya publicados; pasa sus rutas:
#   ./clips.sh intro-es-v.mp4 omr-es-v-v2.mp4 omr-en-v-v2.mp4     (los tres en 1080x1920)
set -e
PP="$1"; OES="$2"; OEN="$3"
ex() { mkdir -p "clips/$1"; ffmpeg -v error -y -ss "$3" -t "$4" -i "$2" -vf "crop=$5,fps=30" -q:v 3 "clips/$1/%04d.jpg"; }
ex ppdiag   "$PP"  14.0  5.2 832:990:124:774    # diagnóstico -> «Tu programa está listo»
ex ppportal "$PP"  33.6  4.9 752:1040:164:614   # portal del participante: puntos y código de canje
ex omcat-es "$OES" 12.75 6.1 960:975:60:720     # catálogo con precios
ex omway-es "$OES" 19.5  8.0 1000:885:56:905    # pedido y guía hasta «Entregado»
ex omcat-en "$OEN" 12.1  6.2 960:975:60:767
ex omway-en "$OEN" 19.0  6.6 1000:885:56:813
