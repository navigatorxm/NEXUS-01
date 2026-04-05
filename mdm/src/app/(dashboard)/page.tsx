'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/header'
import RepoCard from '@/components/dashboard/repo-card'
import MetricCard from '@/components/dashboard/metric-card'
import AgentRow from '@/components/dashboard/agent-row'
import { Cpu, MemoryStick, Activity, Wifi, Clock, Server, GitBranch, CpuIcon, AlertTriangle } from 'lucide-react'
import { REPOS, AGENTS, SYSTEM_METRICS, type Repo, type Agent } from '@/lib/constants'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'

const chartData = SYSTEM_METRICS.cpu.history.map((cpu, i) => ({
  time: `${i * 5}m`,
  cpu,
  memory: SYSTEM_METRICS.memory.history[i],
  network: SYSTEM_METRICS.network.history[i],
}))

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [repos, setRepos] = useState<Repo[]>([])
  const [agents, setAgents] = useState<Agent[]>([])
  const [metrics, setMetrics] = useState<typeof SYSTEM_METRICS | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reposRes, agentsRes, metricsRes] = await Promise.all([
          fetch('/api/repos'),
          fetch('/api/agents'),
          fetch('/api/metrics'),
        ])

        const [reposData, agentsData, metricsData] = await Promise.all([
          reposRes.json(),
          agentsRes.json(),
          metricsRes.json(),
        ])

        if (reposData.success) setRepos(reposData.data)
        if (agentsData.success) setAgents(agentsData.data)
        if (metricsData.success) setMetrics(metricsData.data)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-48 bg-secondary rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-secondary rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-secondary rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  const onlineRepos = repos.filter((r) => r.status === 'online').length
  const onlineAgents = agents.filter((a) => a.status === 'online').length
  const warningAgents = agents.filter((a) => a.status === 'warning').length

  return (
    <div className="space-y-8">
      <Header
        title="Dashboard"
        description="System overview and real-time monitoring"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="System Uptime"
          value={metrics?.uptime || '99.97%'}
          icon={<Activity className="h-5 w-5 text-success" />}
          color="bg-success/10"
          trend={{ value: 0.02, positive: true }}
        />
        <MetricCard
          title="CPU Usage"
          value={metrics?.cpu.current || 34}
          unit="%"
          icon={<Cpu className="h-5 w-5 text-primary" />}
          color="bg-primary/10"
          trend={{ value: 3, positive: false }}
        />
        <MetricCard
          title="Memory"
          value={metrics?.memory.used || 9.9}
          unit={`/${metrics?.memory.total}GB`}
          icon={<MemoryStick className="h-5 w-5 text-warning" />}
          color="bg-warning/10"
          trend={{ value: 2, positive: false }}
        />
        <MetricCard
          title="Response Time"
          value={metrics?.responseTime || '42'}
          unit="ms"
          icon={<Clock className="h-5 w-5 text-success" />}
          color="bg-success/10"
          trend={{ value: 5, positive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card glow-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">System Metrics</h2>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                CPU
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-warning" />
                Memory
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--warning))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--warning))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--foreground))',
                }}
              />
              <Area
                type="monotone"
                dataKey="cpu"
                stroke="hsl(var(--primary))"
                fillOpacity={1}
                fill="url(#cpuGradient)"
              />
              <Area
                type="monotone"
                dataKey="memory"
                stroke="hsl(var(--warning))"
                fillOpacity={1}
                fill="url(#memGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card glow-border rounded-xl p-5">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <GitBranch className="h-4 w-4 text-primary" />
                <span className="text-sm">Online Repos</span>
              </div>
              <span className="text-lg font-bold text-success">
                {onlineRepos}/{REPOS.length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <CpuIcon className="h-4 w-4 text-primary" />
                <span className="text-sm">Active Agents</span>
              </div>
              <span className="text-lg font-bold text-success">
                {onlineAgents}/{AGENTS.length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span className="text-sm">Warnings</span>
              </div>
              <span className="text-lg font-bold text-warning">
                {warningAgents}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Wifi className="h-4 w-4 text-primary" />
                <span className="text-sm">Connections</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {metrics?.activeConnections || 127}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Server className="h-4 w-4 text-primary" />
                <span className="text-sm">Disk Usage</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {metrics?.disk.current || 45}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Repository Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <RepoCard key={repo.id} {...repo} />
          ))}
        </div>
      </div>

      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border/50">
          <h2 className="text-lg font-semibold text-foreground">Agent Health</h2>
        </div>
        <div className="divide-y divide-border/30">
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
          {agents.map((agent) => (
            <AgentRow key={agent.id} {...agent} />
          ))}
        </div>
      </div>
    </div>
  )
}
