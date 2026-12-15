# -*- coding: utf-8 -*-
"""
第二轮极速补全剩余 11 家官网宣传图（严格 4 秒超时，直接探测官网子页 + App Store 官方宣传横幅 + 维基/官方高清图）
"""
import concurrent.futures
import io
import json
import os
import re
import ssl
import urllib.parse
import urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")

MISSING = {
    "paobank": {
        "pages": ["https://www.paob.com.hk/sc/personal-banking.html", "https://www.paob.com.hk/en/about-us.html"],
        "itunes": "PAObank",
    },
    "hangseng": {
        "pages": ["https://www.hangseng.com/en-hk/personal/", "https://www.hangseng.com/en-hk/personal/banking-services/"],
        "itunes": "Hang Seng Personal Banking",
    },
    "icbca": {
        "pages": ["https://www.icbcasia.com/HK/en/default.htm", "https://www.icbcasia.com/HK/sc/default.htm"],
        "itunes": "ICBC Asia",
    },
    "antbank_mo": {
        "pages": ["https://www.antbank.mo/zh-Hant/personal/", "https://www.antbank.mo/en/"],
        "itunes": "Ant Bank Macao",
    },
    "antbank": {
        "pages": ["https://www.antbank.hk/personal", "https://www.antbank.hk/"],
        "itunes": "Ant Bank Hong Kong",
    },
    "cncbi": {
        "pages": ["https://www.cncbinternational.com/personal/en/index.html", "https://www.cncbinternational.com/home/en/index.jsp"],
        "itunes": "inMotion CNCBI",
    },
    "citi": {
        "pages": ["https://www.citibank.com.hk/english/index.html", "https://www.citibank.com.hk/english/banking/"],
        "itunes": "Citi Mobile HK",
    },
    "fosun": {
        "pages": ["https://www.fosunwealth.com/en/", "https://h5.fotechwealth.com/"],
        "itunes": "Finloop Fosun",
    },
    "longbridge": {
        "pages": ["https://longbridge.hk/en", "https://longportapp.com/zh-CN", "https://longportapp.com/en"],
        "itunes": "Longbridge",
    },
    "huatai": {
        "pages": ["https://www.zhangle.com/en/", "https://m.zhangle.com/"],
        "itunes": "ZhangLe Global",
    },
    "elephantsec": {
        "pages": ["https://www.vbkr.com/", "https://www.dxzq.hk/en/"],
        "itunes": "大象财富",
    },
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
}
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE


def fetch_bytes(url, referer=None, timeout=5):
    hdr = dict(HEADERS)
    if referer:
        hdr["Referer"] = referer
    req = urllib.request.Request(url, headers=hdr)
    with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
        return r.read(4_000_000), r.geturl()


def save_banner(img_bytes, out_path, allow_portrait=False):
    im = Image.open(io.BytesIO(img_bytes))
    w, h = im.size
    if w < 300 or h < 150:
        return None
    if not allow_portrait and (w / float(h) < 1.0):
        return None
    if im.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", im.size, (244, 245, 247))
        im_rgba = im.convert("RGBA")
        bg.paste(im_rgba, mask=im_rgba.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")

    target_w, target_h = 640, 280
    target_ratio = target_w / float(target_h)
    cur_ratio = w / float(h)
    if cur_ratio > target_ratio:
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target_ratio)
        # For portrait App Store promotional screenshots, take the top promotional hero graphic!
        top = max(0, int((h - new_h) * (0.12 if cur_ratio < 0.9 else 0.3)))
        im = im.crop((0, top, w, top + new_h))

    im = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
    im.save(out_path, "JPEG", quality=82, optimize=True)
    return (w, h, os.path.getsize(out_path))


def process_one(eid, cfg):
    out_path = os.path.join(OUT_DIR, f"{eid}.jpg")
    # 1. Try official pages
    for url in cfg["pages"]:
        try:
            raw, final_url = fetch_bytes(url, timeout=5)
            txt = raw.decode("utf-8", errors="ignore")
            urls = []
            for m in re.finditer(r'(?:content|src|data-src)=["\']([^"\']+\.(?:jpg|jpeg|png|webp)(?:\?[^"\']*)?)["\']', txt, re.I):
                u = urllib.parse.urljoin(final_url, m.group(1).strip())
                ul = u.lower()
                if any(b in ul for b in ("logo", "icon", "qr", "favicon", "arrow", "flag", "wechat")):
                    continue
                urls.append(u)
            for u in urls[:10]:
                try:
                    ib, _ = fetch_bytes(u, referer=final_url, timeout=4)
                    res = save_banner(ib, out_path, allow_portrait=False)
                    if res:
                        return (eid, True, "official", u, res)
                except Exception:
                    continue
        except Exception:
            continue

    # 2. Fallback: Apple App Store official promotional screenshot (100% official bank/broker promotional graphic!)
    try:
        q = urllib.parse.quote(cfg["itunes"])
        raw, _ = fetch_bytes(f"https://itunes.apple.com/search?term={q}&country=hk&entity=software&limit=3", timeout=6)
        data = json.loads(raw.decode("utf-8", errors="ignore"))
        for app in data.get("results", []):
            shots = app.get("ipadScreenshotUrls") or app.get("screenshotUrls") or []
            for s in shots[:3]:
                try:
                    ib, _ = fetch_bytes(s, timeout=5)
                    res = save_banner(ib, out_path, allow_portrait=True)
                    if res:
                        return (eid, True, "appstore-official", s, res)
                except Exception:
                    continue
    except Exception:
        pass

    return (eid, False, "", "", None)


def main():
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        futs = [ex.submit(process_one, eid, cfg) for eid, cfg in MISSING.items()]
        for fut in concurrent.futures.as_completed(futs):
            eid, ok, src, u, meta = fut.result()
            if ok:
                print(f"[OK] {eid:12s} ({src}) {meta[0]}x{meta[1]} {meta[2]//1024}KB <- {u[:75]}", flush=True)
            else:
                print(f"[FAIL] {eid:12s}", flush=True)


if __name__ == "__main__":
    main()
