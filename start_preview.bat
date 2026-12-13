@echo off
chcp 65001 >nul
echo 正在启动「港卡 ^& 港美券商液态玻璃导航平台」预览服务器 (端口 8799)...
echo - 电脑本机访问: http://localhost:8799
echo - 同一Wi-Fi手机访问: http://10.152.226.72:8799
echo - 手机开启Tailscale访问: http://100.105.103.94:8799
start "" "http://localhost:8799"
python -m http.server 8799 --bind 0.0.0.0

