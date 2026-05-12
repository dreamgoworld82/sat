@echo off
title GitHub Push Fix

net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -Command "Start-Process '%~f0' -Verb runAs"
    exit /b
)

cd /d "C:\Users\Administrator\Desktop\SAT"

copy /Y "C:\Windows\System32\drivers\etc\hosts" "C:\Windows\System32\drivers\etc\hosts.bak" >nul
echo 20.205.243.168 github.com >> "C:\Windows\System32\drivers\etc\hosts"

echo Pushing...
git push -u origin main

copy /Y "C:\Windows\System32\drivers\etc\hosts.bak" "C:\Windows\System32\drivers\etc\hosts" >nul
del "C:\Windows\System32\drivers\etc\hosts.bak" >nul 2>&1

echo Done.
pause
