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

## 部署流程
```
本地开发 → git push → SSH 到 ECS 执行 C:\opt\app\scripts\deploy.bat
```

deploy.bat 做的事：
1. git pull
2. npm ci
3. npx prisma generate + npm run build
4. 重启 Scheduled Task（NextApp）

## 服务器进程管理
- Windows Scheduled Task `NextApp`：开机自启 + 崩溃自动重启
- 进程：`node.exe` 运行 `.next/standalone/server.js`
- 手动重启：`schtasks /run /tn NextApp`
- 手动停止：`schtasks /end /tn NextApp && taskkill /f /im node.exe`

## 环境变量
- 本地: `.env.local`（`DATABASE_URL` 指向本地或 RDS）
- 生产: `/opt/app/.env`（ECS 上手动创建，指向 RDS）
- 系统环境变量：`NODE_ENV=production`, `PORT=3000`（Machine-level）
