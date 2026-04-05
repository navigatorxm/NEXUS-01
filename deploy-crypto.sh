#!/bin/bash
# Deploy CryptoGod + CrypD Admin Dashboard
# Domains: xmone.xyz, xm1.space
# Port: 3001
# Run from: /d/NEXUS-01/ (root of NEXUS-01 collection)

set -e

echo "================================"
echo "CryptoGod + CrypD Deployment"
echo "================================"

DEPLOY_DIR="/root/nexus/crypto"
PROJECT_DIR="./CryptoGod"
DOMAIN1="xmone.xyz"
DOMAIN2="xm1.space"
PORT=3001

# ── Build locally ──────────────────────────────────────────────────────
echo "[1/4] Installing dependencies..."
cd "$PROJECT_DIR"
pnpm install

echo "[2/4] Building for production..."
pnpm build

# ── Deploy to VPS ─────────────────────────────────────────────────────
echo "[3/4] Uploading to VPS..."
ssh root@144.126.221.242 "mkdir -p $DEPLOY_DIR/prod"

# Copy build artifacts (NOT node_modules — install on VPS)
scp -r .next/ public/ package.json pnpm-lock.yaml root@144.126.221.242:$DEPLOY_DIR/prod/

# ── Configure and start on VPS ────────────────────────────────────────
echo "[4/4] Configuring and starting service on VPS..."
ssh root@144.126.221.242 << ENDSSH
set -e
cd $DEPLOY_DIR/prod

# Install production deps on VPS
pnpm install --frozen-lockfile --prod

# Write env file on VPS
cat > .env.production << 'EOF'
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=\${WALLETCONNECT_PROJECT_ID}
NEXT_PUBLIC_ETHEREUM_RPC=https://eth.llamarpc.com
ETHERSCAN_API_KEY=\${ETHERSCAN_API_KEY}
NEXT_PUBLIC_PINATA_API_KEY=\${PINATA_API_KEY}
DATABASE_URL=\${DATABASE_URL}
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://$DOMAIN1
PORT=$PORT
EOF

# Create systemd service
cat > /etc/systemd/system/cryptogod.service << 'EOF'
[Unit]
Description=CryptoGod + CrypD Admin Dashboard
After=network.target

[Service]
User=root
WorkingDirectory=$DEPLOY_DIR/prod
EnvironmentFile=$DEPLOY_DIR/prod/.env.production
ExecStart=$(which pnpm) start
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable cryptogod
systemctl restart cryptogod
sleep 3
systemctl status cryptogod --no-pager
ENDSSH

echo ""
echo "✅ CryptoGod + CrypD deployed successfully!"
echo "📍 Domains: https://$DOMAIN1 | https://$DOMAIN2"
echo "🔌 Port: $PORT"
echo "⚙️  View logs: ssh root@144.126.221.242 'journalctl -u cryptogod -f'"
