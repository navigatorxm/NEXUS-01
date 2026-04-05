# AGENTS.md — w3-synthetic-assets

## What This Is

Vite + React web app with Hardhat smart contracts and Supabase backend.

## Quick Commands

```bash
npm run dev         # Vite dev server
npm run build       # Vite production build
npm run preview     # Preview production build
npm run lint        # ESLint
npm run test        # Vitest (run once)
npm run test:watch  # Vitest (watch mode)
```

## Package Manager

**npm** (lockfile is `package-lock.json`).

## Stack

- Vite 5 + React 18 + TypeScript
- shadcn/ui + Radix + Tailwind CSS
- Supabase (backend/auth)
- Hardhat (Solidity contracts)
- Vitest + Testing Library
- ethers.js v6

## Directory Structure

- `src/` — React app source
- `contracts/` — Solidity smart contracts
- `hardhat.config.cjs` — Hardhat configuration
- `supabase/` — Supabase config/migrations
- `vitest.config.ts` — Test configuration

## Key Conventions

- Uses `lovable-tagger` Vite plugin
- ESLint v9 (flat config)
- React Router v6 for routing
- TanStack Query for data fetching
- Zustand for state management

## Deployment

- Not yet deployed to VPS — no deploy script exists
