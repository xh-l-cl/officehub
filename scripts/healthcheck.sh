#!/bin/bash
# 健康检查脚本
# 用于 crontab 定时监控：*/1 * * * * /opt/app/scripts/healthcheck.sh || docker compose -f /opt/app/docker-compose.prod.yml up -d

set -euo pipefail

APP_URL="${1:-http://localhost:3000/api/health}"

if curl -sf "${APP_URL}" > /dev/null 2>&1; then
  exit 0
else
  echo "[$(date)] Health check failed for ${APP_URL}"
  exit 1
fi
