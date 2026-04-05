import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  unit?: string
  icon: React.ReactNode
  trend?: { value: number; positive: boolean }
  color: string
  className?: string
}

export default function MetricCard({
  title,
  value,
  unit,
  icon,
  trend,
  color,
  className,
}: MetricCardProps) {
  return (
    <div className={cn('glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground">{value}</span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
          {trend && (
            <p className={cn('text-xs mt-1', trend.positive ? 'text-success' : 'text-destructive')}>
              {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}% from last hour
            </p>
          )}
        </div>
        <div className={cn('p-2.5 rounded-lg', color)}>
          {icon}
        </div>
      </div>
    </div>
  )
}
