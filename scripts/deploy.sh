#!/bin/bash
# ECS 服务器端部署脚本
# 用法: ./scripts/deploy.sh <image_tag>
# 在 ECS 服务器上执行，或通过云效 Flow SSH 步骤自动执行

set -euo pipefail

IMAGE_TAG="${1:-latest}"
APP_DIR="/opt/app"
IMAGE="registry.cn-hangzhou.aliyuncs.com/<your-namespace>/next-app:${IMAGE_TAG}"

echo "=== Deploying ${IMAGE_TAG} at $(date) ==="

cd "${APP_DIR}"

# 拉取最新镜像
echo "[1/4] Pulling image..."
docker compose -f docker-compose.prod.yml pull

# 运行数据库迁移
echo "[2/4] Running database migrations..."
docker compose -f docker-compose.prod.yml run --rm app npx prisma migrate deploy || true

# 启动服务
echo "[3/4] Starting services..."
docker compose -f docker-compose.prod.yml up -d --remove-orphans

# 清理旧镜像
echo "[4/4] Cleaning up..."
docker image prune -f

# 健康检查
echo "Waiting for health check..."
sleep 5
if curl -sf http://localhost:3000/api/health > /dev/null 2>&1; then
  echo "=== Deploy successful ==="
else
  echo "=== WARNING: Health check failed, check logs ==="
  docker compose -f docker-compose.prod.yml logs --tail=50 app
  exit 1
fi
