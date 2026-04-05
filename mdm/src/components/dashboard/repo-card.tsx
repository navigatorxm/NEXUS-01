import { cn } from '@/lib/utils'
import { RepoStatus } from '@/lib/constants'
import { GitBranch, Clock, Star } from 'lucide-react'

interface RepoCardProps {
  name: string
  description: string
  status: RepoStatus
  branch: string
  lastCommit: string
  commits: number
  stars: number
  health: number
  deployments: number
  issues: number
  pullRequests: number
}

const statusConfig: Record<RepoStatus, { label: string; color: string; bg: string }> = {
  online: { label: 'Online', color: 'text-success', bg: 'bg-success/10' },
  offline: { label: 'Offline', color: 'text-destructive', bg: 'bg-destructive/10' },
  warning: { label: 'Warning', color: 'text-warning', bg: 'bg-warning/10' },
  pending: { label: 'Pending', color: 'text-muted-foreground', bg: 'bg-muted' },
}

export default function RepoCard({
  name,
  description,
  status,
  branch,
  lastCommit,
  commits,
  stars,
  health,
  deployments,
  issues,
  pullRequests,
}: RepoCardProps) {
  const config = statusConfig[status]

  return (
    <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={cn('w-2 h-2 rounded-full', `status-dot-${status}`)} />
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
        </div>
        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', config.color, config.bg)}>
          {config.label}
        </span>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-1">{description}</p>

      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <GitBranch className="h-3 w-3" />
          {branch}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {lastCommit}
        </span>
        <span className="flex items-center gap-1">
          <Star className="h-3 w-3" />
          {stars}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3 pt-3 border-t border-border/50">
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">{commits}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Commits</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">{deployments}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Deploys</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">{issues}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Issues</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">{pullRequests}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">PRs</p>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-muted-foreground">Health</span>
          <span className={cn('font-medium', config.color)}>{health}%</span>
        </div>
        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500',
              status === 'online' && 'bg-success',
              status === 'warning' && 'bg-warning',
              status === 'offline' && 'bg-destructive'
            )}
            style={{ width: `${health}%` }}
          />
        </div>
      </div>
    </div>
  )
}
