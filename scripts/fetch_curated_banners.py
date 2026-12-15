# -*- coding: utf-8 -*-
"""
精选高审美代表性摄影抓取器 v2 (Wikimedia Commons 精准短词 + 3 张已生成的顶级视觉图)
0文字、0手机截图、0杂乱数字，全部采用最具代表性的品牌标志摄影（汇丰铜狮、中银大厦、华尔街铜牛、猛虎、青马大桥、澳门天际线等）
"""
import concurrent.futures
import io
import json
import os
import ssl
import urllib.parse
import urllib.request
from PIL import Image, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")
os.makedirs(OUT_DIR, exist_ok=True)

# 3 张已经生成好的顶级定制视觉图直接接入
PREGENERATED = {
    "cmbwl": r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\cmbwl_banner_1797308016007.jpg",
    "tiger": r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\tiger_1797308014192.jpg",
    "dahsing": r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\dahsing_banner_1797308011651.jpg",
}

# 其余 25 家精准短词（确保 Wikimedia Commons 命中高颜值标志性摄影）
CURATED_SPECS = {
    "hsbc": (["HSBC lion", "HSBC bronze lion"], (185, 25, 40, 0.08)),
    "bochk": (["Bank of China Tower", "Bank of China Tower Hong Kong"], (170, 25, 45, 0.08)),
    "zabank": (["Hong Kong Central glass", "Victoria Harbour emerald"], (0, 196, 125, 0.16)),
    "paobank": (["Hong Kong sunset skyline", "Victoria Harbour sunset"], (240, 125, 30, 0.14)),
    "hangseng": (["Hang Seng Bank Headquarters", "Central Hong Kong skyline"], (0, 150, 95, 0.14)),
    "icbca": (["Two International Finance Centre", "IFC Hong Kong"], (190, 25, 35, 0.10)),
    "ccba": (["China Construction Bank Tower", "Central Hong Kong glass"], (0, 85, 175, 0.14)),
    "sc": (["Standard Chartered Bank Building Hong Kong", "Central Hong Kong"], (0, 145, 130, 0.14)),
    "antbank_mo": (["Grand Lisboa Macau night", "Macau skyline"], (20, 110, 225, 0.12)),
    "antbank": (["Hong Kong night skyline", "Victoria Harbour night"], (22, 119, 255, 0.15)),
    "welab": (["Modern glass architecture blue", "Blue glass facade"], (65, 90, 235, 0.16)),
    "elebank": (["African elephant portrait", "Elephant silhouette"], (105, 75, 210, 0.13)),
    "cncbi": (["Lippo Centre Hong Kong", "Admiralty Hong Kong"], (185, 35, 55, 0.12)),
    "dbs": (["Marina Bay Sands night", "Marina Bay Singapore"], (210, 30, 45, 0.10)),
    "citi": (["Citibank Plaza Hong Kong", "Manhattan glass skyscraper"], (0, 95, 190, 0.15)),
    "usmart": (["Charging Bull Wall Street", "Wall Street Bull"], (15, 115, 240, 0.14)),
    "fosun": (["Lujiazui skyline night", "Shanghai skyline"], (195, 145, 55, 0.12)),
    "longbridge": (["Tsing Ma Bridge", "Tsing Ma Bridge night"], (205, 140, 45, 0.12)),
    "futu": (["Charging Bull", "Bronze bull statue"], (15, 95, 215, 0.13)),
    "valuable": (["International Commerce Centre Hong Kong", "ICC Hong Kong"], (235, 110, 35, 0.13)),
    "ibkr": (["New York Stock Exchange", "Wall Street NYSE"], (180, 30, 45, 0.11)),
    "huatai": (["Exchange Square Hong Kong", "Hong Kong Stock Exchange"], (195, 35, 50, 0.12)),
    "elephantsec": (["Bronze elephant statue", "Elephant golden"], (190, 140, 50, 0.14)),
    "pingansec": (["Ping An Finance Centre", "Ping An International Finance"], (235, 110, 30, 0.13)),
    "victory": (["Victoria Harbour panorama", "Hong Kong Island night"], (25, 70, 165, 0.13)),
}

HEADERS = {
    "User-Agent": "ShorefastFinGuide/1.0 (https://shorefast0829.github.io/hk-fin-guide/; contact@shorefast.local)",
}
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE


def fetch_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=10, context=CTX) as r:
        return json.loads(r.read().decode("utf-8", errors="ignore"))


def fetch_bytes(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=12, context=CTX) as r:
        return r.read(6_000_000)


def search_wikimedia(queries):
    for query in queries:
        q = urllib.parse.quote(query)
        api = (
            f"https://commons.wikimedia.org/w/api.php?action=query&format=json"
            f"&generator=search&gsrnamespace=6&gsrsearch={q}&gsrlimit=12"
            f"&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=800"
        )
        try:
            data = fetch_json(api)
        except Exception:
            continue
        pages = list((data.get("query") or {}).get("pages", {}).values())
        cands = []
        for p in pages:
            title = (p.get("title") or "").lower()
            if any(bad in title for bad in ("logo", "map", "plan", "diagram", "flag", "sign", "poster", "ticket", "stamp", "coin", "banknote", "svg", "pdf", "chart", "interior", "atm", "receipt", "bus", "tram", "taxi", "crowd", "protest", "construction")):
                continue
            infos = p.get("imageinfo") or []
            if not infos:
                continue
            info = infos[0]
            if info.get("mime", "") not in ("image/jpeg", "image/png", "image/webp"):
                continue
            w, h = info.get("width", 0), info.get("height", 0)
            if w < 500 or h < 300:
                continue
            aspect = w / float(h)
            if aspect < 1.0 or aspect > 3.2:
                continue
            thumb = info.get("thumburl") or info.get("url")
            if thumb:
                cands.append((abs(aspect - 1.78), thumb, p.get("title", "")))
        if cands:
            cands.sort(key=lambda x: x[0])
            return cands
    return []


def process_and_save(img_bytes, out_path, tint_rgba=None):
    im = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    w, h = im.size
    target_w, target_h = 680, 300
    target_ratio = target_w / float(target_h)
    cur_ratio = w / float(h)
    if cur_ratio > target_ratio:
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target_ratio)
        top = max(0, int((h - new_h) * 0.30))
        im = im.crop((0, top, w, top + new_h))

    im = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
    if tint_rgba:
        im = ImageEnhance.Color(im).enhance(1.12)
        im = ImageEnhance.Contrast(im).enhance(1.06)
        r, g, b, alpha = tint_rgba
        overlay = Image.new("RGB", (target_w, target_h), (r, g, b))
        im = Image.blend(im, overlay, alpha)
    im.save(out_path, "JPEG", quality=84, optimize=True)
    return os.path.getsize(out_path)


def run_one(eid, spec):
    queries, tint = spec
    out_path = os.path.join(OUT_DIR, f"{eid}.jpg")
    cands = search_wikimedia(queries)
    for _, url, title in cands[:5]:
        try:
            ib = fetch_bytes(url)
            sz = process_and_save(ib, out_path, tint)
            return (eid, True, sz, title)
        except Exception:
            continue
    return (eid, False, 0, "no candidates")


def main():
    ok = 0
    for eid, src_path in PREGENERATED.items():
        if os.path.exists(src_path):
            with open(src_path, "rb") as f:
                sz = process_and_save(f.read(), os.path.join(OUT_DIR, f"{eid}.jpg"), None)
            ok += 1
            print(f"[AI-STUDIO] {eid:12s} ({sz//1024:2d}KB) <- {os.path.basename(src_path)}", flush=True)

    fails = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(run_one, eid, spec): eid for eid, spec in CURATED_SPECS.items()}
        for fut in concurrent.futures.as_completed(futs):
            eid, success, sz, title = fut.result()
            if success:
                ok += 1
                print(f"[OK]        {eid:12s} ({sz//1024:2d}KB) <- {title[:62]}", flush=True)
            else:
                fails.append(eid)
                print(f"[FAIL]      {eid:12s} <- {title}", flush=True)
    print(f"\nDONE: {ok}/28 curated high-aesthetic banners saved. Fails: {fails}", flush=True)


if __name__ == "__main__":
    main()
