@echo off
echo === Deploying Next.js App ===
cd /d C:\opt\app

echo.
echo [1/4] Git Pull...
git -c credential.helper= pull origin master

echo.
echo [2/4] Install Dependencies...
call npm ci

echo.
echo [3/4] Build...
call npx prisma generate
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo BUILD FAILED!
    exit /b 1
)

echo.
echo [4/4] Restart Server...
schtasks /end /tn NextApp 2>nul
timeout /t 3 /nobreak >nul
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul
schtasks /run /tn NextApp

echo.
echo === Deploy Complete ===
timeout /t 5 /nobreak >nul
curl -s http://localhost:3000/api/health
