# AGENTS.md — XMBot

## What This Is

Deterministic crypto trading bot management platform. Python 3.11+ with FastAPI backend, React web dashboard.

## Quick Commands

```bash
# Dev API
python -m ambot.main              # Start engine
python -m ambot.main --testnet    # Testnet mode

# Dev web dashboard
cd web && python -m ambot.web.main --port 3003

# Lint
ruff check .

# Typecheck
mypy .

# Tests
pytest tests/

# Build web (if applicable)
cd web && npm run build
```

## Package Structure

- `ambot/` — Core Python package
  - `ambot/main.py` — Entry point (`python -m ambot.main`)
  - `ambot/core/` — Engine, persistence, scheduler, state
  - `ambot/broker/` — Exchange connectivity, key vault
  - `ambot/strategies/` — Trading strategies (DeterministicStrategy default)
  - `ambot/risk/` — Risk management
  - `ambot/journal/` — Trade journaling
  - `ambot/reconciliation/` — Position reconciliation
  - `ambot/commissions/` — Commission handling
  - `ambot/social/` — Social trading features
- `web/` — Python-based web API (FastAPI routers), NOT a React app
- `tests/` — pytest tests
- `requirements/` — Pinned dependency files

## Key Conventions

- Entry point: `python -m ambot.main` (not `uvicorn api.main:app`)
- Requires `VAULT_MASTER_KEY_HEX` env var to decrypt API keys
- Uses SQLAlchemy for persistence
- Trading modes: `paper` (default) and `live`
- Config via `ambot/config.py` with env var loading
- Logs to `logs/ambot.log`

## Dependencies

- numpy, pandas, ta-lib (technical analysis)
- ccxt (exchange connectivity)
- redis (caching/pub-sub)
- sqlalchemy (ORM)
- fastapi, uvicorn (web API)

## Deployment

- VPS: `/root/nexus/xmbot`
- Domain: xmbot.online
- Ports: 8000 (API), 3003 (Web Dashboard)
- Systemd services: `xmbot-api`, `xmbot-web`
- Deploy: `bash deploy-xmbot.sh` from NEXUS-01 root
