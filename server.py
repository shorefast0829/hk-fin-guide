# -*- coding: utf-8 -*-
"""
shorefast 港澳银行 & 港美券商本地预览 + 小红书/抖音链接智能解析与网站改进持久化服务 (端口 8799)
100% 运行并落盘于 D:\手机端，绝不绕过任何平台验证码或反爬门禁，仅解析公开分享页面元信息并持久化改进补丁。
"""
import html as html_lib
import http.server
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
CACHE_TEMP = os.path.join(ROOT, ".cache", "temp")
os.makedirs(CACHE_TEMP, exist_ok=True)
os.environ["TEMP"] = CACHE_TEMP
os.environ["TMP"] = CACHE_TEMP
os.environ["PYTHONPYCACHEPREFIX"] = os.path.join(ROOT, ".cache", "pycache")

INGEST_JSON_PATH = os.path.join(ROOT, "src", "data", "custom_ingestions.json")


def extract_first_url(raw_text: str) -> str:
    m = re.search(r"https?://[^\s<>\"'，。！？；）】\]]+", raw_text or "")
    return m.group(0).rstrip(".,;!?)】]") if m else ""


def fetch_public_share_metadata(url: str) -> dict:
    """
    仅按常规浏览器请求读取公开分享链接的标题与摘要元信息（遇登录墙/验证码立即停止并返回公开部分）。
    """
    result = {
        "inputUrl": url,
        "resolvedUrl": url,
        "platform": "xiaohongshu" if ("xiaohongshu.com" in url or "xhslink.com" in url) else (
            "douyin" if ("douyin.com" in url or "iesdouyin.com" in url) else "web"
        ),
        "title": "",
        "description": "",
        "extraSnippets": [],
        "gatedHint": ""
    }
    if not url:
        return result

    headers = {
        "User-Agent": (
            "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) "
            "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
        ),
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9"
    }
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as resp:
            final_url = resp.geturl()
            result["resolvedUrl"] = final_url
            if "xiaohongshu.com" in final_url or "xhslink.com" in final_url:
                result["platform"] = "xiaohongshu"
            elif "douyin.com" in final_url or "iesdouyin.com" in final_url:
                result["platform"] = "douyin"
            raw_bytes = resp.read(350_000)
            page = raw_bytes.decode("utf-8", errors="ignore")
    except Exception as exc:
        result["gatedHint"] = f"链接公开抓取受限（{exc}），已结合您粘贴的分享口令/补充文本进行智能识别。"
        return result

    # 检测是否遇到平台验证码或登录拦截页（绝不绕过，直接礼貌提示）
    if any(k in page for k in ["验证码", "安全验证", "captcha", "verify_center", "请完成验证"]):
        result["gatedHint"] = "目标链接受平台登录或安全验证保护，未做绕过；已结合公开元信息与您输入的口令/文案识别（可补充粘贴正文要点获得更细颗粒度）。"

    def meta_val(patterns):
        for pat in patterns:
            m = re.search(pat, page, flags=re.IGNORECASE | re.DOTALL)
            if m:
                val = html_lib.unescape(re.sub(r"\s+", " ", m.group(1)).strip())
                if val and val not in ("抖音", "小红书", "小红书 - 你的生活指南"):
                    return val
        return ""

    result["title"] = meta_val([
        r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:title["\']',
        r'<meta[^>]+name=["\']title["\'][^>]+content=["\']([^"\']+)["\']',
        r"<title[^>]*>([^<]+)</title>"
    ])
    result["description"] = meta_val([
        r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:description["\']',
        r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']'
    ])

    # 提取公开 SSR JSON 中的 desc / title 字段（如抖音分享页 / 小红书公开分享页）
    for pat in [r'"desc"\s*:\s*"([^"]{6,800})"', r'"title"\s*:\s*"([^"]{4,200})"']:
        for m in re.finditer(pat, page):
            txt = m.group(1)
            try:
                txt = bytes(txt, "utf-8").decode("unicode_escape").encode("latin1").decode("utf-8", errors="ignore")
            except Exception:
                pass
            txt = html_lib.unescape(txt).strip()
            if len(txt) >= 6 and txt not in result["extraSnippets"] and "function(" not in txt:
                result["extraSnippets"].append(txt)
            if len(result["extraSnippets"]) >= 6:
                break

    return result


def load_ingestions() -> list:
    if not os.path.exists(INGEST_JSON_PATH):
        return []
    try:
        with open(INGEST_JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def save_ingestions(items: list):
    os.makedirs(os.path.dirname(INGEST_JSON_PATH), exist_ok=True)
    with open(INGEST_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
    # 自动重新打包零依赖离线单文件版 HTML
    build_script = os.path.join(ROOT, "build_standalone.py")
    if os.path.exists(build_script):
        try:
            subprocess.run([sys.executable, build_script], cwd=ROOT, timeout=20, check=False)
        except Exception:
            pass


class SmartPortalHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def _send_json(self, payload: dict, status: int = 200):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/ingestions":
            self._send_json({"ok": True, "backend": True, "items": load_ingestions()})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0") or "0")
        body_raw = self.rfile.read(length).decode("utf-8", errors="ignore") if length > 0 else "{}"
        try:
            payload = json.loads(body_raw)
        except Exception:
            payload = {}

        if parsed.path == "/api/parse-link":
            raw_input = str(payload.get("rawInput", "")).strip()
            extra_text = str(payload.get("extraText", "")).strip()
            url = extract_first_url(raw_input)
            meta = fetch_public_share_metadata(url)
            self._send_json({
                "ok": True,
                "backend": True,
                "meta": meta,
                "rawInput": raw_input,
                "extraText": extra_text
            })
            return

        if parsed.path == "/api/save-ingestion":
            entry = payload.get("entry")
            if not isinstance(entry, dict) or not entry.get("targetId"):
                self._send_json({"ok": False, "error": "缺少有效机构 targetId"}, status=400)
                return
            items = load_ingestions()
            items.insert(0, entry)
            save_ingestions(items)
            self._send_json({"ok": True, "backend": True, "count": len(items), "items": items})
            return

        if parsed.path == "/api/delete-ingestion":
            ing_id = str(payload.get("id", "")).strip()
            items = [x for x in load_ingestions() if str(x.get("id")) != ing_id]
            save_ingestions(items)
            self._send_json({"ok": True, "backend": True, "count": len(items), "items": items})
            return

        self._send_json({"ok": False, "error": "Unknown API endpoint"}, status=404)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8799
    server = http.server.ThreadingHTTPServer(("0.0.0.0", port), SmartPortalHandler)
    print(f"[shorefast v6.0] D-drive Smart Portal Server running at http://0.0.0.0:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
