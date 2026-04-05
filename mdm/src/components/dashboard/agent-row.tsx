'use client'

import { cn } from '@/lib/utils'
import { AgentStatus } from '@/lib/constants'

interface AgentRowProps {
  id: string
  name: string
  status: AgentStatus
  cpu: number
  memory: number
  uptime: string
  tasksCompleted: number
  lastHeartbeat: string
}

const statusConfig: Record<AgentStatus, { label: string; color: string; bg: string }> = {
  online: { label: 'Online', color: 'text-success', bg: 'bg-success/10' },
  offline: { label: 'Offline', color: 'text-destructive', bg: 'bg-destructive/10' },
  warning: { label: 'Warning', color: 'text-warning', bg: 'bg-warning/10' },
  pending: { label: 'Pending', color: 'text-muted-foreground', bg: 'bg-muted' },
}

export default function AgentRow({
  name,
  status,
  cpu,
  memory,
  uptime,
  tasksCompleted,
  lastHeartbeat,
}: AgentRowProps) {
  const config = statusConfig[status]

  return (
    <div className="flex items-center justify-between py-4 px-4 border-b border-border/30 last:border-b-0 hover:bg-secondary/30 transition-colors">
      <div className="flex items-center gap-3 min-w-[200px]">
        <div className={cn('w-2 h-2 rounded-full', `status-dot-${status}`)} />
        <div>
          <p className="font-medium text-sm text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground font-mono">{lastHeartbeat}</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <div className="text-center min-w-[80px]">
          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', config.color, config.bg)}>
            {config.label}
          </span>
        </div>

        <div className="min-w-[120px]">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">CPU</span>
            <span className="text-foreground font-medium">{cpu}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-500',
                cpu < 50 ? 'bg-success' : cpu < 75 ? 'bg-warning' : 'bg-destructive'
              )}
              style={{ width: `${cpu}%` }}
            />
          </div>
        </div>

        <div className="min-w-[120px]">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Memory</span>
            <span className="text-foreground font-medium">{memory}MB</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-500',
                memory < 1024 ? 'bg-success' : memory < 2048 ? 'bg-warning' : 'bg-destructive'
              )}
              style={{ width: `${Math.min((memory / 4096) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="min-w-[100px] text-center">
          <p className="text-sm text-foreground font-medium">{uptime}</p>
          <p className="text-[10px] text-muted-foreground">Uptime</p>
        </div>

        <div className="min-w-[100px] text-center">
          <p className="text-sm text-foreground font-medium">{tasksCompleted.toLocaleString()}</p>
          <p className="text-[10px] text-muted-foreground">Tasks</p>
        </div>
      </div>
    </div>
  )
}
