"""Share images (Open Graph) for zegendia.com, one per language.

    python3 scripts/make-og.py      # writes public/images/og/zegendia-{es,en}-v1.jpg

Needs Playwright (Chromium). If the image changes, publish it under a new name (-v2):
social networks cache the old one by URL.
"""
import pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = (ROOT / "src" / "fonts").as_uri()
BRAND = (ROOT / "public" / "images" / "brand").as_uri()
T = {
    "es": dict(h="Lealtad, premios y software para Latinoamérica.", sub="Programas a la medida, entrega de premios en 17 países y software listo para lanzar.", size=64),
    "en": dict(h="Loyalty, rewards and software for Latin America.", sub="Custom programs, reward delivery in 17 countries and launch-ready software.", size=64),
}
HTML = """<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: D; src: url({fonts}/space-grotesk-700.ttf); font-weight: 700; }}
@font-face {{ font-family: B; src: url({fonts}/manrope-400.ttf); font-weight: 400; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ width: 1200px; height: 630px; overflow: hidden; position: relative; color: #fff; font-family: B, sans-serif;
  background: radial-gradient(circle at 8% 0%, rgba(46,99,107,.42), transparent 34%), radial-gradient(circle at 96% 8%, rgba(61,40,76,.55), transparent 30%),
    radial-gradient(circle at 92% 96%, rgba(228,76,68,.26), transparent 30%), radial-gradient(circle at 20% 100%, rgba(84,156,36,.2), transparent 28%), linear-gradient(180deg, #040816, #09182e); }}
.bar {{ position: absolute; left: 0; right: 0; top: 0; height: 8px; background: linear-gradient(90deg, #e44c44, #2e636b, #549c24, #3d284c); }}
.logo {{ position: absolute; left: 76px; top: 66px; height: 62px; }}
h1 {{ position: absolute; left: 76px; top: 188px; width: 940px; font: 700 {size}px/1.04 D; letter-spacing: -0.03em; }}
p {{ position: absolute; left: 76px; top: 412px; width: 760px; font: 400 26px/1.45 B; color: #cbd5e1; }}
.row {{ position: absolute; left: 76px; bottom: 58px; display: flex; align-items: center; gap: 44px; }}
.row img {{ height: 34px; opacity: .95; }} .row img.pp {{ height: 38px; }}
</style>
<div class="bar"></div>
<img class="logo" src="{brand}/zegendia-logo.png">
<h1>{h}</h1><p>{sub}</p>
<div class="row"><img src="{brand}/oh-2.svg"><img class="pp" src="{brand}/puntosplus-logo-white.png"></div>"""

with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
    for lang, t in T.items():
        f = ROOT / "scripts" / "_og.html"; f.write_text(HTML.format(fonts=FONTS, brand=BRAND, **t), encoding="utf-8")
        pg.goto(f.as_uri(), wait_until="networkidle"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(400); f.unlink()
        pg.screenshot(path=str(ROOT / "public" / "images" / "og" / f"zegendia-{lang}-v1.jpg"), type="jpeg", quality=90)
    b.close()
