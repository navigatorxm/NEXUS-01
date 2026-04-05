# NEXUS-01 Vercel Deployment Guide

## Projects Overview

| Project | Framework | Domain | Directory | Repository |
|---------|-----------|--------|-----------|------------|
| NavOS (mdm) | Next.js 14 | xm1.space | `/mdm` | github.com/navigatorxm/NEXUS-01 |
| Hire4Sure | Next.js 14 | xmone.online | `/hire4sure` | github.com/navigatorxm/NEXUS-01 |
| CrypD | Next.js + Contracts | cryptod.space | `/CrypD/frontend` | github.com/navigatorxm/NEXUS-01 |
| CryptoGod | Next.js + Web3 | (TBD) | `/CryptoGod` | github.com/navigatorxm/NEXUS-01 |

## Environment Variables (All Projects)

### Payment Gateway (Cashfree)
```
NEXT_PUBLIC_CASHFREE_KEY=[Set from Vercel environment variables]
CASHFREE_SECRET=[Set from Vercel environment variables]
```

### Authentication (Better Auth)
```
NEXTAUTH_URL=https://[DOMAIN]
NEXTAUTH_SECRET=[Generate random secret]
```

### Database
```
DATABASE_URL=postgresql://[USER]:[PASS]@[HOST]:[PORT]/[DB]
SHADOW_DATABASE_URL=postgresql://[USER]:[PASS]@[HOST]:[PORT]/[DB]_shadow
```

### Project-Specific Variables

#### NavOS (mdm)
```
NEXT_PUBLIC_API_URL=https://xm1.space/api
VERCEL_ENV=production
```

#### Hire4Sure
```
NEXT_PUBLIC_API_URL=https://xmone.online/api
SENDGRID_API_KEY=[if applicable]
```

#### CrypD (frontend)
```
CONTRACT_ADDRESS=0x[contract_address]
RPC_URL=https://rpc.polygon.com
NEXT_PUBLIC_NETWORK=polygon
```

#### CryptoGod
```
NEXT_PUBLIC_RAINBOWKIT_PROJECT_ID=[RainbowKit Project ID]
WALLETCONNECT_PROJECT_ID=[WalletConnect Project ID]
```

## Deployment Steps

### 1. GitHub Integration (Recommended)
```bash
# All projects are in https://github.com/navigatorxm/NEXUS-01
# Use root directory for each project with correct build settings
```

### 2. Per-Project Vercel Configuration

#### NavOS - mdm
```bash
vercel deploy --prod \
  --name navos \
  --path ./mdm \
  --domain xm1.space
```
(Set environment variables in Vercel dashboard)

#### Hire4Sure
```bash
vercel deploy --prod \
  --name hire4sure \
  --path ./hire4sure \
  --domain xmone.online
```
(Set environment variables in Vercel dashboard)

#### CrypD
```bash
vercel deploy --prod \
  --name cryptod \
  --path ./CrypD/frontend \
  --domain cryptod.space
```
(Set environment variables in Vercel dashboard)

#### CryptoGod
```bash
vercel deploy --prod \
  --name cryptogod \
  --path ./CryptoGod \
  --domain cryptogod.space
```
(Set environment variables in Vercel dashboard)

### 3. DNS Configuration

Update DNS records for each domain:

```
xm1.space         -> navos.vercel.app (CNAME)
xmone.online      -> hire4sure.vercel.app (CNAME)
cryptod.space     -> cryptod.vercel.app (CNAME)
cryptogod.space   -> cryptogod.vercel.app (CNAME)
```

### 4. Vercel Project Settings

For each project:
1. **Framework Preset**: Next.js
2. **Build Command**: `npm run build`
3. **Output Directory**: `.next`
4. **Install Command**: `npm install`
5. **Development Command**: `npm run dev`
6. **Node Version**: 20.x or 22.x

### 5. Environment Variables in Vercel UI

For each project, set in Vercel Settings > Environment Variables:
- `NEXT_PUBLIC_CASHFREE_KEY`
- `CASHFREE_SECRET`
- `DATABASE_URL` (if using)
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- Project-specific variables

## Deployment Checklist

- [ ] All projects pushed to GitHub (https://github.com/navigatorxm/NEXUS-01)
- [ ] Vercel projects created and linked to GitHub repository
- [ ] Environment variables configured in Vercel
- [ ] DNS records created/updated
- [ ] Domains connected to Vercel projects
- [ ] First deployment successful
- [ ] SSL certificates auto-generated
- [ ] Production URLs accessible
- [ ] Cashfree payment gateway tested on all projects
- [ ] Database connections verified (if using)
- [ ] CI/CD pipeline active (auto-deploy on git push)

## Troubleshooting

### Build Failures
Check Vercel build logs for:
- Missing environment variables
- npm dependency issues
- TypeScript compilation errors

### Domain Issues
- Ensure DNS propagation (can take 15-30 minutes)
- Verify domain ownership in Vercel dashboard
- Check CNAME records are correctly configured

### Runtime Errors
- Check environment variables are set correctly
- Verify database connections
- Review application logs in Vercel dashboard

## Quick Links

- **Repository**: https://github.com/navigatorxm/NEXUS-01
- **Vercel Team**: https://vercel.com/teams/nav-os-xm1
- **Cashfree Dashboard**: https://dashboard.cashfree.com

## Team: Nav OS - XM1
Team ID: team_DbzsGLrGFDdDzVsoQPgecryv
