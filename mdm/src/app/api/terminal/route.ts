import { NextResponse } from 'next/server'

const COMMANDS: Record<string, string> = {
  help: `Available commands:
  help          - Show this help message
  status        - Show system status
  repos         - List all repositories
  agents        - List all agents
  metrics       - Show system metrics
  uptime        - Show system uptime
  whoami        - Show current user
  clear         - Clear terminal
  date          - Show current date/time
  version       - Show system version`,

  status: `System Status: ALL SYSTEMS OPERATIONAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Repositories:  10/12 online
  Agents:        4/6 active
  CPU:           34%
  Memory:        62% (9.9GB / 16GB)
  Disk:          45% (225GB / 500GB)
  Uptime:        99.97%
  Response Time: 42ms`,

  repos: `Repository Status:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  nexus-core     [ONLINE]   main          2h ago
  nexus-agent    [ONLINE]   main          5h ago
  nexus-api      [ONLINE]   develop       1d ago
  nexus-ui       [WARNING]  feature/v2    3d ago
  nexus-db       [ONLINE]   main          6h ago
  nexus-auth     [ONLINE]   main          12h ago
  nexus-monitor  [OFFLINE]  main          5d ago
  nexus-deploy   [ONLINE]   main          1h ago
  nexus-config   [ONLINE]   main          2d ago
  nexus-logs     [WARNING]  hotfix/rotate 4d ago
  nexus-security [ONLINE]   main          8h ago
  nexus-docs     [ONLINE]   main          1d ago`,

  agents: `Agent Status:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  agent-001  Orchestrator      [ONLINE]   CPU: 23%  MEM: 512MB
  agent-002  Code Analyzer     [ONLINE]   CPU: 45%  MEM: 1024MB
  agent-003  Deploy Bot        [ONLINE]   CPU: 12%  MEM: 256MB
  agent-004  Security Scanner  [WARNING]  CPU: 78%  MEM: 2048MB
  agent-005  Log Processor     [ONLINE]   CPU: 34%  MEM: 768MB
  agent-006  Backup Agent      [OFFLINE]  CPU: 0%   MEM: 0MB`,

  metrics: `System Metrics:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  CPU Usage:       34%
  Memory Usage:    62% (9.9GB / 16GB)
  Disk Usage:      45% (225GB / 500GB)
  Network In:      1.2 MB/s
  Network Out:     0.8 MB/s
  Uptime:          99.97%
  Response Time:   42ms
  Active Conns:    127
  Req/min:         2,847`,

  uptime: `System Uptime: 99.97%
Last incident: 14 days ago (resolved)
Current session: 14d 7h 23m`,

  whoami: `xos.owner@gmail.com
Role: OWNER
Access Level: FULL`,

  date: new Date().toISOString(),

  version: `Navigator OS Control Panel v1.0.0
Next.js 14.2.15
Better Auth 1.1.0
Prisma 5.20.0
Node.js ${process.version}`,
}

export async function POST(request: Request) {
  try {
    const { command } = await request.json()

    if (!command || typeof command !== 'string') {
      return NextResponse.json(
        { error: 'Command is required' },
        { status: 400 }
      )
    }

    const trimmedCommand = command.trim().toLowerCase()

    if (trimmedCommand === 'clear') {
      return NextResponse.json({ output: '__CLEAR__' })
    }

    const output = COMMANDS[trimmedCommand]

    if (!output) {
      return NextResponse.json({
        output: `Command not found: ${command}\nType 'help' for available commands.`,
      })
    }

    return NextResponse.json({ output })
  } catch (error) {
    console.error('Terminal command error:', error)
    return NextResponse.json(
      { error: 'Failed to execute command' },
      { status: 500 }
    )
  }
}
