# -*- coding: utf-8 -*-
"""
为新增 3 家券商（腾达证券 tengda、致富证券 chief、贝塔国际证券 beta）渲染 2x Retina 专属品牌图形艺术
"""
import os
import subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")
CACHE_DIR = os.path.join(ROOT, ".cache", "temp")
EDGE_EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
W, H = 720, 300

CARDS = {
    # 腾达证券 GigaMoney：电光青蓝极速腾飞光翼棱镜
    "tengda": """
    <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5fbff"/><stop offset="60%" stop-color="#dff3ff"/><stop offset="100%" stop-color="#bce5ff"/></linearGradient>
        <linearGradient id="td1" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient>
        <linearGradient id="td2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
      </defs>
      <rect width="720" height="300" fill="url(#bg)"/>
      <g transform="translate(405, 18)">
        <polygon points="35,235 165,125 275,28 215,155 110,235" fill="url(#td1)" opacity="0.92"/>
        <polygon points="105,245 215,155 295,78 250,195 165,245" fill="url(#td2)" opacity="0.82"/>
        <polygon points="165,125 275,28 210,72 135,125" fill="#ffffff" opacity="0.45"/>
        <circle cx="268" cy="36" r="14" fill="#38bdf8" opacity="0.55"/>
        <circle cx="268" cy="36" r="6" fill="#ffffff"/>
      </g>
    </svg>""",

    # 致富证券 Chief：香港 45 年老牌翡翠金财富徽章棱镜
    "chief": """
    <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fdf9"/><stop offset="60%" stop-color="#e4f7ec"/><stop offset="100%" stop-color="#f5e7c2"/></linearGradient>
        <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#047857"/><stop offset="100%" stop-color="#064e3b"/></linearGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
      </defs>
      <rect width="720" height="300" fill="url(#bg)"/>
      <g transform="translate(555, 145)">
        <polygon points="0,-108 94,-54 94,54 0,108 -94,54 -94,-54" fill="url(#cg)" opacity="0.88"/>
        <polygon points="0,-108 94,-54 0,0 -94,-54" fill="#10b981" opacity="0.35"/>
        <polygon points="0,-68 58,-34 58,34 0,68 -58,34 -58,-34" fill="none" stroke="url(#gd)" stroke-width="5"/>
        <polygon points="0,-36 32,0 0,36 -32,0" fill="url(#gd)" opacity="0.95"/>
        <circle r="10" fill="#ffffff"/>
      </g>
    </svg>""",

    # 贝塔国际证券 Beta：深邃靛紫蓝几何 β 曲线光带
    "beta": """
    <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8f9ff"/><stop offset="60%" stop-color="#e8ecff"/><stop offset="100%" stop-color="#d5dcff"/></linearGradient>
        <linearGradient id="bt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4338ca"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>
        <linearGradient id="bt2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#4f46e5"/></linearGradient>
      </defs>
      <rect width="720" height="300" fill="url(#bg)"/>
      <g transform="translate(465, 22)">
        <path d="M55,245 L55,48 C55,22 145,22 145,78 C145,112 95,124 80,126 C125,128 175,148 175,192 C175,242 95,250 55,225" fill="none" stroke="url(#bt1)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
        <path d="M85,245 L85,62 C85,42 155,42 155,86 C155,114 115,126 100,128 C140,130 185,150 185,188 C185,226 125,235 85,216" fill="none" stroke="url(#bt2)" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
      </g>
    </svg>""",
}


def main():
    ids = list(CARDS.keys())
    blocks = [f'<div class="card">{CARDS[i]}</div>' for i in ids]
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
      *{{margin:0;padding:0;box-sizing:border-box}}
      body{{width:{W}px;background:#fff}}
      .card{{width:{W}px;height:{H}px;overflow:hidden;display:block}}
      .card svg{{width:{W}px;height:{H}px;display:block}}
    </style></head><body>{"".join(blocks)}</body></html>"""
    hp = os.path.join(CACHE_DIR, "new3_brokers.html")
    pp = os.path.join(CACHE_DIR, "new3_brokers.png")
    with open(hp, "w", encoding="utf-8") as f:
        f.write(html)
    subprocess.run([
        EDGE_EXE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=2", f"--window-size={W},{H * len(ids)}",
        f"--screenshot={pp}", "file:///" + hp.replace("\\", "/")
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    sheet = Image.open(pp).convert("RGB")
    scale = sheet.width / float(W)
    for idx, eid in enumerate(ids):
        crop = sheet.crop((0, int(idx * H * scale), sheet.width, int((idx + 1) * H * scale))).resize((W, H), Image.Resampling.LANCZOS)
        crop.save(os.path.join(OUT_DIR, f"{eid}.jpg"), "JPEG", quality=90, optimize=True)
        print(f"[BANNER-OK] {eid}.jpg")


if __name__ == "__main__":
    main()
