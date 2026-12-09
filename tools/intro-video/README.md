# Video de introducción de Zegendia («tres caminos»)

Fuente del video del inicio (`public/videos/zegendia/v1`). Cuatro versiones: español e inglés, horizontal (1920×1080) y vertical (1080×1920).

- `index.html`: las 7 escenas, dibujadas en HTML. `window.seek(t)` pinta el segundo `t`.
- `mk.py <idioma> tim | shots <h|v> t… | render <h|v> [escenas]`: tiempos desde la voz, cuadros sueltos para revisar y render (un archivo por escena; después se unen y se mezcla el sonido). Necesita Python con Playwright y ffmpeg. Crea antes las carpetas `out/` y `seg/`.
- `voz/`: una toma por escena (`es1.mp3`…`en7.mp3`) y `music.mp3`. Voz Holden (ElevenLabs v4 en Higgsfield); el español se graba con `[neutral Latin American Spanish accent]` al inicio del texto. `script.json` tiene lo que dice cada toma.
- `CUES` en `mk.py`: el segundo de cada toma en que empieza cada frase; si se regraba una toma hay que medirlos otra vez (`ffmpeg -af silencedetect`).
- `clips.sh`: recorta las pantallas de PuntosPlus y Oh My Rewards de sus videos publicados y las deja en `clips/` (no se guardan en el repo).
- Versión para la web: 720p, `-crf 25`, y la portada es el cuadro final de la escena 2.

No renderizar horizontal y vertical del mismo idioma a la vez: comparten el archivo de la mezcla de sonido.

Reglas del guion: sin personas del equipo a cámara ni nombres propios; se dice «proveemos y entregamos», nunca «compramos»; las cifras (4,000+ premios, 17 países, 20+ años, 500+ empresas) son las del sitio al 9-dic-2026.
