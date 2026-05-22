@AGENTS.md

# next-fullstack-app

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui
- Prisma + PostgreSQL (阿里云 RDS)
- Docker 容器化部署到阿里云 ECS

## Commands
- `npm run dev` — 本地开发（需要先启动 docker compose up db）
- `npm run build` — 构建（standalone 模式）
- `npm run lint` — ESLint
- `npx prisma generate` — 生成 Prisma 客户端
- `npx prisma db push` — 同步 schema 到数据库
- `npx prisma migrate dev` — 创建并应用迁移（本地开发）
- `npx prisma migrate deploy` — 应用迁移到生产数据库

## Architecture
- Next.js output: `standalone`（Docker 化必需）
- 前端: `src/app/` (App Router), `src/components/` (shadcn/ui)
- 后端 API: `src/app/api/`
- 数据库: Prisma 连接阿里云 RDS PostgreSQL

## Environment
- 本地: `cp .env.example .env.local` 编辑
- 生产: ECS 上 `/opt/app/.env`，流水线变量中配置 DATABASE_URL
