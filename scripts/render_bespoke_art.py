# -*- coding: utf-8 -*-
"""
28 家机构专属高审美品牌平面图形艺术渲染器 (v8.5)
- hsbc: 完整无裁切呈现用户提供的几何多面体狮子卡面 + 完整 HSBC 标志（绝不切字！）
- zabank: 完整呈现用户提供的薄荷绿 3D 品牌视觉
- tiger / cmbwl: 沿用高端定制平面艺术图
- 其余 24 家机构: 全部逐一量身定制专属品牌符号 SVG 平面艺术（中银大厦几何棱镜、富途低多边形金牛、长桥跨海大桥、
  渣打双色飘带、星展六角星芒、花旗红蓝拱弧、平安3D金库、澳门金莲花、大象极简白板+几何折纸大象+Logo 等），
  由本机 Edge 2x Retina 渲染，呈现顶级金融 App 视觉水准！
"""
import base64
import os
import subprocess
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "banners")
LOGO_DIR = os.path.join(ROOT, "public", "logos")
CACHE_DIR = os.path.join(ROOT, ".cache", "temp")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(CACHE_DIR, exist_ok=True)

EDGE_EXE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
W, H = 720, 300

HSBC_SRC = r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\.user_uploaded\media_1797317549746_89779268.jpg"
ZA_SRC = r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\.user_uploaded\media_1797317551870_0f8edd86.jpg"
TIGER_SRC = r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\tiger_1797308014192.jpg"
CMBWL_SRC = r"C:\Users\Administrator\.gemini\antigravity\brain\4ec1b669-04da-4449-a3f9-28926f5eb54e\cmbwl_banner_1797308016007.jpg"


def logo_b64(eid):
    p = os.path.join(LOGO_DIR, f"{eid}.png")
    if not os.path.exists(p):
        return ""
    with open(p, "rb") as f:
        return "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")


def save_hsbc_unclipped():
    """完整保留汇丰几何多面体四狮与右上角完整 HSBC 标志，绝不裁切任何边缘！"""
    im = Image.open(HSBC_SRC).convert("RGB")
    # 按完整高度 H=300 等比缩放（保留 100% 顶部 HSBC 与底部狮鬃）
    target_h = H - 8
    scale_w = int(im.width * (target_h / float(im.height)))
    resized = im.resize((scale_w, target_h), Image.Resampling.LANCZOS)

    # 左侧柔和延展银灰几何雾底，让汇丰整张卡优雅靠右完整呈现
    canvas = Image.new("RGB", (W, H), (235, 237, 240))
    # 用原图左侧边缘条做平滑渐变过渡底
    left_strip = resized.crop((0, 0, 40, target_h)).resize((W - scale_w + 60, H), Image.Resampling.BILINEAR)
    left_strip = left_strip.filter(ImageFilter.GaussianBlur(radius=24))
    # 提亮左侧过渡区以保持卡片左侧文字清晰
    white_bg = Image.new("RGB", left_strip.size, (248, 249, 251))
    left_strip = Image.blend(left_strip, white_bg, 0.72)
    canvas.paste(left_strip, (0, 0))

    # 在右侧完整贴入未裁切的汇丰狮子卡，左边缘做 44px 羽化无缝过渡
    x_pos = W - scale_w - 6
    mask = Image.new("L", (scale_w, target_h), 255)
    for x in range(44):
        a = int(255 * (x / 44.0))
        for y in range(target_h):
            mask.putpixel((x, y), a)
    canvas.paste(resized, (x_pos, 4), mask)
    canvas.save(os.path.join(OUT_DIR, "hsbc.jpg"), "JPEG", quality=90, optimize=True)


def save_za_clean():
    im = Image.open(ZA_SRC).convert("RGB")
    bg_color = im.getpixel((12, 12))
    canvas = Image.new("RGB", (W, H), bg_color)
    scale_w = int(im.width * (H / float(im.height)))
    resized = im.resize((scale_w, H), Image.Resampling.LANCZOS)
    canvas.paste(resized, (W - scale_w - 22, 0))
    canvas.save(os.path.join(OUT_DIR, "zabank.jpg"), "JPEG", quality=90, optimize=True)


def save_cover(eid, src):
    im = Image.open(src).convert("RGB")
    tr = W / float(H)
    cr = im.width / float(im.height)
    if cr > tr:
        nw = int(im.height * tr)
        im = im.crop(((im.width - nw) // 2, 0, (im.width + nw) // 2, im.height))
    else:
        nh = int(im.width / tr)
        top = max(0, int((im.height - nh) * 0.20))
        im = im.crop((0, top, im.width, top + nh))
    im.resize((W, H), Image.Resampling.LANCZOS).save(os.path.join(OUT_DIR, f"{eid}.jpg"), "JPEG", quality=90, optimize=True)


def build_svg_cards():
    """24 张独立手绘级专属品牌符号 SVG 平面艺术（每一张都有独一无二的品牌视觉核心）"""
    ele_logo = logo_b64("elebank")
    elesec_logo = logo_b64("elephantsec")

    cards = {
        # 1. 中银香港：贝聿铭中银大厦经典三角几何棱镜（低多边形红银白，对标汇丰多面体质感！）
        "bochk": f"""
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffafb"/><stop offset="60%" stop-color="#fceef1"/><stop offset="100%" stop-color="#f7d5dd"/></linearGradient>
            <linearGradient id="red1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d61f42"/><stop offset="100%" stop-color="#8f0d27"/></linearGradient>
            <linearGradient id="red2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f05a74"/><stop offset="100%" stop-color="#b81434"/></linearGradient>
            <linearGradient id="silv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#d8dde6"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <!-- 贝聿铭中银大厦经典斜切三角玻璃幕墙棱镜 -->
          <g transform="translate(380, -10)">
            <polygon points="150,15 245,115 150,115" fill="url(#red1)"/>
            <polygon points="150,15 150,115 65,115" fill="url(#silv)"/>
            <polygon points="65,115 150,115 150,215" fill="url(#red2)"/>
            <polygon points="150,115 245,115 150,215" fill="#fff5f7"/>
            <polygon points="245,115 320,195 150,215" fill="url(#red1)" opacity="0.92"/>
            <polygon points="65,115 150,215 45,295" fill="#e6eaef"/>
            <polygon points="150,215 320,195 275,315" fill="url(#red2)" opacity="0.86"/>
            <polygon points="150,215 275,315 45,295" fill="#ffffff" opacity="0.88"/>
            <polyline points="150,15 150,315" stroke="#ffffff" stroke-width="2.5" opacity="0.85"/>
            <polyline points="65,115 245,115 150,215 65,115" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.9"/>
            <line x1="150" y1="15" x2="150" y2="0" stroke="#b81434" stroke-width="3"/>
          </g>
        </svg>""",

        # 2. 平安数字银行：3D 等距琥珀金数字金库 & 阶梯高息光柱（对标众安 3D 金融风）
        "paobank": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffcf7"/><stop offset="65%" stop-color="#fff0df"/><stop offset="100%" stop-color="#ffd9b3"/></linearGradient>
            <linearGradient id="or1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff9442"/><stop offset="100%" stop-color="#ea580c"/></linearGradient>
            <linearGradient id="or2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd28a"/><stop offset="100%" stop-color="#f97316"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <!-- 3D 等距高息增长柱阵 + 金属金库块 -->
          <g transform="translate(415, 28)">
            <polygon points="130,220 270,155 150,95 10,160" fill="#ffedd5" stroke="#ffffff" stroke-width="2"/>
            <!-- 柱 1 -->
            <polygon points="55,155 95,135 95,205 55,225" fill="#fb923c"/>
            <polygon points="15,135 55,155 55,225 15,205" fill="#fdba74"/>
            <polygon points="55,115 95,135 55,155 15,135" fill="#fff7ed"/>
            <!-- 柱 2 -->
            <polygon points="125,115 170,92 170,192 125,215" fill="url(#or1)"/>
            <polygon points="80,92 125,115 125,215 80,192" fill="url(#or2)"/>
            <polygon points="125,70 170,92 125,115 80,92" fill="#ffffff"/>
            <!-- 柱 3 旗舰主塔 -->
            <polygon points="205,58 255,34 255,174 205,198" fill="#c2410c"/>
            <polygon points="155,34 205,58 205,198 155,174" fill="url(#or1)"/>
            <polygon points="205,10 255,34 205,58 155,34" fill="#ffedd5"/>
            <circle cx="205" cy="95" r="22" fill="none" stroke="#ffffff" stroke-width="3.5" opacity="0.85"/>
            <circle cx="205" cy="95" r="8" fill="#ffffff" opacity="0.9"/>
          </g>
        </svg>""",

        # 3. 恒生银行：翡翠绿金属黑卡扇形叠放 + 玉石切面光带
        "hangseng": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7fdf9"/><stop offset="60%" stop-color="#e3f8ec"/><stop offset="100%" stop-color="#bfead3"/></linearGradient>
            <linearGradient id="jade" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#065f46"/></linearGradient>
            <linearGradient id="mint" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#047857"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <!-- 扇形双金属卡 -->
          <g transform="translate(430, 35) rotate(-14)">
            <rect x="30" y="38" width="215" height="136" rx="16" fill="url(#mint)" opacity="0.72" transform="rotate(14 130 100)"/>
            <rect x="0" y="20" width="225" height="142" rx="16" fill="url(#jade)" stroke="#a7f3d0" stroke-width="2"/>
            <rect x="24" y="54" width="34" height="26" rx="5" fill="#fde68a" opacity="0.9"/>
            <circle cx="172" cy="126" r="16" fill="#ef4444" opacity="0.88"/>
            <circle cx="192" cy="126" r="16" fill="#f59e0b" opacity="0.88"/>
            <path d="M0,115 Q110,65 225,95 L225,162 L0,162 Z" fill="#ffffff" opacity="0.12"/>
          </g>
        </svg>""",

        # 4. 工银亚洲：帝王红金方孔古钱币几何光环（高贵金融对称美学）
        "icbca": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffafa"/><stop offset="60%" stop-color="#feecef"/><stop offset="100%" stop-color="#f9cdd4"/></linearGradient>
            <linearGradient id="crimson" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e11d48"/><stop offset="100%" stop-color="#9f1239"/></linearGradient>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fcd34d"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(560, 140)">
            <circle r="138" fill="none" stroke="url(#crimson)" stroke-width="1.5" opacity="0.28"/>
            <circle r="108" fill="url(#crimson)" opacity="0.14"/>
            <circle r="86" fill="none" stroke="url(#crimson)" stroke-width="16" opacity="0.88"/>
            <circle r="66" fill="none" stroke="url(#gold)" stroke-width="2.5" opacity="0.9"/>
            <rect x="-26" y="-26" width="52" height="52" rx="6" fill="none" stroke="url(#crimson)" stroke-width="10"/>
            <line x1="-18" y1="0" x2="18" y2="0" stroke="url(#gold)" stroke-width="4" stroke-linecap="round"/>
          </g>
        </svg>""",

        # 5. 建行亚洲：皇家蓝宝石几何方圆水晶棱镜
        "ccba": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fbff"/><stop offset="60%" stop-color="#e3f0ff"/><stop offset="100%" stop-color="#bdd9ff"/></linearGradient>
            <linearGradient id="sap" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
            <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(555, 140)">
            <polygon points="0,-115 105,-55 105,55 0,115 -105,55 -105,-55" fill="url(#ice)" opacity="0.22"/>
            <circle r="84" fill="url(#sap)" opacity="0.88"/>
            <path d="M0,-84 A84,84 0 0,1 84,0 L0,0 Z" fill="url(#ice)" opacity="0.55"/>
            <rect x="-26" y="-26" width="52" height="52" rx="7" fill="#ffffff" transform="rotate(45)"/>
            <rect x="-14" y="-14" width="28" height="28" rx="4" fill="url(#sap)" transform="rotate(45)"/>
          </g>
        </svg>""",

        # 6. 渣打香港：标志性蓝绿双色交织流体 S 丝带（极高辨识度！）
        "sc": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6fcfb"/><stop offset="55%" stop-color="#e0f7f1"/><stop offset="100%" stop-color="#c9e8ff"/></linearGradient>
            <linearGradient id="scg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/></linearGradient>
            <linearGradient id="scb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(410, 12)">
            <path d="M60,25 C170,15 240,85 160,150 C90,205 170,265 275,235" fill="none" stroke="url(#scb)" stroke-width="34" stroke-linecap="round" opacity="0.88"/>
            <path d="M235,35 C120,25 75,105 155,155 C235,205 150,275 45,245" fill="none" stroke="url(#scg)" stroke-width="34" stroke-linecap="round" opacity="0.88"/>
            <path d="M235,35 C120,25 75,105 155,155" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
          </g>
        </svg>""",

        # 7. 澳门蚂蚁银行：璀璨金莲花几何花瓣 + 科技蓝波浪
        "antbank_mo": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7fbff"/><stop offset="60%" stop-color="#e3f1ff"/><stop offset="100%" stop-color="#d2e7ff"/></linearGradient>
            <linearGradient id="lotus" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
            <linearGradient id="antb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1677ff"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(560, 175)">
            <path d="M0,0 C-35,-55 -35,-125 0,-150 C35,-125 35,-55 0,0 Z" fill="url(#lotus)" opacity="0.92"/>
            <path d="M0,0 C-55,-30 -105,-80 -95,-118 C-55,-110 -15,-60 0,0 Z" fill="url(#lotus)" opacity="0.72"/>
            <path d="M0,0 C55,-30 105,-80 95,-118 C55,-110 15,-60 0,0 Z" fill="url(#lotus)" opacity="0.72"/>
            <path d="M-135,18 Q-65,-12 0,18 T135,18" fill="none" stroke="url(#antb)" stroke-width="14" stroke-linecap="round" opacity="0.86"/>
            <path d="M-110,44 Q-50,20 0,44 T110,44" fill="none" stroke="url(#antb)" stroke-width="8" stroke-linecap="round" opacity="0.45"/>
          </g>
        </svg>""",

        # 8. 蚂蚁银行香港：3D 悬浮科技蓝透明水晶方块矩阵
        "antbank": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5faff"/><stop offset="60%" stop-color="#dff0ff"/><stop offset="100%" stop-color="#bde0ff"/></linearGradient>
            <linearGradient id="cb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
            <linearGradient id="cb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e40af"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(450, 26)">
            <!-- 主水晶魔方 -->
            <polygon points="115,28 195,68 115,108 35,68" fill="#bae6fd"/>
            <polygon points="35,68 115,108 115,198 35,158" fill="url(#cb1)"/>
            <polygon points="195,68 115,108 115,198 195,158" fill="url(#cb2)"/>
            <!-- 悬浮小晶块 -->
            <g transform="translate(-52, 84) scale(0.45)">
              <polygon points="115,28 195,68 115,108 35,68" fill="#ffffff"/>
              <polygon points="35,68 115,108 115,198 35,158" fill="#60a5fa"/>
              <polygon points="195,68 115,108 115,198 195,158" fill="#1d4ed8"/>
            </g>
            <g transform="translate(145, -18) scale(0.38)">
              <polygon points="115,28 195,68 115,108 35,68" fill="#e0f2fe"/>
              <polygon points="35,68 115,108 115,198 35,158" fill="#38bdf8"/>
              <polygon points="195,68 115,108 115,198 195,158" fill="#2563eb"/>
            </g>
          </g>
        </svg>""",

        # 9. 汇立银行 WeLab：霓虹靛蓝紫流体丝带 + 极简无卡号金属卡
        "welab": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8f8ff"/><stop offset="60%" stop-color="#eae8ff"/><stop offset="100%" stop-color="#d5d0ff"/></linearGradient>
            <linearGradient id="wc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <path d="M360,280 C440,120 560,210 720,40 L720,300 Z" fill="url(#wc)" opacity="0.16"/>
          <g transform="translate(455, 48) rotate(-10)">
            <rect width="215" height="134" rx="18" fill="url(#wc)" stroke="#ffffff" stroke-width="2.5"/>
            <circle cx="176" cy="40" r="24" fill="#c4b5fd" opacity="0.35"/>
            <rect x="24" y="48" width="32" height="24" rx="5" fill="#e0e7ff"/>
            <path d="M24,104 L110,104" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
          </g>
        </svg>""",

        # 10. 大象银行：纯净高级白板 + 雕塑感几何折纸大象 + 官方大象 Logo（完全按用户要求！）
        "elebank": f"""
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#faf9ff"/><stop offset="100%" stop-color="#f0ecff"/></linearGradient>
            <linearGradient id="el1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#5b21b6"/></linearGradient>
            <linearGradient id="el2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <!-- 极简几何低多边形大象剪影 -->
          <g transform="translate(430, 32) scale(0.92)">
            <polygon points="75,60 155,35 190,85 110,130" fill="url(#el1)"/>
            <polygon points="155,35 225,55 245,115 190,85" fill="url(#el2)"/>
            <polygon points="245,115 268,175 248,205 228,170 218,125" fill="url(#el1)"/>
            <polygon points="190,85 245,115 210,155 155,145" fill="#6d28d9"/>
            <polygon points="75,60 110,130 65,165 35,115" fill="#a78bfa"/>
            <polygon points="110,130 155,145 142,215 105,215" fill="url(#el1)"/>
            <polygon points="168,145 208,155 200,215 166,215" fill="#4c1d95"/>
            <polygon points="222,128 242,145 215,158" fill="#ffffff"/>
          </g>
          {f'<image href="{ele_logo}" x="620" y="24" width="66" height="66" opacity="0.92"/>' if ele_logo else ''}
        </svg>""",

        # 11. 信银国际：奢华红宝石与香槟金百褶建筑扇翼
        "cncbi": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbfb"/><stop offset="65%" stop-color="#fceef0"/><stop offset="100%" stop-color="#f5d0d6"/></linearGradient>
            <linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#be123c"/><stop offset="100%" stop-color="#881337"/></linearGradient>
            <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(580, 250)">
            <polygon points="0,0 -210,-155 -150,-210" fill="url(#rb)" opacity="0.82"/>
            <polygon points="0,0 -135,-218 -60,-238" fill="url(#cg)" opacity="0.88"/>
            <polygon points="0,0 -45,-240 35,-232" fill="url(#rb)" opacity="0.94"/>
            <polygon points="0,0 50,-225 120,-185" fill="url(#cg)" opacity="0.72"/>
          </g>
        </svg>""",

        # 12. 大新银行：皇家蓝与珍珠银扬帆风帆几何群
        "dahsing": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fbff"/><stop offset="60%" stop-color="#e5effc"/><stop offset="100%" stop-color="#c3daf8"/></linearGradient>
            <linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(425, 22)">
            <path d="M120,235 Q125,85 215,15 Q235,125 225,235 Z" fill="url(#b1)" opacity="0.9"/>
            <path d="M45,235 Q65,125 135,68 Q145,155 130,235 Z" fill="#60a5fa" opacity="0.75"/>
            <path d="M15,242 Q135,212 265,242" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
          </g>
        </svg>""",

        # 13. 星展银行 DBS：标志性猩红六角星芒几何爆发
        "dbs": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fafafa"/><stop offset="60%" stop-color="#f4f4f6"/><stop offset="100%" stop-color="#fde4e6"/></linearGradient>
            <linearGradient id="dr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#b91c1c"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(565, 140)">
            <polygon points="0,-115 24,-38 100,-58 42,0 100,58 24,38 0,115 -24,38 -100,58 -42,0 -100,-58 -24,-38" fill="url(#dr)" opacity="0.92"/>
            <polygon points="0,-62 14,-20 55,-30 22,0 55,30 14,20 0,62 -14,20 -55,30 -22,0 -55,-30 -14,-20" fill="#ffffff" opacity="0.28"/>
            <circle r="14" fill="#ffffff"/>
          </g>
        </svg>""",

        # 14. 花旗香港 Citi：经典花旗红拱弧 + 尊贵私人银行蓝光带
        "citi": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7faff"/><stop offset="60%" stop-color="#e3eeff"/><stop offset="100%" stop-color="#c6dcff"/></linearGradient>
            <linearGradient id="cb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#003b70"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(410, 45)">
            <path d="M25,130 A145,105 0 0,1 275,130" fill="none" stroke="#ef4444" stroke-width="22" stroke-linecap="round"/>
            <rect x="40" y="152" width="220" height="22" rx="11" fill="url(#cb)" opacity="0.9"/>
            <rect x="70" y="188" width="160" height="16" rx="8" fill="#0284c7" opacity="0.55"/>
          </g>
        </svg>""",

        # 15. 盈立证券 uSMART：电光蓝 3D 上升 K 线棱柱 + 闪电箭头
        "usmart": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6fbff"/><stop offset="60%" stop-color="#e1f2ff"/><stop offset="100%" stop-color="#bfe2ff"/></linearGradient>
            <linearGradient id="ub" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(430, 34)">
            <rect x="18" y="148" width="36" height="82" rx="8" fill="#60a5fa" opacity="0.72"/>
            <rect x="74" y="108" width="36" height="122" rx="8" fill="#3b82f6" opacity="0.82"/>
            <rect x="130" y="72" width="36" height="158" rx="8" fill="url(#ub)"/>
            <rect x="186" y="28" width="36" height="202" rx="8" fill="#1d4ed8"/>
            <polyline points="20,126 92,88 148,54 208,16" fill="none" stroke="#06b6d4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <polygon points="218,8 192,12 208,32" fill="#06b6d4"/>
          </g>
        </svg>""",

        # 16. 复星国际证券：奢华香槟金浑天仪全球星环 + 深海军蓝菱晶
        "fosun": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdfcf8"/><stop offset="60%" stop-color="#f7f0df"/><stop offset="100%" stop-color="#e8d8b5"/></linearGradient>
            <linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eab308"/><stop offset="100%" stop-color="#a16207"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(560, 145)">
            <ellipse rx="115" ry="44" fill="none" stroke="url(#fg)" stroke-width="5" transform="rotate(-24)"/>
            <ellipse rx="115" ry="44" fill="none" stroke="#1e3a8a" stroke-width="4" opacity="0.72" transform="rotate(28)"/>
            <circle r="54" fill="none" stroke="url(#fg)" stroke-width="3" opacity="0.65"/>
            <polygon points="0,-42 36,0 0,42 -36,0" fill="#1e3a8a" opacity="0.9"/>
            <polygon points="0,-24 20,0 0,24 -20,0" fill="url(#fg)"/>
          </g>
        </svg>""",

        # 17. 长桥证券 Longbridge：建筑美学金色斜拉跨海大桥平面插画
        "longbridge": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fbff"/><stop offset="60%" stop-color="#e6efff"/><stop offset="100%" stop-color="#d7e4fb"/></linearGradient>
            <linearGradient id="brg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(360, 20)">
            <!-- 桥塔 -->
            <rect x="175" y="18" width="14" height="215" rx="4" fill="#1e3a8a"/>
            <!-- 斜拉索 -->
            <line x1="182" y1="30" x2="25" y2="195" stroke="#d97706" stroke-width="2.5" opacity="0.85"/>
            <line x1="182" y1="58" x2="65" y2="195" stroke="#d97706" stroke-width="2.5" opacity="0.85"/>
            <line x1="182" y1="88" x2="108" y2="195" stroke="#d97706" stroke-width="2.5" opacity="0.85"/>
            <line x1="182" y1="30" x2="345" y2="195" stroke="#2563eb" stroke-width="2.5" opacity="0.85"/>
            <line x1="182" y1="58" x2="305" y2="195" stroke="#2563eb" stroke-width="2.5" opacity="0.85"/>
            <line x1="182" y1="88" x2="260" y2="195" stroke="#2563eb" stroke-width="2.5" opacity="0.85"/>
            <!-- 主桥面 -->
            <path d="M5,200 Q182,178 355,200" fill="none" stroke="url(#brg)" stroke-width="10" stroke-linecap="round"/>
            <path d="M40,224 Q182,212 325,224" fill="none" stroke="#60a5fa" stroke-width="4" opacity="0.45"/>
          </g>
        </svg>""",

        # 18. 富途牛牛 Futu：几何低多边形钴蓝+活力橙金牛头（精准呼应汇丰多面体狮子！）
        "futu": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7fbff"/><stop offset="60%" stop-color="#e3f0ff"/><stop offset="100%" stop-color="#ffe7cc"/></linearGradient>
            <linearGradient id="fb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
            <linearGradient id="fo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb923c"/><stop offset="100%" stop-color="#ea580c"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <!-- 低多边形几何公牛头 -->
          <g transform="translate(430, 26)">
            <!-- 左牛角 / 右牛角 -->
            <polygon points="35,45 88,82 72,102 15,72" fill="url(#fo)"/>
            <polygon points="235,45 182,82 198,102 255,72" fill="url(#fo)"/>
            <!-- 牛额与脸部多面体 -->
            <polygon points="88,82 135,62 182,82 135,128" fill="url(#fb)"/>
            <polygon points="88,82 135,128 96,178 68,125" fill="#1d4ed8"/>
            <polygon points="182,82 135,128 174,178 202,125" fill="#3b82f6"/>
            <polygon points="135,128 174,178 135,222 96,178" fill="#1e3a8a"/>
            <polygon points="108,186 162,186 135,228" fill="url(#fo)"/>
            <!-- 高光晶面线条 -->
            <polyline points="88,82 135,128 182,82" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6"/>
          </g>
        </svg>""",

        # 19. 华盛证券：落日橙金 3D 阶梯上升财富方阵
        "valuable": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbf7"/><stop offset="60%" stop-color="#ffedd9"/><stop offset="100%" stop-color="#ffd2a6"/></linearGradient>
            <linearGradient id="vo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb923c"/><stop offset="100%" stop-color="#c2410c"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(425, 40)">
            <polygon points="20,195 100,195 100,145 160,145 160,95 220,95 220,35 270,35 270,225 20,225" fill="url(#vo)" opacity="0.9"/>
            <polygon points="20,195 100,195 100,145 160,145 160,95 220,95 220,35" fill="none" stroke="#ffffff" stroke-width="4"/>
          </g>
        </svg>""",

        # 20. 盈透证券 IBKR：华尔街经典猩红斜切菱柱 + 全球经纬地球网
        "ibkr": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbfbfd"/><stop offset="65%" stop-color="#eef0f5"/><stop offset="100%" stop-color="#f7d7dc"/></linearGradient>
            <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(555, 145)">
            <circle r="102" fill="none" stroke="#475569" stroke-width="2" opacity="0.35"/>
            <ellipse rx="52" ry="102" fill="none" stroke="#475569" stroke-width="2" opacity="0.35"/>
            <line x1="-102" y1="0" x2="102" y2="0" stroke="#475569" stroke-width="2" opacity="0.3"/>
            <polygon points="-45,95 25,-95 65,-95 -5,95" fill="url(#ir)" opacity="0.92"/>
            <circle cx="48" cy="24" r="24" fill="url(#ir)" opacity="0.88"/>
          </g>
        </svg>""",

        # 21. 涨乐全球通 (华泰)：猩红金双翼上升动能波纹
        "huatai": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffafa"/><stop offset="60%" stop-color="#fdebed"/><stop offset="100%" stop-color="#fbd2d6"/></linearGradient>
            <linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e11d48"/><stop offset="100%" stop-color="#9f1239"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(410, 26)">
            <path d="M15,215 Q130,175 265,25 Q225,135 125,215 Z" fill="url(#hr)" opacity="0.9"/>
            <path d="M65,235 Q165,200 285,82 Q245,175 165,235 Z" fill="#f59e0b" opacity="0.72"/>
          </g>
        </svg>""",

        # 22. 大象财富：纯净高级白板 + 奢华拉丝金几何大象 + 官方 Logo
        "elephantsec": f"""
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#fdfcf8"/><stop offset="100%" stop-color="#f5ecd8"/></linearGradient>
            <linearGradient id="eg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eab308"/><stop offset="100%" stop-color="#a16207"/></linearGradient>
            <linearGradient id="eg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#ca8a04"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(425, 32) scale(0.92)">
            <polygon points="75,60 155,35 190,85 110,130" fill="url(#eg1)"/>
            <polygon points="155,35 225,55 245,115 190,85" fill="url(#eg2)"/>
            <polygon points="245,115 268,175 248,205 228,170 218,125" fill="url(#eg1)"/>
            <polygon points="190,85 245,115 210,155 155,145" fill="#92400e"/>
            <polygon points="75,60 110,130 65,165 35,115" fill="#fcd34d"/>
            <polygon points="110,130 155,145 142,215 105,215" fill="url(#eg1)"/>
            <polygon points="168,145 208,155 200,215 166,215" fill="#78350f"/>
            <polygon points="222,128 242,145 215,158" fill="#ffffff"/>
          </g>
          {f'<image href="{elesec_logo}" x="620" y="24" width="66" height="66" opacity="0.92"/>' if elesec_logo else ''}
        </svg>""",

        # 23. 平安证券：深圳平安金融中心经典锥形尖塔几何光棱
        "pingansec": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbf7"/><stop offset="60%" stop-color="#ffeedb"/><stop offset="100%" stop-color="#ffd4ab"/></linearGradient>
            <linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#9a3412"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(515, 10)">
            <polygon points="55,12 108,280 55,280" fill="url(#pt)"/>
            <polygon points="55,12 55,280 2,280" fill="#fb923c"/>
            <line x1="55" y1="12" x2="55" y2="280" stroke="#ffffff" stroke-width="2.5" opacity="0.85"/>
            <line x1="20" y1="185" x2="90" y2="185" stroke="#ffffff" stroke-width="2" opacity="0.5"/>
            <line x1="30" y1="130" x2="80" y2="130" stroke="#ffffff" stroke-width="2" opacity="0.5"/>
          </g>
        </svg>""",

        # 24. 胜利证券 Victory：皇家海军蓝 + 拉丝金几何胜利 V 翼徽章
        "victory": """
        <svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8faff"/><stop offset="60%" stop-color="#e5edfb"/><stop offset="100%" stop-color="#f3e5c3"/></linearGradient>
            <linearGradient id="vn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#172554"/></linearGradient>
            <linearGradient id="vg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
          </defs>
          <rect width="720" height="300" fill="url(#bg)"/>
          <g transform="translate(430, 34)">
            <polygon points="25,28 75,28 135,195 195,28 245,28 158,232 112,232" fill="url(#vn)" opacity="0.92"/>
            <polygon points="135,140 195,28 245,28 158,232" fill="url(#vg)" opacity="0.9"/>
          </g>
        </svg>""",
    }
    return cards


def main():
    # 1. 处理 4 张直接高颜值原图（汇丰完整无裁切 + 众安3D + 老虎几何猛虎 + 招商永隆丝绸）
    save_hsbc_unclipped()
    print("[DIRECT-UNCLIPPED] hsbc.jpg (complete lions + full HSBC logo)")
    save_za_clean()
    print("[DIRECT-CLEAN]     zabank.jpg (complete 3D mint art)")
    save_cover("tiger", TIGER_SRC)
    save_cover("cmbwl", CMBWL_SRC)
    print("[DIRECT-STUDIO]    tiger.jpg & cmbwl.jpg")

    # 2. 用本机 Edge 2x Retina 渲染 24 张专属品牌平面艺术图（一次性拼在单页，2秒渲染完！）
    cards = build_svg_cards()
    ids = list(cards.keys())
    blocks = []
    for eid in ids:
        blocks.append(f'<div class="card" id="c_{eid}">{cards[eid]}</div>')

    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
      *{{margin:0;padding:0;box-sizing:border-box}}
      body{{width:{W}px;background:#fff}}
      .card{{width:{W}px;height:{H}px;overflow:hidden;display:block}}
      .card svg{{width:{W}px;height:{H}px;display:block}}
    </style></head><body>{"".join(blocks)}</body></html>"""

    html_path = os.path.join(CACHE_DIR, "bespoke_art_sheet.html")
    png_path = os.path.join(CACHE_DIR, "bespoke_art_sheet.png")
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(html)

    total_h = H * len(ids)
    cmd = [
        EDGE_EXE,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=2",
        f"--window-size={W},{total_h}",
        f"--screenshot={png_path}",
        "file:///" + html_path.replace("\\", "/"),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    sheet = Image.open(png_path).convert("RGB")
    scale = sheet.width / float(W)
    for idx, eid in enumerate(ids):
        y0 = int(round(idx * H * scale))
        y1 = int(round((idx + 1) * H * scale))
        crop = sheet.crop((0, y0, sheet.width, y1)).resize((W, H), Image.Resampling.LANCZOS)
        crop.save(os.path.join(OUT_DIR, f"{eid}.jpg"), "JPEG", quality=90, optimize=True)
    print(f"[EDGE-2X-RETINA]   Rendered all {len(ids)} unique bespoke brand artworks -> 28/28 DONE!")


if __name__ == "__main__":
    main()
