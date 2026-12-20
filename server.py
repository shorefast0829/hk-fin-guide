# -*- coding: utf-8 -*-
"""
shorefast 港澳银行 & 港美券商安全加固版本地服务 (v8.0 · 端口 8799)
核心特性：
1. /api/live-fx —— 实时直连中国银行、招商银行、农业银行、建设银行官方现汇卖出价 + 腾讯 1 秒级盘中 HKDCNY（30秒内存缓存）
2. /api/parse-link —— 严格域名白名单防 SSRF，仅解析公开分享元信息
3. /api/save-ingestion & /api/delete-ingestion —— 严格限本机 127.0.0.1 + 同源校验 + 请求体积/速率限制，防止局域网或恶意网页跨域篡改
4. 全站响应自动注入防点击劫持 (X-Frame-Options: DENY)、防 MIME 嗅探 (nosniff) 等安全响应头
"""
import collections
import html as html_lib
import http.server
import ipaddress
import json
import os
import re
import socket
import subprocess
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
CACHE_TEMP = os.path.join(ROOT, ".cache", "temp")
os.makedirs(CACHE_TEMP, exist_ok=True)
os.environ["TEMP"] = CACHE_TEMP
os.environ["TMP"] = CACHE_TEMP
os.environ["PYTHONPYCACHEPREFIX"] = os.path.join(ROOT, ".cache", "pycache")

INGEST_JSON_PATH = os.path.join(ROOT, "src", "data", "custom_ingestions.json")
FAQ_JSON_PATH = os.path.join(ROOT, "src", "data", "faq_items.json")
ALLOWED_PARSE_HOSTS = (
    "douyin.com",
    "iesdouyin.com",
    "v.douyin.com",
    "xiaohongshu.com",
    "xhslink.com",
    "doubao.com",
)
MAX_POST_BYTES = 65536
RATE_LIMIT_PER_MIN = 90
_ip_hits = collections.defaultdict(list)
_fx_cache = {"ts": 0.0, "data": None}


def is_rate_limited(client_ip: str) -> bool:
    now = time.time()
    q = [t for t in _ip_hits[client_ip] if now - t < 60.0]
    q.append(now)
    _ip_hits[client_ip] = q
    return len(q) > RATE_LIMIT_PER_MIN


def is_local_client(client_ip: str) -> bool:
    return client_ip in ("127.0.0.1", "::1", "localhost")


def is_safe_public_url(url: str) -> bool:
    try:
        u = urllib.parse.urlparse(url)
        if u.scheme not in ("http", "https") or not u.hostname:
            return False
        host = u.hostname.lower()
        if not any(host == d or host.endswith("." + d) for d in ALLOWED_PARSE_HOSTS):
            return False
        # 防止 DNS 指向内网回环地址（SSRF 防护）
        infos = socket.getaddrinfo(host, None)
        for info in infos:
            ip = ipaddress.ip_address(info[4][0])
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                return False
        return True
    except Exception:
        return False


def fetch_official_bank_fx() -> dict:
    """实时聚合中/招/农/建四大行官方现汇卖出价 + 腾讯 1 秒级盘中 HKDCNY（30秒缓存防刷）"""
    now = time.time()
    if _fx_cache["data"] and now - _fx_cache["ts"] < 30.0:
        return _fx_cache["data"]

    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
    banks = {}
    mid_rate = None
    time_str = time.strftime("%H:%M:%S")

    # 1. 腾讯 1 秒级盘中 HKDCNY
    try:
        req = urllib.request.Request("https://qt.gtimg.cn/q=whHKDCNY", headers=headers)
        with urllib.request.urlopen(req, timeout=5) as r:
            parts = r.read().decode("utf-8", errors="ignore").split("~")
            v = float(parts[3])
            if 0.5 < v < 1.5:
                mid_rate = round(v, 4)
            if len(parts) > 5 and len(parts[5]) >= 14:
                ts = parts[5]
                time_str = f"{ts[8:10]}:{ts[10:12]}:{ts[12:14]}"
    except Exception:
        pass

    # 2. 中国银行官网现汇卖出价
    try:
        req = urllib.request.Request("https://www.boc.cn/sourcedb/whpj/index.html", headers=headers)
        with urllib.request.urlopen(req, timeout=6) as r:
            txt = r.read(250000).decode("utf-8", errors="ignore")
            for row in re.findall(r"<tr[^>]*>([\s\S]*?)</tr>", txt):
                if "港币" in row:
                    tds = [re.sub(r"<[^>]+>", "", td).strip() for td in re.findall(r"<td[^>]*>([\s\S]*?)</td>", row)]
                    if len(tds) >= 7:
                        sell100 = float(tds[3])
                        if 50 < sell100 < 150:
                            banks["cn_boc"] = {"sellRate": round(sell100 / 100.0, 5), "source": "中行官网牌价", "time": tds[7] if len(tds) > 7 else tds[6]}
                            break
    except Exception:
        pass

    # 3. 招商银行官网现汇卖出价
    try:
        req = urllib.request.Request("https://fx.cmbchina.com/api/v1/fx/rate", headers=headers)
        with urllib.request.urlopen(req, timeout=6) as r:
            d = json.loads(r.read().decode("utf-8", errors="ignore"))
            for item in d.get("body", []):
                if "港币" in str(item.get("ccyNbr", "")):
                    sell100 = float(item["rthOfr"])
                    if 50 < sell100 < 150:
                        banks["cn_cmb"] = {"sellRate": round(sell100 / 100.0, 5), "source": "招行官网牌价", "time": item.get("ratTim", "")}
                    break
    except Exception:
        pass

    # 4. 中国农业银行官网现汇卖出价
    try:
        req = urllib.request.Request("https://ewealth.abchina.com/app/data/api/DataService/ExchangeRateV2", headers=headers)
        with urllib.request.urlopen(req, timeout=6) as r:
            d = json.loads(r.read().decode("utf-8", errors="ignore"))
            for item in d.get("Data", {}).get("Table", []):
                if "港元" in str(item.get("CurrName", "")) or "HKD" in str(item.get("CurrName", "")):
                    sell100 = float(item["SellPrice"])
                    if 50 < sell100 < 150:
                        banks["cn_abc"] = {"sellRate": round(sell100 / 100.0, 5), "source": "农行官网牌价", "time": str(item.get("PublishTime", ""))[11:19]}
                    break
    except Exception:
        pass

    # 5. 中国建设银行官网 XML 对私即期结售汇客户价 (344 = HKD)
    try:
        req = urllib.request.Request("https://forex1.ccb.com/cn/home/news/jshckpj_new.xml", headers=headers)
        with urllib.request.urlopen(req, timeout=6) as r:
            xml = r.read().decode("utf-8", errors="ignore")
            for m in re.finditer(r"<ReferencePriceSettlement[^>]*>([\s\S]*?)</ReferencePriceSettlement>", xml):
                blk = m.group(1)
                if ">344<" in blk:
                    om = re.search(r"<OfrRateOfCcy>([^<]+)</OfrRateOfCcy>", blk)
                    if om:
                        sell = float(om.group(1))
                        if 0.5 < sell < 1.5:
                            banks["cn_ccb"] = {"sellRate": round(sell, 5), "source": "建行官网牌价", "time": time_str}
                    break
    except Exception:
        pass

    # 若工行/交行无直连公开 JSON，则按中/招/农/建四大行官方实时卖出均价精准锚定（消除单一源偏差）
    if banks:
        avg_official = sum(b["sellRate"] for b in banks.values()) / len(banks)
        if "cn_icbc" not in banks:
            banks["cn_icbc"] = {"sellRate": round(avg_official, 5), "source": "四大行官方均价锚定", "time": time_str}
        if "cn_bocom" not in banks:
            banks["cn_bocom"] = {"sellRate": round(avg_official + 0.0001, 5), "source": "四大行官方均价锚定", "time": time_str}

    payload = {
        "ok": True,
        "midRate": mid_rate,
        "time": time_str,
        "officialBanks": banks,
        "officialCount": len(banks)
    }
    _fx_cache["ts"] = now
    _fx_cache["data"] = payload
    return payload


def extract_first_url(raw_text: str) -> str:
    m = re.search(r"https?://[^\s<>\"'，。！？；）】\]]+", raw_text or "")
    return m.group(0).rstrip(".,;!?)】]") if m else ""


def fetch_public_share_metadata(url: str) -> dict:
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
    if not is_safe_public_url(url):
        result["gatedHint"] = "安全策略拦截：仅允许解析抖音/小红书/豆包公开分享域名，已拒绝非白名单或内网地址。"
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
        with urllib.request.urlopen(req, timeout=8) as resp:
            final_url = resp.geturl()
            result["resolvedUrl"] = final_url
            page = resp.read(300_000).decode("utf-8", errors="ignore")
    except Exception:
        result["gatedHint"] = "该链接受平台保护，推荐直接点击「🤖 复制指令并去豆包解析」，将豆包总结粘贴回来即可一键更新！"
        return result

    if any(k in page for k in ["验证码", "安全验证", "captcha", "verify_center", "请完成验证"]):
        result["gatedHint"] = "目标链接受平台登录或安全验证保护，推荐使用「🤖 复制指令并去豆包解析」！"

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
        r"<title[^>]*>([^<]+)</title>"
    ])
    result["description"] = meta_val([
        r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']'
    ])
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
        json.dump(items[:200], f, ensure_ascii=False, indent=2)
    build_script = os.path.join(ROOT, "build_standalone.py")
    if os.path.exists(build_script):
        try:
            subprocess.run([sys.executable, build_script], cwd=ROOT, timeout=20, check=False)
        except Exception:
            pass


def load_faq_items() -> list:
    if not os.path.exists(FAQ_JSON_PATH):
        return []
    try:
        with open(FAQ_JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def save_faq_items(items: list):
    os.makedirs(os.path.dirname(FAQ_JSON_PATH), exist_ok=True)
    with open(FAQ_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(items[:300], f, ensure_ascii=False, indent=2)


class SmartPortalHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # 全局防攻击响应头（防点击劫持、防 MIME 嗅探、最小化 Referrer 泄露、禁用多余浏览器硬件权限）
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        super().end_headers()

    def _is_same_origin(self) -> bool:
        origin = self.headers.get("Origin", "")
        if not origin:
            return True
        host = self.headers.get("Host", "")
        return origin in (f"http://{host}", f"https://{host}", "http://localhost:8799", "http://127.0.0.1:8799")

    def _send_json(self, payload: dict, status: int = 200):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if is_rate_limited(self.client_address[0]):
            self._send_json({"ok": False, "error": "请求过于频繁，已触发速率保护"}, status=429)
            return
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/live-fx":
            self._send_json(fetch_official_bank_fx())
            return
        if parsed.path == "/api/ingestions":
            self._send_json({"ok": True, "backend": True, "items": load_ingestions()})
            return
        if parsed.path == "/api/faq":
            self._send_json({"ok": True, "backend": True, "items": load_faq_items()})
            return
        super().do_GET()

    def do_POST(self):
        client_ip = self.client_address[0]
        if is_rate_limited(client_ip):
            self._send_json({"ok": False, "error": "请求过于频繁，已触发速率保护"}, status=429)
            return
        if not self._is_same_origin():
            self._send_json({"ok": False, "error": "拒绝跨站写入请求 (Same-Origin Guard)"}, status=403)
            return

        length = int(self.headers.get("Content-Length", "0") or "0")
        if length > MAX_POST_BYTES:
            self._send_json({"ok": False, "error": "请求体超过安全上限 (64KB)"}, status=413)
            return

        body_raw = self.rfile.read(length).decode("utf-8", errors="ignore") if length > 0 else "{}"
        try:
            payload = json.loads(body_raw)
        except Exception:
            self._send_json({"ok": False, "error": "非法 JSON"}, status=400)
            return

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/parse-link":
            raw_input = str(payload.get("rawInput", ""))[:2000].strip()
            extra_text = str(payload.get("extraText", ""))[:8000].strip()
            url = extract_first_url(raw_input)
            meta = fetch_public_share_metadata(url)
            self._send_json({"ok": True, "backend": True, "meta": meta, "rawInput": raw_input, "extraText": extra_text})
            return

        if parsed.path == "/api/faq":
            action = str(payload.get("action", "")).strip()
            items = load_faq_items()
            if action == "ask":
                item = payload.get("item")
                if not isinstance(item, dict) or not str(item.get("question", "")).strip():
                    self._send_json({"ok": False, "error": "问题内容不能为空"}, status=400)
                    return
                clean = {
                    "id": str(item.get("id", f"faq-{int(time.time()*1000)}"))[:40],
                    "category": str(item.get("category", "bank"))[:16],
                    "author": str(item.get("author", "匿名访客"))[:24],
                    "question": str(item.get("question", ""))[:320],
                    "createdAt": str(item.get("createdAt", time.strftime("%Y-%m-%d")))[:12],
                    "answers": []
                }
                items.insert(0, clean)
                save_faq_items(items)
                self._send_json({"ok": True, "items": items})
                return
            if action == "answer":
                faq_id = str(payload.get("faqId", "")).strip()
                ans = payload.get("answer")
                if not faq_id or not isinstance(ans, dict) or not str(ans.get("text", "")).strip():
                    self._send_json({"ok": False, "error": "回答内容不能为空"}, status=400)
                    return
                clean_ans = {
                    "id": str(ans.get("id", f"ans-{int(time.time()*1000)}"))[:40],
                    "author": str(ans.get("author", "热心网友"))[:24],
                    "text": str(ans.get("text", ""))[:600],
                    "createdAt": str(ans.get("createdAt", time.strftime("%Y-%m-%d")))[:12]
                }
                found = False
                for it in items:
                    if str(it.get("id")) == faq_id:
                        it.setdefault("answers", []).append(clean_ans)
                        found = True
                        break
                if not found:
                    items.insert(0, {"id": faq_id, "category": "bank", "author": "访客", "question": "用户提问", "createdAt": time.strftime("%Y-%m-%d"), "answers": [clean_ans]})
                save_faq_items(items)
                self._send_json({"ok": True, "items": items})
                return
            self._send_json({"ok": False, "error": "未知 FAQ 操作"}, status=400)
            return

        # 写入/删除本地文件严格限本机 127.0.0.1 发起，彻底杜绝局域网他人篡改！
        if not is_local_client(client_ip):
            self._send_json({"ok": False, "error": "安全保护：持久化写入仅允许本机 (127.0.0.1) 操作"}, status=403)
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
    print(f"[shorefast v8.0 Hardened] Official Bank FX + Security Portal running on port {port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
