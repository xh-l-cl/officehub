@AGENTS.md

# next-fullstack-app

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
- Prisma + PostgreSQL（阿里云 RDS）
- 部署：ECS（Git Pull + PM2 + Nginx）

## Commands
- `npm run dev` — 本地开发
- `npm run build` — 构建
- `npm start` — 生产启动（PM2 管理）
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript 类型检查
- `npx prisma generate` — 生成 Prisma 客户端
- `npx prisma db push` — 同步 schema 到数据库
- `npx prisma migrate dev` — 本地创建迁移

## 部署流程
```
本地开发 → git push → SSH 到 ECS 执行 scripts/deploy.sh
```

deploy.sh 做的事：
1. git pull
2. npm ci
3. npx prisma generate + npm run build
4. pm2 restart

## 环境变量
- 本地: `.env.local`（`DATABASE_URL` 指向本地或 RDS）
- 生产: `/opt/app/.env`（ECS 上手动创建，指向 RDS）
