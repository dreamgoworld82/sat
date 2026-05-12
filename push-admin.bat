@echo off
chcp 65001 > nul
title Push to GitHub

:: Check admin rights
net session > nul 2>&1
if %errorlevel% neq 0 (
    echo 需要管理员权限，正在重新启动...
    powershell -Command "Start-Process '%~f0' -Verb runAs"
    exit /b
)

cd /d "C:\Users\Administrator\Desktop\SAT"

:: Backup hosts
copy /Y "C:\Windows\System32\drivers\etc\hosts" "C:\Windows\System32\drivers\etc\hosts.bak" > nul

:: Add github.com entry
echo. >> "C:\Windows\System32\drivers\etc\hosts"
echo 20.205.243.168 github.com >> "C:\Windows\System32\drivers\etc\hosts"

echo [1/2] 正在推送代码...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo 推送成功！
) else (
    echo.
    echo 推送失败。如果提示认证，请使用 GitHub Personal Access Token。
)

:: Restore hosts
copy /Y "C:\Windows\System32\drivers\etc\hosts.bak" "C:\Windows\System32\drivers\etc\hosts" > nul
del "C:\Windows\System32\drivers\etc\hosts.bak" > nul 2>&1

echo [2/2] 已恢复 hosts 文件
echo.
pause
