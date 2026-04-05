#!/bin/bash
# Deploy XClaw NEXUS-01 (Admin Only)
# Domain: navos.space
# Port: 8000 (web dashboard + API, FastAPI/uvicorn)
# Auth: Email-gated admin access
# Run from: /d/NEXUS-01/ (root of NEXUS-01 collection)

set -e

echo "================================"
echo "XClaw NEXUS-01 Deployment"
echo "================================"

DEPLOY_DIR="/root/nexus/xclaw"
PROJECT_DIR="./X-Claw"
DOMAIN="navos.space"
PORT=8000

# ── Upload source to VPS ──────────────────────────────────────────────
echo "[1/4] Uploading source to VPS..."
ssh root@144.126.221.242 "mkdir -p $DEPLOY_DIR"
scp -r "$PROJECT_DIR"/* root@144.126.221.242:$DEPLOY_DIR/

# ── Build and configure on VPS ────────────────────────────────────────
echo "[2/4] Setting up Python environment on VPS..."
ssh root@144.126.221.242 << ENDSSH
set -e
cd $DEPLOY_DIR

# Create virtualenv on VPS (not portable across machines)
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo "[3/4] Creating systemd service..."
cat > /etc/systemd/system/xclaw.service << EOF
[Unit]
Description=XClaw NEXUS-01 Admin Platform
After=network.target

[Service]
User=root
WorkingDirectory=$DEPLOY_DIR
Environment="FLASK_APP=main.py"
Environment="PORT=$PORT"
Environment="DATABASE_URL=\${DATABASE_URL}"
ExecStart=$DEPLOY_DIR/venv/bin/python main.py --interface web --port $PORT
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

echo "[4/4] Starting service..."
systemctl daemon-reload
systemctl enable xclaw
systemctl restart xclaw
sleep 3
systemctl status xclaw --no-pager
ENDSSH

echo ""
echo "✅ XClaw NEXUS-01 deployed successfully!"
echo "📍 Domain: https://$DOMAIN"
echo "🔐 Auth: Admin-only (email-gated)"
echo "🔌 Port: $PORT"
echo "📊 View logs: ssh root@144.126.221.242 'journalctl -u xclaw -f'"
