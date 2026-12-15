# -*- coding: utf-8 -*-
"""
定时同步中国银行、招商银行、农业银行、建设银行官网实时现汇卖出价 + 腾讯 1 秒级盘中 HKDCNY
输出至 public/live_fx.json，供 GitHub Pages 静态公网版实现官网级实时牌价精度。
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from server import fetch_official_bank_fx  # noqa: E402


def main():
    data = fetch_official_bank_fx()
    out_path = os.path.join(ROOT, "public", "live_fx.json")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Updated {out_path}: midRate={data.get('midRate')} time={data.get('time')} banks={list(data.get('officialBanks', {}).keys())}")


if __name__ == "__main__":
    main()
