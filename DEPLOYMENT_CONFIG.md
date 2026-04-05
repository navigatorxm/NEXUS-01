# NEXUS-01 Deployment Configuration

**VPS IP:** 144.126.221.242
**OS:** Ubuntu 22.04 LTS
**Root Access:** root@144.126.221.242

## 🌐 Domain Configuration (Namecheap)

### Namecheap DNS Records to Add

**For each domain, go to Namecheap Advanced DNS tab:**

#### 1. **navos.space** (XClaw NEXUS-01 - Admin Only)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     navos.space
```

#### 2. **xmbot.online** (XMBot Terminal)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     xmbot.online
```

#### 3. **xmone.online** (XMOne Platform)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     xmone.online
```

#### 4. **traderos.online** (SentinalFi Trading)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     traderos.online
```

#### 5. **xmone.xyz** (CryptoGod + CrypD)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     xmone.xyz
```

#### 6. **xm1.space** (CryptoGod + CrypD)
```
Type    Name    Value
A       @       144.126.221.242
CNAME   www     xm1.space
```

**⚠️ DNS Propagation:** Changes take 15-30 minutes. Verify with:
```bash
dig +short A navos.space
```

---

## 🚀 Deployment Order

### 1️⃣ CrypD + CryptoGod Admin Dashboard (xmone.xyz, xm1.space)
- Type: Next.js 14 + Web3
- Ports: 3001

### 2️⃣ XClaw NEXUS-01 (navos.space - Admin Only)
- Type: Python + React
- Ports: 5000 (backend), 3000 (frontend)

### 3️⃣ XClaw x DClaw Work Dashboard
- Admins: Dr.DJ, Navigator
- Ports: 3002 (frontend), 5001 (backend)

### 4️⃣ XMBot AI Terminal (xmbot.online)
- Type: Terminal-first quant trading
- Ports: 8000 (API), 3003 (Web)

### 5️⃣ Hire4Sure (xmone.online)
- Type: Next.js recruitment
- Port: 3004

---

## 📁 VPS Directory Structure

```
/root/
├── nexus/                    # Main deployment
│   ├── crypto/              # CrypD + CryptoGod
│   ├── xclaw/               # XClaw main
│   ├── xclaw-dclaw/         # Collaboration (Dr.DJ + Navigator)
│   ├── xmbot/               # XMBot trading terminal
│   ├── hire4sure/           # Recruitment
│   └── scripts/             # Deployment scripts
│
├── drj-projects/            # SEPARATE PATH FOR DR.DJ
│   ├── websites/
│   ├── support/
│   └── builds/
│
└── backups/                 # Daily backups
```

---

## 🚀 Quick Start Commands

```bash
# SSH into VPS
ssh root@144.126.221.242

# Create directories
mkdir -p /root/nexus /root/drj-projects /root/backups

# Update system
apt update && apt upgrade -y

# Install essentials
apt install -y curl wget git npm nodejs python3 python3-pip docker.io docker-compose nginx postgresql certbot python3-certbot-nginx

# Start services
systemctl start docker postgresql nginx
systemctl enable docker postgresql nginx
```

---

## 🔐 Security Notes

- Use strong database passwords
- Enable firewall (UFW)
- Set up SSL with Certbot
- Daily automated backups
- Rate limiting on all endpoints
- Admin-only access controls
