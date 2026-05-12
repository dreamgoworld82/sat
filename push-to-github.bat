@echo off
cd /d "C:\Users\Administrator\Desktop\SAT"
echo Pushing to https://github.com/dreamgoworld82/sat.git ...
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo Push failed. If asked for password, use your GitHub Personal Access Token.
    echo Get one at: https://github.com/settings/tokens
    pause
) else (
    echo.
    echo Push successful!
    pause
)
