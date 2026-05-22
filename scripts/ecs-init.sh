#!/bin/bash
# ECS 服务器一次性初始化脚本
# 在 ECS 上执行一次即可：ssh root@<ecs-ip> 'bash -s' < scripts/ecs-init.sh

set -euo pipefail

echo "=== ECS 环境初始化 ==="

# 1. 安装 Docker
if ! command -v docker &> /dev/null; then
  echo "[1/6] Installing Docker..."
  curl -fsSL https://get.docker.com | bash
  systemctl enable docker
  systemctl start docker
else
  echo "[1/6] Docker already installed."
fi

# 2. 安装 Docker Compose Plugin
if ! docker compose version &> /dev/null; then
  echo "[2/6] Installing Docker Compose Plugin..."
  apt-get update && apt-get install -y docker-compose-plugin
else
  echo "[2/6] Docker Compose Plugin already installed."
fi

# 3. 创建应用目录
echo "[3/6] Creating app directory..."
mkdir -p /opt/app
chown -R "$(whoami)" /opt/app

# 4. 配置防火墙（开放 80 和 443）
echo "[4/6] Configuring firewall..."
if command -v ufw &> /dev/null; then
  ufw allow 22/tcp
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw --force enable
fi

# 5. 安装 Nginx
if ! command -v nginx &> /dev/null; then
  echo "[5/6] Installing Nginx..."
  apt-get update && apt-get install -y nginx
  systemctl enable nginx
  systemctl start nginx
else
  echo "[5/6] Nginx already installed."
fi

# 6. 设置 Nginx 反向代理
echo "[6/6] Configuring Nginx reverse proxy..."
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

echo "=== ECS 初始化完成 ==="
echo ""
echo "下一步："
echo "1. 将 docker-compose.prod.yml 复制到 /opt/app/"
echo "2. 在 /opt/app/.env 中配置生产环境变量（DATABASE_URL 等）"
echo "3. 配置阿里云安全组，开放 80/443 端口"
echo "4. （可选）安装 certbot 配置 HTTPS"
