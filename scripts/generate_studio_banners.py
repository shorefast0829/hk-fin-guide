# -*- coding: utf-8 -*-
"""
高审美极简品牌平面卡片视觉生成器 (v8.4)
- hsbc / zabank 直接采用用户提供的官方级几何狮子卡面 & 3D薄荷品牌图
- tiger / cmbwl 沿用已生成的无文字高端平面艺术图
- 其余 24 家机构（含大象银行、中银、恒生、工亚、建亚、平安、澳门蚂蚁、盈立、复星、长桥、富途等）
  全部生成「纯净白板 + 品牌专属低多边形/柔光几何美学 + 右侧悬浮官方高清Logo徽章」统一平面视觉，彻底告别实景街拍图！
"""
import math
import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")
LOGO_DIR = os.path.join(ROOT, "public", "logos")
os.makedirs(OUT_DIR, exist_ok=True)

DIRECT_ART = {
    "hsbc": (r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\.user_uploaded\media_1797317549746_89779268.jpg", "cover_top"),
    "zabank": (r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\.user_uploaded\media_1797317551870_0f8edd86.jpg", "za_wide"),
    "tiger": (r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\tiger_1797308014192.jpg", "cover_top"),
    "cmbwl": (r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\cmbwl_banner_1797308016007.jpg", "cover_top"),
}

# 24 家极简白板 + 品牌主色/辅色几何平面配色方案 (主色, 辅色, 几何风格)
BRAND_PALETTES = {
    "bochk":       ((186, 12, 47),  (228, 86, 108),  "poly"),
    "paobank":     ((243, 112, 33), (255, 184, 77),  "rings"),
    "hangseng":    ((0, 146, 91),   (82, 212, 152),  "poly"),
    "icbca":       ((199, 0, 11),   (235, 112, 102), "rings"),
    "ccba":        ((0, 91, 172),   (86, 165, 245),  "poly"),
    "sc":          ((0, 145, 110),  (20, 115, 215),  "ribbons"),
    "antbank_mo":  ((22, 119, 255), (88, 196, 255),  "rings"),
    "antbank":     ((16, 142, 233), (72, 209, 255),  "poly"),
    "welab":       ((55, 85, 235),  (138, 116, 255), "ribbons"),
    "elebank":     ((108, 72, 214), (168, 148, 245), "clean_white"),
    "cncbi":       ((190, 24, 52),  (230, 156, 98),  "poly"),
    "dahsing":     ((18, 78, 178),  (105, 162, 240), "rings"),
    "dbs":         ((220, 32, 42),  (48, 56, 74),    "poly"),
    "citi":        ((0, 88, 176),   (230, 48, 58),   "ribbons"),
    # 11 家券商（除 tiger 已用 AI 几何猛虎外，其余 10 家）
    "usmart":      ((14, 114, 240), (45, 208, 224),  "poly"),
    "fosun":       ((188, 138, 58), (38, 62, 112),   "rings"),
    "longbridge":  ((32, 108, 228), (224, 168, 64),  "ribbons"),
    "futu":        ((18, 102, 226), (255, 138, 38),  "poly"),
    "valuable":    ((242, 108, 32), (255, 182, 82),  "ribbons"),
    "ibkr":        ((192, 28, 42),  (74, 88, 112),   "poly"),
    "huatai":      ((202, 32, 46),  (236, 162, 84),  "rings"),
    "elephantsec": ((184, 132, 48), (62, 84, 156),   "clean_white"),
    "pingansec":   ((238, 104, 28), (255, 178, 86),  "rings"),
    "victory":     ((26, 74, 162),  (212, 166, 72),  "poly"),
}

W, H = 720, 300


def save_direct_art(eid, src_path, mode):
    im = Image.open(src_path).convert("RGB")
    if mode == "za_wide":
        # 众安 3D 图是方形薄荷绿底，向左侧自然延展同色薄荷绿画布，把精美 3D 雕塑优雅放在右侧！
        bg_color = im.getpixel((12, 12))
        canvas = Image.new("RGB", (W, H), bg_color)
        scale_h = H
        scale_w = int(im.width * (scale_h / float(im.height)))
        resized = im.resize((scale_w, scale_h), Image.Resampling.LANCZOS)
        # 右置构图，左侧留出柔和薄荷绿空间给标题
        x_off = W - scale_w - 18
        canvas.paste(resized, (max(0, x_off), 0))
        im = canvas
    else:
        tr = W / float(H)
        cr = im.width / float(im.height)
        if cr > tr:
            nw = int(im.height * tr)
            left = (im.width - nw) // 2
            im = im.crop((left, 0, left + nw, im.height))
        else:
            nh = int(im.width / tr)
            top = max(0, int((im.height - nh) * 0.25))
            im = im.crop((0, top, im.width, top + nh))
        im = im.resize((W, H), Image.Resampling.LANCZOS)

    out_path = os.path.join(OUT_DIR, f"{eid}.jpg")
    im.save(out_path, "JPEG", quality=88, optimize=True)
    return os.path.getsize(out_path)


def generate_brand_plate(eid, primary, secondary, style):
    rng = random.Random(eid)
    # 1. 纯净高级珍珠白底板
    base = Image.new("RGBA", (W, H), (250, 251, 253, 255))

    # 2. 右侧柔光品牌色氛围晕染（极简 Apple Card 质感）
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    r1, g1, b1 = primary
    r2, g2, b2 = secondary

    if style == "clean_white":
        # 极简白板风格（如大象银行 / 大象财富）：极克制的浅雾柔光 + 干净几何大象徽章感
        gd.ellipse((W - 360, -90, W + 90, H + 80), fill=(r1, g1, b1, 46))
        gd.ellipse((W - 220, 40, W + 40, H + 100), fill=(r2, g2, b2, 36))
    else:
        gd.ellipse((W - 410, -110, W + 110, H + 90), fill=(r1, g1, b1, 78))
        gd.ellipse((W - 250, 30, W + 80, H + 120), fill=(r2, g2, b2, 62))
        gd.ellipse((W - 520, -130, W - 120, H - 30), fill=(r2, g2, b2, 28))

    glow = glow.filter(ImageFilter.GaussianBlur(radius=56))
    base = Image.alpha_composite(base, glow)

    # 3. 精致低多边形 / 流体曲线 / 同心圆几何图形装饰（呼应汇丰多面体卡片平面美学）
    geo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(geo)
    if style == "poly":
        # 右侧现代低多边形晶面切块
        pts = [
            (W - 300, 0), (W - 140, 0), (W, 0),
            (W - 240, 120), (W - 95, 110), (W, 130),
            (W - 320, 240), (W - 160, 230), (W - 20, 260), (W, H),
        ]
        tris = [
            (0, 1, 3, (r1, g1, b1, 42)),
            (1, 2, 4, (r1, g1, b1, 64)),
            (2, 5, 4, (r2, g2, b2, 52)),
            (1, 4, 3, (255, 255, 255, 95)),
            (3, 4, 7, (r2, g2, b2, 40)),
            (4, 5, 8, (r1, g1, b1, 56)),
            (5, 9, 8, (r1, g1, b1, 38)),
            (3, 7, 6, (255, 255, 255, 65)),
            (4, 8, 7, (255, 255, 255, 50)),
        ]
        for a, b, c, col in tris:
            d.polygon([pts[a], pts[b], pts[c]], fill=col)
            d.line([pts[a], pts[b], pts[c], pts[a]], fill=(255, 255, 255, 72), width=1)
    elif style == "rings":
        cx, cy = W - 125, 120
        for rad, alpha in [(230, 24), (178, 36), (130, 50), (88, 65)]:
            d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad), outline=(r1, g1, b1, alpha), width=2)
        d.ellipse((cx - 175, cy - 175, cx + 175, cy + 175), fill=(r2, g2, b2, 22))
    elif style == "ribbons":
        for i in range(4):
            off = i * 34
            poly = [
                (W - 360 + off, H + 20),
                (W - 220 + off, 95),
                (W - 40 + off, -20),
                (W + 30 + off, -20),
                (W - 140 + off, 125),
                (W - 280 + off, H + 20),
            ]
            col = (r1, g1, b1, 36 + i * 8) if i % 2 == 0 else (r2, g2, b2, 34 + i * 7)
            d.polygon(poly, fill=col)
    else:
        # clean_white: 极细精致几何环线
        cx, cy = W - 130, 126
        for rad, alpha in [(190, 26), (132, 38)]:
            d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad), outline=(r1, g1, b1, alpha), width=2)

    base = Image.alpha_composite(base, geo)

    # 4. 叠入该银行/券商的真实官方高清 Logo（右侧悬浮玻璃徽章 + 极淡大号背景水印）
    logo_path = os.path.join(LOGO_DIR, f"{eid}.png")
    if os.path.exists(logo_path):
        logo = Image.open(logo_path).convert("RGBA")

        # 4a. 右侧大号轻透水印
        wm_size = 210
        wm = logo.resize((wm_size, wm_size), Image.Resampling.LANCZOS)
        r_ch, g_ch, b_ch, a_ch = wm.split()
        a_ch = a_ch.point(lambda p: int(p * 0.14))
        wm = Image.merge("RGBA", (r_ch, g_ch, b_ch, a_ch))
        wm = wm.rotate(-10, resample=Image.Resampling.BICUBIC, expand=True)
        base.alpha_composite(wm, (W - wm.width + 18, (H - wm.height) // 2 - 12))

        # 4b. 右侧精致悬浮玻璃圆角卡徽章（清晰立体呈现该机构官方 Logo）
        card_size = 112
        badge = Image.new("RGBA", (card_size + 40, card_size + 40), (0, 0, 0, 0))
        bd = ImageDraw.Draw(badge)
        # 柔和投影
        shadow = Image.new("RGBA", badge.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(shadow)
        sd.rounded_rectangle((22, 26, 22 + card_size, 26 + card_size), radius=26, fill=(r1 // 3, g1 // 3, b1 // 3, 55))
        shadow = shadow.filter(ImageFilter.GaussianBlur(radius=12))
        badge = Image.alpha_composite(badge, shadow)
        # 纯白毛玻璃底托
        bd = ImageDraw.Draw(badge)
        bd.rounded_rectangle((20, 20, 20 + card_size, 20 + card_size), radius=26, fill=(255, 255, 255, 238), outline=(255, 255, 255, 255), width=2)
        # 内嵌圆角官方 Logo
        inner = logo.resize((88, 88), Image.Resampling.LANCZOS)
        mask = Image.new("L", (88, 88), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, 88, 88), radius=20, fill=255)
        badge.paste(inner, (32, 32), mask)
        badge = badge.rotate(6, resample=Image.Resampling.BICUBIC, expand=True)
        base.alpha_composite(badge, (W - badge.width - 34, (H - badge.height) // 2 - 14))

    out_path = os.path.join(OUT_DIR, f"{eid}.jpg")
    base.convert("RGB").save(out_path, "JPEG", quality=88, optimize=True)
    return os.path.getsize(out_path)


def main():
    count = 0
    for eid, (src, mode) in DIRECT_ART.items():
        if os.path.exists(src):
            sz = save_direct_art(eid, src, mode)
            count += 1
            print(f"[DIRECT-ART] {eid:12s} ({sz//1024:2d}KB) <- {os.path.basename(src)}")

    for eid, (p, s, st) in BRAND_PALETTES.items():
        sz = generate_brand_plate(eid, p, s, st)
        count += 1
        print(f"[BRAND-CARD] {eid:12s} ({sz//1024:2d}KB) style={st}")

    print(f"\nALL DONE: {count}/28 crisp brand-graphic banners generated!")


if __name__ == "__main__":
    main()
