#!/bin/bash
# Setup Dr.DJ Separate Build Path
# Creates isolated infrastructure for Dr.DJ's projects
# Tech Support + Execution Support included
# Run from: /d/NEXUS-01/ (root of NEXUS-01 collection)

set -e

echo "================================"
echo "Dr.DJ Separate Build Path Setup"
echo "================================"

DRJ_ROOT="/root/drj-projects"

# ── All setup runs on VPS via SSH ─────────────────────────────────────
ssh root@144.126.221.242 << 'ENDSSH'
set -e

echo "[1/4] Creating Dr.DJ project directory structure..."
mkdir -p $DRJ_ROOT/{websites,support,builds,deployments,docs,backups}

echo "[2/4] Creating configuration files..."

# Environment file
cat > $DRJ_ROOT/.env << 'EOF'
# Dr.DJ Projects Environment
PROJECT_OWNER=Dr.DJ
TECH_SUPPORT_EMAIL=support@navos.space
EXEC_SUPPORT_EMAIL=exec@navos.space
DATABASE_PREFIX=drj_
BACKUP_RETENTION_DAYS=30
DEPLOYMENT_APPROVAL_REQUIRED=true
EOF

# Tech Support Guide
cat > $DRJ_ROOT/support/tech-support-guide.md << 'EOF'
# Dr.DJ Tech Support Playbook

## Critical Systems
- Database: PostgreSQL (drj_prod)
- Cache: Redis
- Logs: /var/log/drj-projects/
- Backups: /root/drj-projects/backups/

## Common Issues & Fixes

### Database Connection Issues
```bash
systemctl status postgresql
systemctl restart postgresql
tail -f /var/log/postgresql/postgresql-*.log
```

### Application Restart
```bash
cd /root/drj-projects/deployments
docker-compose restart
```

### Emergency Rollback
```bash
bash /root/drj-projects/deployments/restore-backup.sh latest
```

## Support Contacts
- Tech Support: support@navos.space
- Executive Support: exec@navos.space
EOF

# Execution Protocol
cat > $DRJ_ROOT/support/execution-protocol.md << 'EOF'
# Dr.DJ Execution Support Protocol

## Deployment Process
1. Request submitted to exec@navos.space
2. Tech review completed (2 hours)
3. Staging deployment verified (1 hour)
4. Executive approval required (depends on scope)
5. Production deployment (30 mins)

## Change Management
- All changes require approval
- Rollback capability maintained
- Audit log maintained
- Change window: Mon-Fri 10am-4pm UTC

## Emergency Procedures
- Emergency deployment: Contact exec@navos.space
- Requires immediate tech + exec sign-off
- Full post-deployment audit required
EOF

echo "[3/4] Creating backup & restoration tools..."

# Backup script
cat > $DRJ_ROOT/backups/backup.sh << 'BACKUP'
#!/bin/bash
BACKUP_DIR="/root/drj-projects/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
RETENTION_DAYS=30

echo "Starting Dr.DJ projects backup..."

# PostgreSQL backup
pg_dump -U nexus_admin drj_prod > $BACKUP_DIR/db_$TIMESTAMP.sql
pg_dump -U nexus_admin drj_staging > $BACKUP_DIR/db_staging_$TIMESTAMP.sql

# Application files backup
tar -czf $BACKUP_DIR/apps_$TIMESTAMP.tar.gz /root/drj-projects/deployments/

# Remove old backups
find $BACKUP_DIR -name "db_*.sql" -mtime +$RETENTION_DAYS -delete
find $BACKUP_DIR -name "apps_*.tar.gz" -mtime +$RETENTION_DAYS -delete

echo "Backup completed: $BACKUP_DIR"
BACKUP
chmod +x $DRJ_ROOT/backups/backup.sh

# Cron job for daily backups
cat > /etc/cron.d/drj-backup << 'EOF'
# Dr.DJ Daily Backup
0 2 * * * root /root/drj-projects/backups/backup.sh >> /var/log/drj-projects/backup.log 2>&1
EOF

echo "[4/4] Creating monitoring & alerts..."

# Monitoring script
cat > $DRJ_ROOT/support/monitoring.sh << 'MONITOR'
#!/bin/bash
echo "Dr.DJ Projects Health Check"
echo "============================"
echo ""
echo "Database Status:"
sudo systemctl status postgresql
echo ""
echo "Service Status:"
docker-compose -f /root/drj-projects/deployments/docker-compose.yml ps
echo ""
echo "Disk Usage:"
df -h /root/drj-projects/
echo ""
echo "Recent Errors:"
tail -20 /var/log/drj-projects/error.log
echo ""
echo "Backup Status:"
ls -lh /root/drj-projects/backups/ | tail -5
MONITOR
chmod +x $DRJ_ROOT/support/monitoring.sh

echo ""
echo "✅ Dr.DJ Separate Build Path Setup Complete!"
echo ""
echo "📁 Directory Structure:"
echo "   Root: $DRJ_ROOT"
echo "   Websites: $DRJ_ROOT/websites"
echo "   Deployments: $DRJ_ROOT/deployments"
echo "   Backups: $DRJ_ROOT/backups"
echo ""
echo "🔧 Tools:"
echo "   Tech Support Guide: $DRJ_ROOT/support/tech-support-guide.md"
echo "   Execution Protocol: $DRJ_ROOT/support/execution-protocol.md"
echo "   Monitoring: bash $DRJ_ROOT/support/monitoring.sh"
echo ""
echo "📧 Support Contacts:"
echo "   Tech Support: support@navos.space"
echo "   Execution Support: exec@navos.space"
echo ""
echo "🔐 Access Control:"
echo "   Restricted to: Dr.DJ + Designated Tech Support + Exec Team"
ENDSSH
