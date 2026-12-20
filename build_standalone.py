# -*- coding: utf-8 -*-
"""
零依赖独立单文件打包器 v5.0 (100% 使用 D 盘存储与缓存)
包含全部 36 个真实官方品牌 Logo Base64 内联、双主题 SF 标志与 17 家港澳银行开户实拍攻略数据
"""
import base64
import glob
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

def to_data_uri(rel_path):
    full = os.path.join(ROOT, rel_path)
    with open(full, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    return f"data:image/png;base64,{b64}"

def strip_esm_syntax(js_code):
    js_code = re.sub(r'import\s+[\s\S]*?from\s+["\'][^"\']+["\'];?\s*', '', js_code)
    js_code = re.sub(r'\bexport\s+(const|let|var|function|async\s+function)\b', r'\1', js_code)
    return js_code

def main():
    logo_dark_b64 = to_data_uri(os.path.join("public", "logo-for-dark.png"))
    logo_light_b64 = to_data_uri(os.path.join("public", "logo-for-light.png"))
    fav_dark_b64 = to_data_uri(os.path.join("public", "favicon-dark.png"))
    fav_light_b64 = to_data_uri(os.path.join("public", "favicon-light.png"))

    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()

    with open(os.path.join(ROOT, "src", "styles", "liquid-glass.css"), "r", encoding="utf-8") as f:
        css = f.read()

    module_order = [
        "src/components/icons.js",
        "src/components/securityGuard.js",
        "src/components/liquidMorph.js",
        "src/data/promos.config.js",
        "src/data/banks.data.js",
        "src/data/bank_guides.data.js",
        "src/data/bank_cards.data.js",
        "src/data/brokers.data.js",
        "src/data/broker_tiers.data.js",
        "src/data/practical.extras.js",
        "src/components/ui.js",
        "src/components/smartIngest.js",
        "src/views/CardsAndTiersView.js",
        "src/views/BanksView.js",
        "src/views/BankDetailView.js",
        "src/views/BrokersView.js",
        "src/views/BrokerDetailView.js",
        "src/views/PromosView.js",
        "src/views/FaqView.js",
        "src/views/RemitView.js",
        "src/app.js",
    ]

    bundle_parts = ["(function() {\n'use strict';\n"]
    # 构建 34 个真实官方品牌 Logo + 28 张官网宣传图的 Base64 字典以支持离线零依赖运行
    logos_map = {}
    for png_file in glob.glob(os.path.join(ROOT, "public", "logos", "*.png")):
        lid = os.path.splitext(os.path.basename(png_file))[0]
        with open(png_file, "rb") as lf:
            logos_map[lid] = "data:image/png;base64," + base64.b64encode(lf.read()).decode("ascii")

    banners_map = {}
    for jpg_file in glob.glob(os.path.join(ROOT, "public", "banners", "*.jpg")):
        bid = os.path.splitext(os.path.basename(jpg_file))[0]
        with open(jpg_file, "rb") as bf:
            banners_map[bid] = "data:image/jpeg;base64," + base64.b64encode(bf.read()).decode("ascii")

    cards_map = {}
    for jpg_file in glob.glob(os.path.join(ROOT, "public", "cards", "*.jpg")):
        cid = os.path.splitext(os.path.basename(jpg_file))[0]
        with open(jpg_file, "rb") as cf:
            cards_map[cid] = "data:image/jpeg;base64," + base64.b64encode(cf.read()).decode("ascii")

    import json
    bundle_parts.append(f"const __INLINE_LOGOS__ = {json.dumps(logos_map)};\n")
    bundle_parts.append(f"const __INLINE_BANNERS__ = {json.dumps(banners_map)};\n")
    bundle_parts.append(f"const __INLINE_CARDS__ = {json.dumps(cards_map)};\n")

    for mod in module_order:
        with open(os.path.join(ROOT, mod), "r", encoding="utf-8") as f:
            raw = f.read()
        cleaned = strip_esm_syntax(raw)
        bundle_parts.append(f"\n/* --- Module: {mod} --- */\n" + cleaned + "\n")
    bundle_parts.append("\n})();")
    bundled_js = "".join(bundle_parts)

    # 将动态模板 `./public/logos/${xxx}.png` 与 `./public/banners/${xxx}.jpg` 替换为内联 Base64 查找
    bundled_js = re.sub(
        r'\./public/logos/\$\{([^}]+)\}\.png',
        r'${__INLINE_LOGOS__[\1] || ""}',
        bundled_js
    )
    bundled_js = re.sub(
        r'\./public/banners/\$\{([^}]+)\}\.jpg(?:\?[^"\']*)?',
        r'${__INLINE_BANNERS__[\1] || ""}',
        bundled_js
    )
    for lid, b64_uri in logos_map.items():
        bundled_js = bundled_js.replace(f"./public/logos/{lid}.png", b64_uri)
    for bid, b64_uri in banners_map.items():
        bundled_js = bundled_js.replace(f"./public/banners/{bid}.jpg", b64_uri)
    for cid, b64_uri in cards_map.items():
        bundled_js = bundled_js.replace(f"./public/cards/{cid}.jpg", b64_uri)

    for target, b64 in [
        ("./public/logo-for-dark.png?v=9.2", logo_dark_b64),
        ("./public/logo-for-light.png?v=9.2", logo_light_b64),
        ("./public/logo-for-dark.png", logo_dark_b64),
        ("./public/logo-for-light.png", logo_light_b64),
        ("./public/favicon-dark.png", fav_dark_b64),
        ("./public/favicon-light.png", fav_light_b64),
    ]:
        html = html.replace(target, b64)
        bundled_js = bundled_js.replace(target, b64)

    bundled_js = bundled_js.replace(
        'if (fav && !fav.href.startsWith("data:")) {',
        f'if (fav) {{ fav.href = theme === "light" ? "{fav_light_b64}" : "{fav_dark_b64}"; }} else if (false) {{'
    )

    html = re.sub(r'<link rel="stylesheet" href="\./src/styles/liquid-glass\.css[^"]*" />', lambda _: f"<style>\n{css}\n</style>", html)
    html = re.sub(r'<script type="module" src="\./src/app\.js[^"]*"></script>', lambda _: f"<script>\n{bundled_js}\n</script>", html)

    out_path = os.path.join(ROOT, "港卡港美股_独立离线运行版.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Standalone v8.0 offline bundle built: {out_path} ({os.path.getsize(out_path) // 1024} KB)")

if __name__ == "__main__":
    main()
