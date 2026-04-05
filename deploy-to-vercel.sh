#!/bin/bash

# NEXUS-01 Vercel Deployment Script
# Deploys all 4 projects to Vercel with proper environment variables

set -e

echo "================================"
echo "NEXUS-01 Vercel Deployment"
echo "================================"

# Cashfree Credentials (source from .env or set as environment variables)
CASHFREE_KEY="${CASHFREE_KEY:-}"
CASHFREE_SECRET="${CASHFREE_SECRET:-}"

if [ -z "$CASHFREE_KEY" ] || [ -z "$CASHFREE_SECRET" ]; then
  echo "❌ Error: CASHFREE_KEY and CASHFREE_SECRET must be set as environment variables"
  echo ""
  echo "Set them from your .env file:"
  echo "  source .env"
  echo "  ./deploy-to-vercel.sh"
  echo ""
  exit 1
fi

# Generate NEXTAUTH_SECRET if not set
if [ -z "$NEXTAUTH_SECRET" ]; then
  NEXTAUTH_SECRET=$(openssl rand -base64 32)
  echo "Generated NEXTAUTH_SECRET: $NEXTAUTH_SECRET"
fi

# Verify Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
  echo "❌ Vercel CLI not found. Install with: npm install -g vercel"
  exit 1
fi

echo ""
echo "📦 Project 1: NavOS (mdm)"
echo "========================="
cd mdm
echo "Deploying to xm1.space..."
vercel deploy --prod \
  --name navos \
  --team="nav-os-xm1" \
  --env "NEXT_PUBLIC_CASHFREE_KEY=$CASHFREE_KEY" \
  --env "CASHFREE_SECRET=$CASHFREE_SECRET" \
  --env "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" \
  --yes
cd ..

echo ""
echo "📦 Project 2: Hire4Sure"
echo "======================"
cd hire4sure
echo "Deploying to xmone.online..."
vercel deploy --prod \
  --name hire4sure \
  --team="nav-os-xm1" \
  --env "NEXT_PUBLIC_CASHFREE_KEY=$CASHFREE_KEY" \
  --env "CASHFREE_SECRET=$CASHFREE_SECRET" \
  --env "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" \
  --yes
cd ..

echo ""
echo "📦 Project 3: CrypD"
echo "==================="
cd CrypD/frontend
echo "Deploying to cryptod.space..."
vercel deploy --prod \
  --name cryptod \
  --team="nav-os-xm1" \
  --env "NEXT_PUBLIC_CASHFREE_KEY=$CASHFREE_KEY" \
  --env "CASHFREE_SECRET=$CASHFREE_SECRET" \
  --env "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" \
  --yes
cd ../..

echo ""
echo "📦 Project 4: CryptoGod"
echo "======================="
cd CryptoGod
echo "Deploying to cryptogod.space..."
vercel deploy --prod \
  --name cryptogod \
  --team="nav-os-xm1" \
  --env "NEXT_PUBLIC_CASHFREE_KEY=$CASHFREE_KEY" \
  --env "CASHFREE_SECRET=$CASHFREE_SECRET" \
  --env "NEXTAUTH_SECRET=$NEXTAUTH_SECRET" \
  --yes
cd ..

echo ""
echo "✅ Deployment Complete!"
echo ""
echo "Next Steps:"
echo "1. Update DNS records with CNAME values from Vercel dashboard"
echo "2. Add custom domains to each Vercel project"
echo "3. Enable auto-deployment from GitHub (if not already enabled)"
echo "4. Test each project URL"
echo ""
echo "Dashboard: https://vercel.com/teams/nav-os-xm1"
