@echo off
cd /d "%~dp0"
chcp 65001 >nul
set "TEMP=%~dp0.cache\temp"
set "TMP=%~dp0.cache\temp"
set "PYTHONPYCACHEPREFIX=%~dp0.cache\pycache"
if not exist "%TEMP%" mkdir "%TEMP%"

echo [1/2] 正在 D 盘重新打包单文件独立离线版 (港卡港美股_独立离线运行版.html)...
python build_standalone.py

echo [2/2] 正在将最新配置与双主题 Logo 同步发布至公网手机网站...
git add .
git commit -m "chore: update config, logos and standalone bundle"
git push origin main
echo.
echo ✅ 同步完成！等待约 20~40 秒刷新手机网页 https://shorefast0829.github.io/hk-fin-guide/ 即可生效！
pause
