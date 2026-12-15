# -*- coding: utf-8 -*-
"""
为全站 30 张热门港澳银行卡批量渲染 Apple Wallet 级 2x Retina 实体卡面图 (640x404 JPEG)
- 汇丰蓝狮子扣账卡直接采用用户提供的高清几何多面体狮子卡面原图
- 其余 29 张按各行官方配色、EMV 金属芯片、非接感应图标、Visa/Mastercard/银联标志与银行官方 Logo 精绘
"""
import base64
import json
import os
import re
import subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "cards")
LOGO_DIR = os.path.join(ROOT, "public", "logos")
CACHE_DIR = os.path.join(ROOT, ".cache", "temp")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(CACHE_DIR, exist_ok=True)

EDGE_EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HSBC_LION_SRC = r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\.user_uploaded\media_1797317549746_89779268.jpg"
W, H = 640, 404


def logo_b64(bank_id):
    p = os.path.join(LOGO_DIR, f"{bank_id}.png")
    if not os.path.exists(p):
        return ""
    with open(p, "rb") as f:
        return "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")


def parse_cards():
    txt = open(os.path.join(ROOT, "src", "data", "bank_cards.data.js"), encoding="utf-8").read()
    # Extract bankId and each card's id, name, type, network, gradient
    cards = []
    cur_bank = ""
    for line in txt.splitlines():
        mb = re.match(r"^\s{2}([a-z0-9_]+):\s*\[", line)
        if mb:
            cur_bank = mb.group(1)
    # Use regex per bank block
    blocks = re.findall(r"^\s{2}([a-z0-9_]+):\s*\[([\s\S]*?)^\s{2}\]", txt, re.M)
    for bank_id, body in blocks:
        for obj in re.finditer(
            r'id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?type:\s*"([^"]+)"[\s\S]*?network:\s*"([^"]+)"[\s\S]*?tier:\s*"([^"]+)"[\s\S]*?gradient:\s*"([^"]+)"',
            body,
        ):
            cards.append({
                "bankId": bank_id,
                "id": obj.group(1),
                "name": obj.group(2),
                "type": obj.group(3),
                "network": obj.group(4),
                "tier": obj.group(5),
                "gradient": obj.group(6),
            })
    return cards


def net_badge_svg(network):
    n = network.lower()
    if "mastercard" in n:
        return '<svg width="64" height="40" viewBox="0 0 64 40"><circle cx="24" cy="20" r="16" fill="#eb001b" opacity="0.95"/><circle cx="40" cy="20" r="16" fill="#f79e1b" opacity="0.92"/></svg>'
    if "visa" in n:
        return '<span style="font-family:Georgia,serif;font-style:italic;font-weight:900;font-size:30px;letter-spacing:1px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,0.35);">VISA</span>'
    if "银联" in n or "unionpay" in n:
        return '<span style="display:inline-flex;align-items:center;padding:5px 11px;border-radius:8px;background:linear-gradient(135deg,#e11d48 0%,#0284c7 52%,#059669 100%);font-weight:800;font-size:16px;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.28);">UnionPay 银联</span>'
    return f'<span style="font-weight:800;font-size:15px;letter-spacing:0.6px;color:rgba(255,255,255,0.9);padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.35);">DIGITAL</span>'


def main():
    cards = parse_cards()
    # 汇丰蓝狮子扣账卡直接使用用户提供的经典多面体狮子卡面原图
    if os.path.exists(HSBC_LION_SRC):
        im = Image.open(HSBC_LION_SRC).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
        im.save(os.path.join(OUT_DIR, "hsbc-mc-debit.jpg"), "JPEG", quality=90, optimize=True)
        print("[DIRECT] hsbc-mc-debit.jpg")

    render_list = [c for c in cards if c["id"] != "hsbc-mc-debit"]
    divs = []
    for c in render_list:
        lg = logo_b64(c["bankId"])
        short_title = c["name"].split("(")[0].strip()
        is_virtual = c["type"] == "虚拟卡"
        chip_html = "" if is_virtual else """
          <div class="chip">
            <div class="chip-line"></div>
          </div>
          <svg class="nfc" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="2" stroke-linecap="round">
            <path d="M8.5 16.5a6.5 6.5 0 0 1 0-9"/><path d="M12 19a10 10 0 0 1 0-14"/><path d="M15.5 21a13.5 13.5 0 0 1 0-18"/>
          </svg>
        """
        divs.append(f"""
        <div class="wallet-card" style="background:{c['gradient']};">
          <div class="mesh-orb orb1"></div>
          <div class="mesh-orb orb2"></div>
          <div class="gloss"></div>
          <div class="top-row">
            <div class="bank-brand">
              {f'<img class="bank-logo" src="{lg}" />' if lg else ''}
              <span class="tier-pill">{c['tier']}</span>
            </div>
            <span class="type-label">{c['type']}</span>
          </div>
          {chip_html}
          <div class="bottom-row">
            <div class="card-texts">
              <div class="card-name">{short_title}</div>
              <div class="card-dots">•••• &nbsp;•••• &nbsp;•••• &nbsp;8868</div>
            </div>
            <div class="net-box">{net_badge_svg(c['network'])}</div>
          </div>
        </div>""")

    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
      *{{margin:0;padding:0;box-sizing:border-box;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif}}
      body{{width:{W}px;background:#000}}
      .wallet-card{{width:{W}px;height:{H}px;position:relative;overflow:hidden;padding:34px 38px;display:flex;flex-direction:column;justify-content:space-between;color:#fff}}
      .mesh-orb{{position:absolute;border-radius:50%;filter:blur(42px);pointer-events:none}}
      .orb1{{width:340px;height:340px;right:-90px;top:-110px;background:rgba(255,255,255,0.22)}}
      .orb2{{width:280px;height:280px;left:-80px;bottom:-120px;background:rgba(0,0,0,0.24)}}
      .gloss{{position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,0.26) 0%,rgba(255,255,255,0.03) 44%,rgba(0,0,0,0.12) 100%);pointer-events:none}}
      .top-row{{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between}}
      .bank-brand{{display:flex;align-items:center;gap:14px}}
      .bank-logo{{width:46px;height:46px;border-radius:12px;background:#fff;padding:3px;box-shadow:0 4px 12px rgba(0,0,0,0.24);object-fit:cover}}
      .tier-pill{{font-size:15px;font-weight:700;letter-spacing:0.5px;padding:5px 14px;border-radius:999px;background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.32);backdrop-filter:blur(6px)}}
      .type-label{{font-size:15px;font-weight:700;opacity:0.86;letter-spacing:1px}}
      .chip{{position:absolute;left:42px;top:148px;width:72px;height:54px;border-radius:11px;background:linear-gradient(135deg,#fef08a 0%,#eab308 55%,#a16207 100%);box-shadow:inset 0 0 0 1.5px rgba(0,0,0,0.18),0 3px 8px rgba(0,0,0,0.22);z-index:2}}
      .chip-line{{position:absolute;inset:12px 10px;border:1.5px solid rgba(120,53,15,0.42);border-radius:5px}}
      .nfc{{position:absolute;left:128px;top:162px;z-index:2}}
      .bottom-row{{position:relative;z-index:2;display:flex;align-items:flex-end;justify-content:space-between;gap:16px}}
      .card-name{{font-size:24px;font-weight:800;letter-spacing:-0.3px;text-shadow:0 2px 8px rgba(0,0,0,0.35);margin-bottom:8px;max-width:410px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
      .card-dots{{font-size:18px;font-weight:600;letter-spacing:2px;opacity:0.82;font-family:monospace}}
      .net-box{{flex-shrink:0;display:flex;align-items:center}}
    </style></head><body>{"".join(divs)}</body></html>"""

    hp = os.path.join(CACHE_DIR, "bank_cards_sheet.html")
    pp = os.path.join(CACHE_DIR, "bank_cards_sheet.png")
    with open(hp, "w", encoding="utf-8") as f:
        f.write(html)

    subprocess.run([
        EDGE_EXE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=2", f"--window-size={W},{H * len(render_list)}",
        f"--screenshot={pp}", "file:///" + hp.replace("\\", "/")
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    sheet = Image.open(pp).convert("RGB")
    scale = sheet.width / float(W)
    for idx, c in enumerate(render_list):
        crop = sheet.crop((0, int(idx * H * scale), sheet.width, int((idx + 1) * H * scale))).resize((W, H), Image.Resampling.LANCZOS)
        crop.save(os.path.join(OUT_DIR, f"{c['id']}.jpg"), "JPEG", quality=88, optimize=True)
    print(f"[CARDS-OK] Rendered {len(cards)} Apple-Wallet-grade bank card faces -> public/cards/")


if __name__ == "__main__":
    main()
