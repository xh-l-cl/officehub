#!/bin/bash
# ECS 服务器初始化脚本（Git Pull 部署方案）
# 在 ECS 上执行一次即可：ssh root@47.95.208.16 'bash -s' < scripts/ecs-init.sh
set -euo pipefail

echo "=== ECS 环境初始化 (Git Pull 方案) ==="

# 1. 安装 Node.js 22
if ! command -v node &> /dev/null; then
  echo "[1/6] Installing Node.js 22..."
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
else
  echo "[1/6] Node.js $(node -v) already installed."
fi

# 2. 安装 PM2
if ! command -v pm2 &> /dev/null; then
  echo "[2/6] Installing PM2..."
  npm install -g pm2
else
  echo "[2/6] PM2 $(pm2 -v) already installed."
fi

# 3. 安装 Nginx
if ! command -v nginx &> /dev/null; then
  echo "[3/6] Installing Nginx..."
  apt-get update && apt-get install -y nginx
  systemctl enable nginx
else
  echo "[3/6] Nginx already installed."
fi

# 4. 克隆项目
APP_DIR="/opt/app"
if [ ! -d "$APP_DIR" ]; then
  echo "[4/6] Cloning repository..."
  git clone https://gitee.com/dtdxxh/next-fullstack-app.git "$APP_DIR"
else
  echo "[4/6] App directory exists, pulling latest..."
  cd "$APP_DIR" && git pull
fi

# 5. 配置 Nginx 反向代理
echo "[5/6] Configuring Nginx..."
cat > /etc/nginx/conf.d/next-app.conf << 'NGINX'
server {
    listen 80;
    server_name _;
    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 120s;
    }
}
NGINX
nginx -t && systemctl reload nginx

# 6. 配置防火墙
echo "[6/6] Configuring firewall..."
if command -v ufw &> /dev/null; then
  ufw allow 22/tcp
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw --force enable
fi

echo ""
echo "=== 初始化完成 ==="
echo "下一步："
echo "1. 创建 /opt/app/.env 配置数据库连接"
echo "2. 运行: cd /opt/app && npm install && npx prisma generate && npm run build"
echo "3. 运行: pm2 start npm --name 'next-app' -- start && pm2 save && pm2 startup"
echo "4. 在阿里云安全组中开放 80 端口"
