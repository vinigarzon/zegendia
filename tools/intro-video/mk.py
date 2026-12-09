#!/usr/bin/env python3
"""Video de introducción de Zegendia (tres caminos).
  mk.py <lang> tim               tiempos de cada escena desde la voz -> tim-<lang>.json
  mk.py <lang> shots <fmt> t...  cuadros sueltos para revisar -> out/shot-<lang>-<fmt>-<t>.jpg
  mk.py <lang> render <fmt> [escenas]  un archivo por escena, se unen y se mezcla el sonido
fmt: h (1920x1080) o v (1080x1920). Una toma de voz por escena en voz/<lang><n>.mp3.
"""
import json, os, re, subprocess, sys, concurrent.futures as cf
from pathlib import Path
ROOT = Path(__file__).parent
FPS = 30
SIZE = {"h": (1920, 1080), "v": (1080, 1920)}
LEAD, TAIL, HOLD, XF = 0.45, 0.55, 2.6, 0.3   # antes de la voz, después, cierre, fundido entre escenas
N = 7
# Momentos de cada toma, en segundos desde que empieza la voz: k = tras la primera palabra, c = segunda frase, d y g = frases siguientes.
CUES = {
 "es": [{"c":1.71},{"c":1.4},{"k":0.87,"c":3.39,"d":5.50},{"k":0.91,"c":2.04,"d":4.3,"g":5.9},{"k":0.95,"c":2.52,"d":3.86},{"c":2.48,"d":4.50},{"k":1.33,"c":2.81}],
 "en": [{"c":2.45},{"c":1.18},{"k":1.01,"c":3.87,"d":6.0},{"k":0.91,"c":2.30,"d":4.9,"g":6.31},{"k":0.93,"c":2.58,"d":4.06},{"c":2.88,"d":4.97},{"k":1.37,"c":2.94}],
}

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]).strip())

def pause(p):
    """El final de la pausa interna más larga de la toma (para cuadrar la segunda frase)."""
    out = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(p), "-af", "silencedetect=noise=-34dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
    d = dur(p); best = None
    for s, e in zip(re.findall(r"silence_start: ([\d.]+)", out), re.findall(r"silence_end: ([\d.]+)", out)):
        s, e = float(s), float(e)
        if s < 0.5 or e > d - 0.5: continue
        if not best or e - s > best[1] - best[0]: best = (s, e)
    return best[1] if best else d * 0.55

def tim(lang):
    t = 0.0; scenes = []
    for i in range(1, N + 1):
        v = ROOT / "voz" / f"{lang}{i}.mp3"; d = dur(v)
        length = LEAD + d + TAIL + (HOLD if i == N else 0)
        q = CUES[lang][i - 1]
        scenes.append({"s": round(t, 3), "e": round(t + length, 3), "vs": round(t + LEAD, 3), "vd": round(d, 3), **{k: round(LEAD + q.get(k, q["c"]), 3) for k in "kcdg"}})
        t += length
    T = {"scenes": scenes, "end": round(t, 3), "xf": XF}
    (ROOT / f"tim-{lang}.json").write_text(json.dumps(T, indent=1))
    return T

def load(lang):
    p = ROOT / f"tim-{lang}.json"
    return json.loads(p.read_text()) if p.exists() else tim(lang)

def page_for(pw, lang, fmt):
    w, h = SIZE[fmt]
    b = pw.chromium.launch()
    pg = b.new_page(viewport={"width": w, "height": h})
    clips = {d.name: len(list(d.glob("*.jpg"))) for d in (ROOT / "clips").iterdir() if d.is_dir()}
    pg.add_init_script(f"window.TIM={json.dumps(load(lang))};window.LANG='{lang}';window.FMT='{fmt}';window.CLIPS={json.dumps(clips)};")
    pg.goto(f"file://{ROOT}/index.html"); pg.wait_for_function("window.READY===true", timeout=20000)
    return b, pg

def shots(lang, fmt, times):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b, pg = page_for(pw, lang, fmt)
        for t in times:
            pg.evaluate(f"seek({t})"); pg.screenshot(path=str(ROOT / "out" / f"shot-{lang}-{fmt}-{t}.jpg"), type="jpeg", quality=88)
        b.close()

def render_scene(args):
    lang, fmt, i = args
    from playwright.sync_api import sync_playwright
    T = load(lang); sc = T["scenes"][i]
    f0, f1 = round(sc["s"] * FPS), round(sc["e"] * FPS)
    tmp = ROOT / "seg" / f"{lang}-{fmt}-{i+1}.tmp.mp4"; final = ROOT / "seg" / f"{lang}-{fmt}-{i+1}.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                           "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", str(FPS), str(tmp)], stdin=subprocess.PIPE)
    with sync_playwright() as pw:
        b, pg = page_for(pw, lang, fmt)
        for f in range(f0, f1):
            pg.evaluate(f"seek({f / FPS})")
            ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
        b.close()
    ff.stdin.close()
    if ff.wait() != 0: raise SystemExit(f"ffmpeg falló en la escena {i+1}")
    os.replace(tmp, final)
    return i + 1, f1 - f0

def audio(lang):
    T = load(lang); end = T["end"]
    inputs = []; parts = []
    for i, sc in enumerate(T["scenes"]):
        inputs += ["-i", str(ROOT / "voz" / f"{lang}{i+1}.mp3")]
        parts.append(f"[{i}:a]aresample=48000,adelay={int(sc['vs']*1000)}:all=1[v{i}]")
    inputs += ["-i", str(ROOT / "voz" / "music.mp3")]
    last = T["scenes"][-1]["vs"] + T["scenes"][-1]["vd"]
    fc = ";".join(parts) + ";" + "".join(f"[v{i}]" for i in range(N)) + f"amix=inputs={N}:normalize=0:duration=longest,apad=whole_dur={end},loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000,asplit=2[vx][vk];" \
        f"[{N}:a]aresample=48000,atrim=0:{end},volume='if(gt(t,{last+0.2}),0.34,0.15)':eval=frame,afade=t=in:d=0.6,afade=t=out:st={end-1.4}:d=1.4[m];" \
        f"[m][vk]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=450[md];[vx][md]amix=inputs=2:normalize=0,alimiter=limit=0.89,atrim=0:{end}[a]"
    out = ROOT / "out" / f"audio-{lang}.m4a"
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", fc, "-map", "[a]", "-c:a", "aac", "-b:a", "192k", str(out)])
    return out

def render(lang, fmt, only=None):
    idx = [int(x) - 1 for x in only] if only else list(range(N))
    with cf.ProcessPoolExecutor(max_workers=3) as ex:
        for n, frames in ex.map(render_scene, [(lang, fmt, i) for i in idx]): print(f"  escena {n}: {frames} cuadros", flush=True)
    lst = ROOT / "seg" / f"{lang}-{fmt}.txt"
    lst.write_text("".join(f"file '{lang}-{fmt}-{i+1}.mp4'\n" for i in range(N)))
    silent = ROOT / "out" / f"silent-{lang}-{fmt}.mp4"
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(silent)])
    a = audio(lang); final = ROOT / "out" / f"zegendia-{lang}-{fmt}.mp4"
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(a), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "copy", "-movflags", "+faststart", "-shortest", str(final)])
    print(final, round(dur(final), 2), "s")

if __name__ == "__main__":
    lang, cmd = sys.argv[1], sys.argv[2]
    if cmd == "tim": print(json.dumps(tim(lang)))
    elif cmd == "shots": shots(lang, sys.argv[3], [float(x) for x in sys.argv[4:]])
    elif cmd == "render": render(lang, sys.argv[3], sys.argv[4:] or None)
    elif cmd == "audio": print(audio(lang))
