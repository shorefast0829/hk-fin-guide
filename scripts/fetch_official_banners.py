# -*- coding: utf-8 -*-
"""
并行抓取 17 家港澳银行 + 11 家香港券商官网高清宣传图 (Hero Banner / OG Image / 活动主视觉)
统一裁剪优化为 640px 宽高质量 JPEG 存入 D:\手机端\public\banners\<id>.jpg
"""
import concurrent.futures
import io
import os
import re
import ssl
import urllib.parse
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")
os.makedirs(OUT_DIR, exist_ok=True)

TARGETS = {
    # 17 家港澳银行
    "bochk": [
        "https://www.bochk.com/sc/home.html",
        "https://www.bochk.com/tc/home.html",
        "https://www.bochk.com/en/home.html",
    ],
    "hsbc": [
        "https://www.hsbc.com.hk/zh-cn/",
        "https://www.hsbc.com.hk/zh-hk/accounts/products/one/",
        "https://www.hsbc.com.hk/en-hk/",
    ],
    "zabank": [
        "https://bank.za.group/hk/",
        "https://bank.za.group/cn/",
        "https://bank.za.group/hk/za-card",
    ],
    "paobank": [
        "https://www.paob.com.hk/sc/index.html",
        "https://www.paob.com.hk/tc/index.html",
        "https://www.paob.com.hk/en/index.html",
    ],
    "hangseng": [
        "https://www.hangseng.com/zh-cn/home/",
        "https://www.hangseng.com/zh-hk/personal/",
    ],
    "icbca": [
        "https://www.icbcasia.com/HK/tc/default.htm",
        "https://www.icbcasia.com/icbc/%e6%b5%b7%e5%a4%96%e5%88%86%e8%a1%8c/%e5%b7%a5%e9%93%b6%e4%ba%9a%e6%b4%b2/",
    ],
    "ccba": [
        "https://www.asia.ccb.com/hongkong_sc/personal/",
        "https://www.asia.ccb.com/hongkong/personal/",
    ],
    "cmbwl": [
        "https://www.cmbwinglungbank.com/wlb_corporate/hk/index.html",
        "https://www.cmbwinglungbank.com/ibanking/Cnswf_Home.html",
    ],
    "sc": [
        "https://www.sc.com/hk/zh/",
        "https://www.sc.com/hk/zh/banking/priority-banking/",
        "https://www.sc.com/hk/",
    ],
    "antbank_mo": [
        "https://www.antbank.mo/",
        "https://www.antbank.mo/zh-Hant/",
    ],
    "antbank": [
        "https://www.antbank.hk/",
        "https://www.antbank.hk/home?lang=zh_HK",
    ],
    "welab": [
        "https://www.welab.bank/zh/",
        "https://www.welab.bank/en/",
    ],
    "elebank": [
        "https://www.elebank.com/",
        "https://www.airstarbank.com/zh-cn/",
    ],
    "cncbi": [
        "https://www.cncbinternational.com/home/sc/index.jsp",
        "https://www.cncbinternational.com/personal/inmotion/sc/index.html",
    ],
    "dahsing": [
        "https://www.dahsing.com/html/tc/index.html",
        "https://www.dahsing.com/html/sc/index.html",
    ],
    "dbs": [
        "https://www.dbs.com.hk/personal-zh/default.page",
        "https://www.dbs.com.hk/treasures-zh/default.page",
    ],
    "citi": [
        "https://www.citibank.com.hk/chinese/index.html",
        "https://www.citibank.com.hk/chinese/banking/citigold/",
    ],
    # 11 家香港券商
    "usmart": [
        "https://www.usmart.hk/zh-cn",
        "https://www.usmart.hk/zh-hk",
        "https://www.usmartglobal.com/",
    ],
    "fosun": [
        "https://www.fosunwealth.com/zh-cn/",
        "https://www.fosunwealth.com/",
    ],
    "longbridge": [
        "https://longbridge.hk/zh-CN",
        "https://longbridge.com/zh-CN",
    ],
    "futu": [
        "https://www.futuhk.com/hans",
        "https://www.futunn.com/",
    ],
    "tiger": [
        "https://www.itigerup.com/hk",
        "https://www.tigerbrokers.com.hk/",
    ],
    "valuable": [
        "https://www.vbkr.com/",
        "https://www.huasheng.com/",
    ],
    "ibkr": [
        "https://www.interactivebrokers.com.hk/cn/home.php",
        "https://www.interactivebrokers.com/en/home.php",
    ],
    "huatai": [
        "https://www.zhangle.com/",
        "https://www.htsc.com.hk/",
    ],
    "elephantsec": [
        "https://www.dxzq.hk/",
        "https://www.daxiang.hk/",
    ],
    "pingansec": [
        "https://www.pingan.com.hk/",
        "https://stock.pingan.com.hk/",
    ],
    "victory": [
        "https://www.victorysec.com.hk/zh-hans/",
        "https://www.victorysec.com.hk/",
    ],
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
}

CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE


def fetch_bytes(url, referer=None, timeout=9, max_bytes=4_500_000):
    hdr = dict(HEADERS)
    if referer:
        hdr["Referer"] = referer
    req = urllib.request.Request(url, headers=hdr)
    with urllib.request.urlopen(req, timeout=timeout, context=CTX) as resp:
        return resp.read(max_bytes), resp.geturl()


def score_image_url(url):
    u = url.lower()
    if any(bad in u for bad in ("favicon", "logo", "icon", "qrcode", "qr-", "qr_", "wechat", "appstore", "googleplay", "badge", "arrow", "close", "loading", "spinner", "flag", ".svg", "data:image")):
        return -100
    score = 0
    if any(good in u for good in ("banner", "hero", "kv", "promo", "home", "slide", "campaign", "card", "bg", "cover", "og", "share", "feature", "main")):
        score += 30
    if any(ext in u for ext in (".jpg", ".jpeg", ".webp", ".png")):
        score += 10
    return score


def extract_candidates(html_text, base_url):
    cands = []
    # 1. og:image / twitter:image
    for m in re.finditer(r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\'][^>]+content=["\']([^"\']+)["\']', html_text, re.I):
        cands.append((50, urllib.parse.urljoin(base_url, m.group(1).strip())))
    for m in re.finditer(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\']', html_text, re.I):
        cands.append((50, urllib.parse.urljoin(base_url, m.group(1).strip())))

    # 2. img src / data-src / srcset
    for m in re.finditer(r'(?:src|data-src|data-original|poster)=["\']([^"\']+\.(?:jpg|jpeg|png|webp)(?:\?[^"\']*)?)["\']', html_text, re.I):
        full = urllib.parse.urljoin(base_url, m.group(1).strip())
        sc = score_image_url(full)
        if sc >= 0:
            cands.append((sc, full))

    # 3. CSS background-image url(...)
    for m in re.finditer(r'url\(["\']?([^"\')]+\.(?:jpg|jpeg|png|webp)(?:\?[^"\')]*)?)["\']?\)', html_text, re.I):
        full = urllib.parse.urljoin(base_url, m.group(1).strip())
        sc = score_image_url(full)
        if sc >= 0:
            cands.append((sc + 5, full))

    # deduplicate preserving highest score
    best = {}
    for sc, u in cands:
        if u not in best or sc > best[u]:
            best[u] = sc
    ranked = sorted(best.items(), key=lambda x: x[1], reverse=True)
    return [u for u, _ in ranked[:16]]


def evaluate_and_save(img_bytes, out_path):
    im = Image.open(io.BytesIO(img_bytes))
    w, h = im.size
    if w < 380 or h < 150:
        return None
    aspect = w / float(h)
    if aspect < 1.05 or aspect > 4.8:
        return None
    # Convert to RGB on white background if RGBA
    if im.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", im.size, (244, 245, 247))
        im_rgba = im.convert("RGBA")
        bg.paste(im_rgba, mask=im_rgba.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")

    # Check variance (avoid solid blank images)
    small = im.resize((32, 18))
    pixels = list(small.getdata())
    r_vals = [p[0] for p in pixels]
    g_vals = [p[1] for p in pixels]
    b_vals = [p[2] for p in pixels]
    spread = (max(r_vals) - min(r_vals)) + (max(g_vals) - min(g_vals)) + (max(b_vals) - min(b_vals))
    if spread < 45:
        return None

    # Center-crop to sleek 16:7 card header ratio (640x280)
    target_w, target_h = 640, 280
    target_ratio = target_w / float(target_h)
    cur_ratio = w / float(h)
    if cur_ratio > target_ratio:
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target_ratio)
        # Prefer top-center crop for hero banners so headlines/subjects stay visible
        top = max(0, int((h - new_h) * 0.35))
        im = im.crop((0, top, w, top + new_h))

    im = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
    im.save(out_path, "JPEG", quality=82, optimize=True)
    return (w, h, os.path.getsize(out_path))


def process_entity(eid, urls):
    out_path = os.path.join(OUT_DIR, f"{eid}.jpg")
    for page_url in urls:
        try:
            raw, final_url = fetch_bytes(page_url, timeout=9)
            html_text = raw.decode("utf-8", errors="ignore")
            cands = extract_candidates(html_text, final_url)
            best_found = None
            for img_url in cands:
                try:
                    ibytes, _ = fetch_bytes(img_url, referer=final_url, timeout=7)
                    res = evaluate_and_save(ibytes, out_path)
                    if res:
                        best_found = (img_url, res)
                        break
                except Exception:
                    continue
            if best_found:
                return (eid, True, best_found[0], best_found[1])
        except Exception:
            continue
    return (eid, False, "", None)


def main():
    ok_list = []
    fail_list = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        futs = {ex.submit(process_entity, eid, urls): eid for eid, urls in TARGETS.items()}
        for fut in concurrent.futures.as_completed(futs):
            eid, ok, url, meta = fut.result()
            if ok:
                ok_list.append(eid)
                print(f"[OK] {eid:12s} {meta[0]}x{meta[1]} ({meta[2]//1024}KB) <- {url[:90]}")
            else:
                fail_list.append(eid)
                print(f"[FAIL] {eid:12s}")
    print(f"\nSUMMARY: {len(ok_list)}/{len(TARGETS)} succeeded. Failed: {fail_list}")


if __name__ == "__main__":
    main()
