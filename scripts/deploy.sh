#!/bin/bash
# 极简部署脚本 —— ECS 上执行
# 用法: ssh root@47.95.208.16 'bash -s' < scripts/deploy.sh
# 或直接在 ECS 上: bash /opt/app/scripts/deploy.sh
set -euo pipefail

APP_DIR="/opt/app"
cd "$APP_DIR"

echo "=== Deploy at $(date) ==="

echo "[1/4] Pulling latest code..."
git pull origin master

echo "[2/4] Installing dependencies..."
npm ci

echo "[3/4] Building..."
npx prisma generate
npm run build

echo "[4/4] Restarting app..."
pm2 restart next-app 2>/dev/null || pm2 start npm --name "next-app" -- start

pm2 save

# Health check
sleep 3
if curl -sf http://localhost:3000/api/health > /dev/null 2>&1; then
  echo "=== Deploy successful ==="
else
  echo "=== WARNING: Health check failed ==="
  pm2 logs next-app --lines 10 --nostream
  exit 1
fi
