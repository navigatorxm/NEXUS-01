# NEXUS-01 Complete Deployment Guide

## 📋 Quick Reference

| Project | Domain | Port | Status |
|---------|--------|------|--------|
| CryptoGod/CrypD | xmone.xyz, xm1.space | 3001 | Ready to deploy |
| XClaw | navos.space | 5000/3000 | Ready to deploy |
| XMBot Terminal | xmbot.online | 8000/3003 | Ready to deploy |
| XMOne | xmone.online | 3004 | Ready to deploy |
| SentinalFi | traderos.online | 3005 | Ready to deploy |
| Dr.DJ Projects | /root/drj-projects | Various | Isolated path |

---

## 🔧 Step-by-Step Deployment

### STEP 1: VPS Initial Setup (10 minutes)

```bash
# SSH into VPS
ssh root@144.126.221.242

# Update system
apt update && apt upgrade -y

# Install dependencies
apt install -y curl wget git npm nodejs python3 python3-pip docker.io docker-compose nginx postgresql postgresql-contrib openssl certbot python3-certbot-nginx redis-server

# Start services
systemctl start docker postgresql nginx redis-server
systemctl enable docker postgresql nginx redis-server

# Create directories
mkdir -p /root/nexus /root/drj-projects /root/backups /var/log/nexus-projects /var/log/drj-projects
```

### STEP 2: Configure PostgreSQL (5 minutes)

```bash
# Access PostgreSQL
sudo -u postgres psql

# Create databases and user
CREATE USER nexus_admin WITH PASSWORD 'SecurePassword123!';
CREATE DATABASE nexus_prod OWNER nexus_admin;
CREATE DATABASE xclaw_prod OWNER nexus_admin;
CREATE DATABASE xmbot_prod OWNER nexus_admin;
CREATE DATABASE drj_prod OWNER nexus_admin;
CREATE DATABASE drj_staging OWNER nexus_admin;
ALTER ROLE nexus_admin WITH CREATEDB;
\q
```

### STEP 3: Setup SSL Certificates (10 minutes)

```bash
# Get SSL certificates for all domains
certbot certonly --standalone -d navos.space -d www.navos.space
certbot certonly --standalone -d xmbot.online -d www.xmbot.online
certbot certonly --standalone -d xmone.xyz -d www.xmone.xyz
certbot certonly --standalone -d xm1.space -d www.xm1.space
certbot certonly --standalone -d xmone.online -d www.xmone.online
certbot certonly --standalone -d traderos.online -d www.traderos.online

# Auto-renewal
systemctl enable certbot.timer
```

### STEP 4: Configure Namecheap DNS (Immediate)

**For each domain in Namecheap → Advanced DNS:**

Add these records:
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     <domain-name>
```

Wait 15-30 minutes for propagation.

### STEP 5: Nginx Configuration (5 minutes)

```bash
# Copy nginx config
scp /d/NEXUS-01/nginx-config.conf root@144.126.221.242:/etc/nginx/sites-available/nexus

# Enable and test
ssh root@144.126.221.242 << 'EOF'
ln -sf /etc/nginx/sites-available/nexus /etc/nginx/sites-enabled/nexus
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl restart nginx
EOF
```

### STEP 6: Deploy in Order

#### 6.1 - CryptoGod + CrypD (First Priority)
```bash
bash /d/NEXUS-01/deploy-crypto.sh
```

#### 6.2 - XClaw NEXUS-01 (Admin Only)
```bash
bash /d/NEXUS-01/deploy-xclaw.sh
```

#### 6.3 - Dr.DJ Separate Path Setup
```bash
bash /d/NEXUS-01/setup-drj-projects.sh
```

#### 6.4 - XMBot AI Terminal
```bash
bash /d/NEXUS-01/deploy-xmbot.sh
```

#### 6.5 - XMOne Hire4Sure
```bash
# Deploy Hire4Sure to xmone.online
cd /d/NEXUS-01/hire4sure
npm install && npm run build
# Copy to VPS...
```

---

## 🔍 Verification Checklist

After deployment, verify everything works:

```bash
# SSH into VPS
ssh root@144.126.221.242

# Check services
systemctl status postgresql nginx docker redis-server

# Check ports
netstat -tlnp | grep -E '3001|3000|5000|8000|3003|3004'

# Check DNS
dig +short A navos.space
dig +short A xmbot.online

# Test endpoints
curl -I https://xmone.xyz
curl -I https://navos.space
curl -I https://xmbot.online

# Check database
psql -U nexus_admin -d nexus_prod -c "SELECT 1"

# View logs
journalctl -u xclaw -f
journalctl -u xmbot-api -f
```

---

## 📊 Monitoring & Maintenance

### Daily Health Check
```bash
# Run on VPS
bash /root/drj-projects/support/monitoring.sh
```

### Backup Schedule
```bash
# Automatic daily backups at 2 AM UTC
# Location: /root/drj-projects/backups/
# Retention: 30 days
```

### Log Locations
```
/var/log/nexus-projects/          # Main logs
/var/log/drj-projects/            # Dr.DJ projects
/var/log/postgresql/              # Database
/var/log/nginx/                   # Web server
```

---

## 🚀 Post-Deployment

### 1. Update Environment Variables

Edit each `.env` file with real credentials:
- WalletConnect Project ID (CryptoGod)
- API Keys (Etherscan, Pinata)
- Database passwords
- Secret keys

### 2. Set Admin Accounts

```bash
# XClaw Admin
psql -U nexus_admin -d xclaw_prod << 'EOF'
INSERT INTO admins (email, role) VALUES ('admin@navos.space', 'owner');
EOF

# CryptoGod Admin
# Follow in-app setup wizard
```

### 3. Enable 2FA & MFA

- CryptoGod: Enable 2FA in settings
- XClaw: Set up TOTP
- Dr.DJ Projects: Add IP whitelisting

---

## 🔐 Security Hardening

```bash
# SSH into VPS and run
ssh root@144.126.221.242 << 'EOF'

# Setup UFW Firewall
apt install ufw
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw enable

# Harden SSH
sed -i 's/#PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config
systemctl restart sshd

# Setup fail2ban
apt install fail2ban
systemctl enable fail2ban
systemctl start fail2ban
EOF
```

---

## 📞 Support Contacts

- **Tech Support:** support@navos.space
- **Execution Support:** exec@navos.space
- **Emergency:** Contact Dr.DJ directly
- **Dr.DJ Projects:** /root/drj-projects/support/

---

## ✅ Deployment Checklist

- [ ] DNS records configured in Namecheap
- [ ] VPS dependencies installed
- [ ] PostgreSQL databases created
- [ ] SSL certificates obtained
- [ ] Nginx configured and tested
- [ ] CryptoGod/CrypD deployed
- [ ] XClaw deployed
- [ ] Dr.DJ path configured
- [ ] XMBot deployed
- [ ] Hire4Sure deployed
- [ ] All services running
- [ ] Backups configured
- [ ] Monitoring enabled
- [ ] Firewall configured
- [ ] 2FA enabled on all admin accounts
- [ ] Documentation updated

---

## 🎯 Access Links (After Deployment)

```
Production:
- CryptoGod Admin:     https://xmone.xyz
- XClaw NEXUS-01:     https://navos.space (Admin only)
- XMBot Terminal:     https://xmbot.online
- XMOne Hire4Sure:    https://xmone.online
- SentinalFi:         https://traderos.online

Internal:
- Dr.DJ Projects:     /root/drj-projects/
- PostgreSQL:         localhost:5432
- Redis:              localhost:6379
- Nginx:              https://<domain>
```

---

**Last Updated:** 2026-04-05
**Deployment Status:** Ready for Execution
