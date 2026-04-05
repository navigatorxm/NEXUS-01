#!/bin/bash
# Deploy XMBot AI Terminal - Terminal First Quant Trading Platform
# Domain: xmbot.online
# Ports: 8000 (API), 3003 (Web Dashboard)
# Features: AI-powered, Data-driven, Math-driven quant trading
# Run from: /d/NEXUS-01/ (root of NEXUS-01 collection)

set -e

echo "================================"
echo "XMBot AI Terminal Deployment"
echo "================================"

DEPLOY_DIR="/root/nexus/xmbot"
PROJECT_DIR="./xmbot"
DOMAIN="xmbot.online"
API_PORT=8000
WEB_PORT=3003

# ── Upload source to VPS ──────────────────────────────────────────────
echo "[1/5] Uploading source to VPS..."
ssh root@144.126.221.242 "mkdir -p $DEPLOY_DIR"
scp -r "$PROJECT_DIR"/* root@144.126.221.242:$DEPLOY_DIR/

# ── Build and configure on VPS ────────────────────────────────────────
echo "[2/5] Setting up Python environment on VPS..."
ssh root@144.126.221.242 << ENDSSH
set -e
cd $DEPLOY_DIR

# Create virtualenv on VPS
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Create logs directory
mkdir -p logs

echo "[3/5] Building web dashboard..."
if [ -d "web" ] && [ -f "web/package.json" ]; then
  cd web
  npm install
  npm run build
  cd ..
fi

echo "[4/5] Creating systemd services..."

# XMBot API Service (FastAPI/uvicorn)
cat > /etc/systemd/system/xmbot-api.service << EOF
[Unit]
Description=XMBot API Server
After=postgresql.service redis-server.service

[Service]
User=root
WorkingDirectory=$DEPLOY_DIR
EnvironmentFile=$DEPLOY_DIR/.env
Environment="DATABASE_URL=\${DATABASE_URL}"
Environment="REDIS_URL=\${REDIS_URL:-redis://localhost:6379}"
Environment="TRADING_MODE=\${TRADING_MODE:-paper}"
ExecStart=$DEPLOY_DIR/venv/bin/python -m ambot.main
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# XMBot Web Dashboard Service
cat > /etc/systemd/system/xmbot-web.service << EOF
[Unit]
Description=XMBot Web Dashboard
After=xmbot-api.service network.target

[Service]
User=root
WorkingDirectory=$DEPLOY_DIR
ExecStart=$DEPLOY_DIR/venv/bin/python -m ambot.web.main --port $WEB_PORT
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

echo "[5/5] Starting services..."
systemctl daemon-reload
systemctl enable xmbot-api xmbot-web
systemctl restart xmbot-api
sleep 3
systemctl restart xmbot-web
sleep 3
systemctl status xmbot-api xmbot-web --no-pager
ENDSSH

echo ""
echo "✅ XMBot AI Terminal deployed successfully!"
echo "📍 Domain: https://$DOMAIN"
echo "⚡ API Endpoint: https://$DOMAIN:$API_PORT"
echo "📊 Web Dashboard: https://$DOMAIN:$WEB_PORT"
echo "🤖 Mode: Terminal-First, AI-Powered, Quant Trading"
echo "📈 View logs:"
echo "   API:       ssh root@144.126.221.242 'journalctl -u xmbot-api -f'"
echo "   Dashboard: ssh root@144.126.221.242 'journalctl -u xmbot-web -f'"
