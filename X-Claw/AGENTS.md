# AGENTS.md — XClaw v3

## What This Is

NavOS AI Executive Assistant — multi-interface AI agent platform with web dashboard, Telegram bot, CLI, and agent swarm.

## Quick Commands

```bash
# Dev (web interface, default)
python main.py

# CLI mode
python main.py --interface cli

# Telegram only
python main.py --interface telegram

# Web + Telegram simultaneously
python main.py --interface all

# Custom port
python main.py --port 8080

# First-time setup
bash scripts/setup.sh
```

## Architecture

- `main.py` — Entry point, builds full v3 stack
- `core/` — AgentLoop, Commander, Gateway, Router, Scheduler, Memory, Telemetry
- `agents/` — ResearchAgent, ContentAgent, LeadsAgent, TasksAgent, MarketsAgent, CodeAgent, ToolBox, Swarm
- `brain/` — LLMRouter (multi-provider LLM abstraction)
- `interface/` — Web (FastAPI), CLI, Telegram interfaces
- `memory/` — SQLite task DB, context files, knowledge base, logs
- `plugins/` — Plugin system for extending tools
- `scripts/` — Setup and utility scripts

## Key Conventions

- Uses FastAPI + uvicorn for web (NOT Flask despite deploy script comments)
- Email-gated admin auth
- Multi-LLM provider support via LLMRouter
- Agent swarm with parallel task dispatch (`swarm_task` tool)
- MCP server support via `mcp_servers.json`
- Scheduler for recurring tasks
- Plugin manager for extensible tools
- `.env` file for configuration (loaded manually, not via dotenv only)

## Dependencies

- fastapi, uvicorn, python-telegram-bot
- httpx (async HTTP for LLM calls, web search)
- beautifulsoup4 (HTML parsing for research)
- pyyaml, python-dotenv

## Deployment

- VPS: `/root/nexus/xclaw`
- Domain: navos.space (admin only)
- Port: 8000 (web + API combined)
- Systemd: `xclaw.service`
- Deploy: `bash deploy-xclaw.sh` from NEXUS-01 root
