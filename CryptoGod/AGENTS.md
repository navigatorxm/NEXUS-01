# AGENTS.md — CryptoGod

## What This Is

Web3 admin dashboard built with Next.js 14, wagmi/viem, RainbowKit. Manages on-chain token contracts and CrypD deployment.

## Quick Commands

```bash
pnpm dev              # Dev server
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # ESLint
pnpm typecheck        # TypeScript check
pnpm compile          # Compile Solidity contracts (scripts/compile-contracts.js)
```

## Package Manager

**pnpm** (not npm) — lockfile is `pnpm-lock.yaml`.

## Architecture

- `src/` — Next.js app (pages, components, hooks)
- `contracts/` — Solidity smart contracts
- `scripts/` — Contract compilation and deployment scripts
- `next.config.js` — Next.js configuration
- `ecosystem.config.js` — PM2 process config for production

## Web3 Stack

- wagmi + viem for Ethereum interactions
- RainbowKit for wallet connection
- Ethers.js v6 for contract interactions
- WalletConnect for multi-wallet support

## Key Conventions

- Uses shadcn/ui + Radix primitives + Tailwind CSS
- Contract compilation via custom script (`pnpm compile`)
- PM2 for production process management (see `ecosystem.config.js`)
- Port 3001 in production

## Deployment

- VPS: `/root/nexus/crypto/prod`
- Domains: xmone.xyz, xm1.space
- Port: 3001
- Systemd: `cryptogod.service` (preferred) or PM2
- Deploy: `bash deploy-crypto.sh` from NEXUS-01 root
