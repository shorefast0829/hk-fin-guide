@echo off
cd /d "%~dp0"
chcp 65001 >nul
set "TEMP=%~dp0.cache\temp"
set "TMP=%~dp0.cache\temp"
set "PYTHONPYCACHEPREFIX=%~dp0.cache\pycache"
if not exist "%TEMP%" mkdir "%TEMP%"

echo ====================================================================
echo   shorefast · 港卡 ^& 港美券商液态玻璃平台 (100%% D盘独立运行模式)
echo   - 电脑本地访问: http://localhost:8799
echo   - 同一Wi-Fi手机: http://10.152.226.72:8799
echo   - Tailscale手机: http://100.105.103.94:8799
echo   - 公网HTTPS直达: https://shorefast0829.github.io/hk-fin-guide/
echo ====================================================================
start "" "http://localhost:8799"
python -m http.server 8799 --bind 0.0.0.0
