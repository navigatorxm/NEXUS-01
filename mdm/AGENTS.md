# AGENTS.md — MDM

## What This Is

Next.js admin/management dashboard with Prisma ORM and Better Auth.

## Quick Commands

```bash
npm run dev           # Dev server
npm run build         # Production build
npm run start         # Production server
npm run lint          # ESLint
npm run db:generate   # Prisma generate client
npm run db:push       # Push schema to DB (dev)
npm run db:migrate    # Prisma migrate dev
npm run db:studio     # Prisma Studio (DB GUI)
npm run db:seed       # Seed database (tsx prisma/seed.ts)
```

## Package Manager

**npm** (lockfile is `package-lock.json`).

## Stack

- Next.js 14 (App Router)
- Prisma 5 (ORM)
- Better Auth (authentication)
- React 18 + TanStack Query
- Tailwind CSS + shadcn/ui
- TypeScript

## Key Conventions

- Auth via Better Auth with Prisma adapter
- Email via nodemailer
- Database seeding uses `tsx` (not ts-node)
- Uses `@better-auth/prisma-adapter`

## Schema Changes

1. Edit `prisma/schema.prisma`
2. `npm run db:generate`
3. `npm run db:push` (dev) or `npm run db:migrate` (with migration files)

## Deployment

- Not yet deployed to VPS — no deploy script exists
- Would need: build → scp → systemd setup
