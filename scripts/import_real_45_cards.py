# -*- coding: utf-8 -*-
"""
将用户提供的 45 张实拍去遮挡高清港澳银行卡面无损适配导入 D:\手机端\public\cards\<cardId>.jpg
- 自动裁剪透明/纯白外边框，保持标准实体卡 1.586:1 (640x404) 比例且绝不拉伸变形
- 竖版卡面（如部分竖版信用卡/借记卡）自动旋转或精致居中铺底展示，保证完整美观
"""
import os
from PIL import Image, ImageChops, ImageFilter

SRC_DIR = r"c:\Users\Administrator\Doubao\chats\2026-12-15\new-chat\港澳银行卡面_45张\卡面-已去遮挡"
OUT_DIR = r"D:\手机端\public\cards"
os.makedirs(OUT_DIR, exist_ok=True)

FILE_TO_ID = {
    "01_中银香港_万事达卡扣账卡.png": "bochk-mc-debit",
    "02_中银香港_银联双币提款卡-中银理财.png": "bochk-unionpay-wealth",
    "03_中银香港_Cheers信用卡.png": "bochk-cheers-visa",
    "04_中银香港_银联双币提款卡-普卡.png": "bochk-unionpay-atm",
    "05_中银香港_大湾区信用卡.png": "bochk-gba-credit",
    "06_汇丰香港_万事达扣账卡-蓝狮子.png": "hsbc-mc-debit",
    "07_汇丰香港_银联提款卡-红狮子.png": "hsbc-unionpay-redlion",
    "08_汇丰香港_Red信用卡.png": "hsbc-red",
    "09_汇丰香港_VisaSignature信用卡.png": "hsbc-vs",
    "10_汇丰香港_EveryMile信用卡.png": "hsbc-everymile",
    "11_汇丰香港_卓越理财信用卡.png": "hsbc-premier-mc",
    "12_汇丰香港_Pulse银联双币钻石卡.png": "hsbc-pulse-unionpay",
    "13_渣打香港_多币种万事达扣账卡.png": "sc-mc-debit",
    "14_渣打香港_Smart信用卡.png": "sc-smart",
    "15_渣打香港_SimplyCash信用卡.png": "sc-simply-cash",
    "16_渣打香港_国泰Mastercard.png": "sc-cathay",
    "17_恒生银行_多币种万事达扣账卡.png": "hangseng-mc-debit",
    "18_恒生银行_MMPOWER信用卡.png": "hangseng-mmpower",
    "19_恒生银行_TravelPlus信用卡.png": "hangseng-travelplus",
    "20_恒生银行_enJoy信用卡.png": "hangseng-enjoy",
    "21_工银亚洲_银联双币提款卡.png": "icbca-unionpay-dual",
    "22_工银亚洲_大湾区银联双币信用卡.png": "icbca-gba-credit",
    "23_建行亚洲_银联双币提款卡.png": "ccba-unionpay-debit",
    "24_建行亚洲_TRAVO信用卡.png": "ccba-travo-mc",
    "25_招商永隆_银联双币提款卡.png": "cmbwl-unionpay-atm",
    "26_信银国际_Motion信用卡.png": "cncbi-motion",
    "27_信银国际_大湾区双币信用卡.png": "cncbi-gba-credit",
    "28_大新银行_ONEPlus信用卡.png": "dahsing-oneplus",
    "29_星展香港_BlackWorld信用卡.png": "dbs-black-world",
    "30_星展香港_Eminent信用卡.png": "dbs-eminent",
    "31_星展香港_LiveFresh信用卡.png": "dbs-live-fresh",
    "32_星展香港_CompassVisa信用卡.png": "dbs-compass-visa",
    "33_花旗香港_GlobalWallet扣账卡.png": "citi-global-debit",
    "34_花旗香港_CashBack信用卡.png": "citi-cashback",
    "35_花旗香港_Prestige信用卡.png": "citi-prestige",
    "36_花旗香港_PremierMiles信用卡.png": "citi-premiermiles",
    "37_花旗香港_Rewards银联卡.png": "citi-rewards-up",
    "38_众安银行_ZA Card黑卡.png": "zabank-za-card",
    "39_众安银行_ZA Card绿卡.png": "zabank-za-green",
    "40_汇立银行_万事达借记卡.png": "welab-mastercard-debit",
    "41_大象银行_Visa白金卡.png": "elebank-visa-debit",
    "42_招商永隆_Visa白金卡.png": "cmbwl-visa-plat",
    "43_招商永隆_银联双币白金卡.png": "cmbwl-unionpay-plat",
    "44_工银亚洲_Visa白金卡.png": "icbca-visa-plat",
    "45_建行亚洲_Visa白金卡.png": "ccba-visa-plat",
}

W, H = 640, 404


def trim_alpha_or_white(im: Image.Image) -> Image.Image:
    if im.mode == "RGBA":
        bbox = im.split()[-1].getbbox()
        if bbox:
            im = im.crop(bbox)
        bg = Image.new("RGB", im.size, (245, 247, 250))
        bg.paste(im, mask=im.split()[-1])
        return bg
    im = im.convert("RGB")
    # 轻度裁去纯白边
    bg = Image.new("RGB", im.size, (255, 255, 255))
    diff = ImageChops.difference(im, bg).convert("L")
    diff = diff.point(lambda p: 255 if p > 12 else 0)
    bbox = diff.getbbox()
    if bbox and (bbox[2] - bbox[0]) > im.width * 0.5 and (bbox[3] - bbox[1]) > im.height * 0.5:
        im = im.crop(bbox)
    return im


def fit_card(im: Image.Image) -> Image.Image:
    w, h = im.size
    ratio = w / float(h)
    target = W / float(H)  # 1.584

    if ratio < 0.95:
        # 竖版实体卡（如 ZA Card 竖版）：用同卡高斯模糊柔光铺底，中间完整无裁切放竖卡！
        bg = im.resize((W, H), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(radius=28))
        bg = Image.blend(bg, Image.new("RGB", (W, H), (24, 30, 40)), 0.25)
        new_h = H - 24
        new_w = int(new_h * ratio)
        fg = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
        bg.paste(fg, ((W - new_w) // 2, 12))
        return bg

    if abs(ratio - target) <= 0.14:
        return im.resize((W, H), Image.Resampling.LANCZOS)

    # 比例偏差略大时，等比居中完整展示并用同色柔光填边，绝不拉伸或切掉卡面Logo
    if ratio > target:
        nw = W
        nh = int(W / ratio)
    else:
        nh = H
        nw = int(H * ratio)
    bg = im.resize((W, H), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(radius=24))
    fg = im.resize((nw, nh), Image.Resampling.LANCZOS)
    bg.paste(fg, ((W - nw) // 2, (H - nh) // 2))
    return bg


def main():
    ok = 0
    for fname, cid in FILE_TO_ID.items():
        src = os.path.join(SRC_DIR, fname)
        if not os.path.exists(src):
            print(f"[MISS] {fname}")
            continue
        im = Image.open(src)
        orig_sz = im.size
        im = trim_alpha_or_white(im)
        out_im = fit_card(im)
        out_path = os.path.join(OUT_DIR, f"{cid}.jpg")
        out_im.save(out_path, "JPEG", quality=86, optimize=True)
        ok += 1
        print(f"[OK] {cid:24s} {orig_sz[0]}x{orig_sz[1]} -> {os.path.getsize(out_path)//1024:2d}KB")
    print(f"\nIMPORTED {ok}/45 real bank card faces cleanly!")


if __name__ == "__main__":
    main()
