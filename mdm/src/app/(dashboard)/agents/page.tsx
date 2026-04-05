'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/header'
import AgentRow from '@/components/dashboard/agent-row'
import { AGENTS, type Agent } from '@/lib/constants'
import { Cpu, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MetricCard from '@/components/dashboard/metric-card'

type FilterType = 'all' | 'online' | 'warning' | 'offline'

export default function AgentsPage() {
  const [loading, setLoading] = useState(true)
  const [agents, setAgents] = useState<Agent[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await fetch('/api/agents')
        const data = await res.json()
        if (data.success) setAgents(data.data)
      } catch (error) {
        console.error('Failed to fetch agents:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAgents()
  }, [])

  const filteredAgents = filter === 'all' ? agents : agents.filter((a) => a.status === filter)

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: agents.length },
    { key: 'online', label: 'Online', count: agents.filter((a) => a.status === 'online').length },
    { key: 'warning', label: 'Warning', count: agents.filter((a) => a.status === 'warning').length },
    { key: 'offline', label: 'Offline', count: agents.filter((a) => a.status === 'offline').length },
  ]

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-48 bg-secondary rounded" />
        <div className="h-48 bg-secondary rounded-xl" />
      </div>
    )
  }

  const onlineAgents = agents.filter((a) => a.status === 'online')
  const avgCpu = onlineAgents.length > 0
    ? Math.round(onlineAgents.reduce((sum, a) => sum + a.cpu, 0) / onlineAgents.length)
    : 0
  const totalTasks = agents.reduce((sum, a) => sum + a.tasksCompleted, 0)

  return (
    <div className="space-y-6">
      <Header
        title="Agents"
        description="Monitor agent health and performance"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          title="Active Agents"
          value={agents.filter((a) => a.status === 'online').length}
          icon={<Cpu className="h-5 w-5 text-success" />}
          color="bg-success/10"
        />
        <MetricCard
          title="Average CPU"
          value={avgCpu}
          unit="%"
          icon={<Cpu className="h-5 w-5 text-primary" />}
          color="bg-primary/10"
        />
        <MetricCard
          title="Total Tasks"
          value={totalTasks.toLocaleString('en-US')}
          icon={<Cpu className="h-5 w-5 text-warning" />}
          color="bg-warning/10"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {filters.map((f) => (
          <Button
            key={f.key}
            variant={filter === f.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(f.key)}
            className="gap-2"
          >
            {f.label}
            <span className="text-xs opacity-70">{f.count}</span>
          </Button>
        ))}
      </div>

      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between py-3 px-4 text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50">
          <span className="min-w-[200px]">Agent</span>
          <div className="hidden md:flex items-center gap-8">
            <span className="min-w-[80px] text-center">Status</span>
            <span className="min-w-[120px]">CPU</span>
            <span className="min-w-[120px]">Memory</span>
            <span className="min-w-[100px] text-center">Uptime</span>
            <span className="min-w-[100px] text-center">Tasks</span>
          </div>
        </div>
        {filteredAgents.map((agent) => (
          <AgentRow key={agent.id} {...agent} />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <Cpu className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">No agents match the selected filter.</p>
        </div>
      )}
    </div>
  )
}
