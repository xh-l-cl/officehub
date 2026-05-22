@echo off
echo === Deploying Next.js App ===
cd /d C:\opt\app

echo.
echo [1/5] Git Pull...
git -c credential.helper= pull origin master

echo.
echo [2/5] Install Dependencies (with dev)...
set NODE_ENV=development
call npm ci
set NODE_ENV=production

echo.
echo [3/5] DB Push...
call npx prisma db push --accept-data-loss

echo.
echo [4/5] Build...
call npx prisma generate
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo BUILD FAILED!
    exit /b 1
)

echo.
echo [5/5] Restart Server...
schtasks /end /tn NextApp 2>nul
timeout /t 3 /nobreak >nul
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul
schtasks /run /tn NextApp

echo.
echo === Deploy Complete ===
timeout /t 5 /nobreak >nul
curl -s http://localhost:3000/api/health
