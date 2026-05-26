@AGENTS.md

# next-fullstack-app

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
- Prisma + PostgreSQL（阿里云 RDS）
- 部署：ECS Windows Server 2022（Git Pull + Windows Scheduled Task + Nginx）

## Commands
- `npm run dev` — 本地开发
- `npm run build` — 构建
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript 类型检查
- `npx prisma generate` — 生成 Prisma 客户端
- `npx prisma db push` — 同步 schema 到数据库
- `npx prisma migrate dev` — 本地创建迁移

## 服务器架构
- **start_proxy.js** (port 80) → 静态文件代理 + 反向代理
  - 直接服务 `/_next/static/*` 静态文件（CSS/JS/fonts）
  - 其余请求代理到 Next.js (port 3000)
- **Next.js** (port 3000) → standalone server
- Nginx 已废弃（阿里云 Aegis 安全软件阻止启动）
- Node 启动脚本：`C:\opt\app\scripts\start_node.bat`
  - 启动 `start_proxy.js`（内部会 spawn Next.js on port 3000）

## 已知问题：Turbopack 哈希外部模块 + 静态文件
1. **哈希外部模块**：Turbopack 给 `@prisma/client`、`pg` 加哈希后缀
   - sync_build.py 自动创建哈希副本修复
2. **静态文件服务**：Next.js 16 standalone 不服务 `/_next/static/*`
   - 通过 `start_proxy.js` 代理解决（port 80 → port 3000）

## 部署流程
```
本地开发 → git push → 本地运行 scripts/sync_build.py 同步到服务器
```

sync_build.py 做的事：
1. 停止服务器进程
2. SFTP 上传 tar 包、APK
3. 解压构建产物、复制 static/public 到 standalone
4. 修复 .env（防止本地 .env 覆盖生产）
5. 通过 Scheduled Task 重启 Node

## 服务器进程管理
- **Scheduled Task `NextApp`**：开机自启 Node (PORT=3000)，崩溃自动重启
  - 运行：`C:\opt\app\scripts\start_node.bat`
  - 手动重启：`schtasks /run /tn NextApp`
  - 手动停止：`schtasks /end /tn NextApp && taskkill /f /im node.exe`
- **Scheduled Task `NginxService`**：开机自启 Nginx（延迟 1 分钟，等 Node 先启动）
  - 运行：`C:\nginx-1.26.3\start_nginx.bat`
  - Nginx 手动管理：`C:\nginx-1.26.3\nginx.exe -c C:/nginx-1.26.3/conf/nginx.conf`

## 环境变量
- 本地: `.env.local`（`DATABASE_URL` 指向本地或 RDS）
- 生产: `C:\opt\app\.env`（ECS 上手动创建，指向 RDS）
- `start_node.bat` 内设置：`PORT=3000`, `NODE_ENV=production`
