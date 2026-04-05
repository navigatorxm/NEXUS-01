# AGENTS.md — NEXUS-01

## What This Repo Is

NEXUS-01 is a **collection of independent projects** (each with its own git repo) that deploy to a shared VPS. There is no monorepo build system or workspace config at the root. Treat each subdirectory as its own project.

## VPS Deployment Target

- **Server:** `root@144.126.221.242` (Ubuntu 22.04)
- **Deploy path:** `/root/nexus/`
- **Dr.DJ isolated path:** `/root/drj-projects/`
- **Nginx config:** `nginx-config.conf` → `/etc/nginx/sites-available/nexus`
- **Services:** PostgreSQL, Redis, Docker, Nginx

## Project Map

| Project | Dir | Stack | Domain | Port(s) |
|---------|-----|-------|--------|---------|
| CryptoGod + CrypD | `CryptoGod/`, `CrypD/` | Next.js 14 + Solidity | xmone.xyz, xm1.space | 3001 |
| XClaw NEXUS-01 | `X-Claw/` | Python Flask + React | navos.space | 5000 (API), 3000 (FE) |
| XMBot Terminal | `xmbot/` | FastAPI + React | xmbot.online | 8000 (API), 3003 (Web) |
| Hire4Sure | `hire4sure/` | Next.js | xmone.online | 3004 |
| Paperclip | `paperclip/` | Express + React/Vite, pnpm workspace | — | 3100 (dev) |
| MDM | `mdm/` | Next.js + Prisma | — | — |
| w3-synthetic-assets | `w3-synthetic-assets/` | Vite + Hardhat + Supabase | — | — |

## Deployment Scripts (run from this directory)

```bash
bash deploy-crypto.sh      # CryptoGod + CrypD
bash deploy-xclaw.sh       # XClaw NEXUS-01
bash deploy-xmbot.sh       # XMBot AI Terminal
bash setup-drj-projects.sh # Dr.DJ isolated path
```

**Deploy order matters:** CryptoGod → XClaw → Dr.DJ path → XMBot → Hire4Sure. See `DEPLOYMENT_GUIDE.md` for full steps.

## Project-Specific Agent Files

- `paperclip/AGENTS.md` — Paperclip orchestration platform (read before touching paperclip/)
- `CrypD/frontend/AGENTS.md` — CrypD frontend Next.js conventions

## Key Conventions

- Each project has its own `.git/` — do not cross-pollinate changes between projects
- Deployment scripts use `scp` to push built artifacts to the VPS
- All domains resolve to the same VPS IP; nginx routes by `server_name`
- SSL via Let's Encrypt/Certbot; HTTP→HTTPS redirect is configured
- PostgreSQL databases follow `*_prod` / `*_staging` naming
- Dr.DJ projects are isolated at `/root/drj-projects/` with separate backup/monitoring

## Paperclip Notes (largest active project)

- Package manager: **pnpm** (not npm)
- Dev: `pnpm dev` starts API + UI on port 3100 (auto-increments if port taken)
- DB: embedded PGlite in dev (leave `DATABASE_URL` unset)
- DB changes: edit schema → `pnpm db:generate` → `pnpm -r typecheck`
- Verify: `pnpm -r typecheck && pnpm test:run && pnpm build`
- **NTFS quirks:** `npx vite build` hangs — use `node node_modules/vite/bin/vite.js build` instead
- Kill all paperclip processes before restart: `pkill -f "paperclip"; pkill -f "tsx.*index.ts"`
- Read `paperclip/AGENTS.md` for full conventions

## XMBot Notes

- Python 3 with FastAPI backend, uvicorn server
- Dependencies include: numpy, pandas, ta-lib, ccxt, redis, sqlalchemy
- Web dashboard in `web/` subdirectory (React)
- Trading modes: paper and live

## XClaw Notes

- Backend: Python Flask (`main.py`)
- Uses email-gated admin auth
- Deploy script creates systemd service for production

## When Working on This Repo

1. Identify which sub-project you're touching — stay within its boundary
2. Use that project's own tooling (pnpm for paperclip, pip for XClaw/xmbot, npm for Next.js projects)
3. For deployment changes, update both the deploy script and `nginx-config.conf` if ports/domains change
4. Never commit secrets — all `.env` files are gitignored
