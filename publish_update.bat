@echo off
cd /d "%~dp0"
chcp 65001 >nul
echo 正在将 D:\手机端 最新修改的邀请码与返利配置同步发布至公网网站...
git add .
git commit -m "chore: update invite codes and rebate config"
git push origin main
echo.
echo ✅ 同步完成！等待约 20~40 秒刷新手机网页 https://shorefast0829.github.io/hk-fin-guide/ 即可看到最新内容！
pause
