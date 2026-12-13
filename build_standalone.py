# -*- coding: utf-8 -*-
"""
零依赖独立单文件打包器 (100% 使用 D 盘存储与缓存)
将 D:\手机端 下的 index.html、CSS、全部 ES Modules 数据/视图脚本以及黑白双主题透明 Logo (Base64)
合成为单一可离线双击直开的独立文件：D:\手机端\港卡港美股_独立离线运行版.html
脱离 Antigravity、脱离 Python、脱离网络均可 100% 正常运行！
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

def to_data_uri(rel_path):
    full = os.path.join(ROOT, rel_path)
    with open(full, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    return f"data:image/png;base64,{b64}"

def strip_esm_syntax(js_code):
    # 移除单行或多行 import ... from "...";
    js_code = re.sub(r'import\s+[\s\S]*?from\s+["\'][^"\']+["\'];?\s*', '', js_code)
    # 将 export const / export function / export async function 转为普通顶层声明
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

    # 按严格拓扑依赖顺序拼接所有 JS 模块
    module_order = [
        "src/components/icons.js",
        "src/components/liquidMorph.js",
        "src/data/promos.config.js",
        "src/data/banks.data.js",
        "src/data/brokers.data.js",
        "src/data/practical.extras.js",
        "src/components/ui.js",
        "src/views/BanksView.js",
        "src/views/BankDetailView.js",
        "src/views/BrokersView.js",
        "src/views/BrokerDetailView.js",
        "src/views/PromosView.js",
        "src/views/RemitView.js",
        "src/app.js",
    ]

    bundle_parts = ["(function() {\n'use strict';\n"]
    for mod in module_order:
        with open(os.path.join(ROOT, mod), "r", encoding="utf-8") as f:
            raw = f.read()
        cleaned = strip_esm_syntax(raw)
        bundle_parts.append(f"\n/* --- Module: {mod} --- */\n" + cleaned + "\n")
    bundle_parts.append("\n})();")
    bundled_js = "".join(bundle_parts)

    # 替换所有图片路径为内联 Base64 Data URI
    for target, b64 in [
        ("./public/logo-for-dark.png", logo_dark_b64),
        ("./public/logo-for-light.png", logo_light_b64),
        ("./public/favicon-dark.png", fav_dark_b64),
        ("./public/favicon-light.png", fav_light_b64),
    ]:
        html = html.replace(target, b64)
        bundled_js = bundled_js.replace(target, b64)

    # 在离线版中也支持动态切换 Base64 Favicon
    bundled_js = bundled_js.replace(
        'if (fav && !fav.href.startsWith("data:")) {',
        f'if (fav) {{ fav.href = theme === "light" ? "{fav_light_b64}" : "{fav_dark_b64}"; }} else if (false) {{'
    )

    # 内联 CSS 与打包后的 JS
    html = html.replace('<link rel="stylesheet" href="./src/styles/liquid-glass.css?v=3.0" />', f"<style>\n{css}\n</style>")
    html = html.replace('<script type="module" src="./src/app.js?v=3.0"></script>', f"<script>\n{bundled_js}\n</script>")

    out_path = os.path.join(ROOT, "港卡港美股_独立离线运行版.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Standalone offline bundle built: {out_path} ({os.path.getsize(out_path) // 1024} KB)")

if __name__ == "__main__":
    main()
