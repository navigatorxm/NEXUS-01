'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  Bot,
  Zap,
  CheckCircle2,
  TrendingUp,
  Timer,
  Pause,
  Play,
  RotateCcw,
  XCircle,
  Plus,
  Hammer,
  Search,
  Palette,
  BarChart3,
  Headphones,
  Activity,
  Shield,
  Cpu,
  MemoryStick,
  Wifi,
  AlertTriangle,
  Clock,
  ArrowRight,
  Sparkles,
  CircleDot,
  Server,
} from 'lucide-react'

type AgentStatus = 'Active' | 'Idle' | 'Offline'
type AgentType = 'Builder' | 'Researcher' | 'Designer' | 'Analyst' | 'Support'

interface Agent {
  id: string
  name: string
  status: AgentStatus
  type: AgentType
  currentTask: string
  progress: number
  tasksCompleted: number
  avgResponseTime: string
  uptime: string
}

interface ActivityItem {
  id: string
  agent: string
  action: string
  timestamp: string
  type: 'success' | 'info' | 'warning' | 'error'
}

const agentTypeConfig: Record<AgentType, { icon: React.ReactNode; color: string; bg: string }> = {
  Builder: {
    icon: <Hammer className="h-3.5 w-3.5" />,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  Researcher: {
    icon: <Search className="h-3.5 w-3.5" />,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  Designer: {
    icon: <Palette className="h-3.5 w-3.5" />,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  Analyst: {
    icon: <BarChart3 className="h-3.5 w-3.5" />,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  Support: {
    icon: <Headphones className="h-3.5 w-3.5" />,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
}

const statusConfig: Record<AgentStatus, { color: string; bg: string; dot: string }> = {
  Active: {
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    dot: 'bg-emerald-400 shadow-[0_0_8px_hsl(142_76%_36%/0.6)]',
  },
  Idle: {
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    dot: 'bg-amber-400 shadow-[0_0_8px_hsl(38_92%_50%/0.6)] animate-pulse',
  },
  Offline: {
    color: 'text-zinc-500',
    bg: 'bg-zinc-500/10',
    dot: 'bg-zinc-600',
  },
}

const mockAgents: Agent[] = [
  {
    id: 'agent-001',
    name: 'Nexus Builder Alpha',
    status: 'Active',
    type: 'Builder',
    currentTask: 'Scaffolding new microservice for payment gateway integration',
    progress: 72,
    tasksCompleted: 847,
    avgResponseTime: '1.2s',
    uptime: '14d 6h',
  },
  {
    id: 'agent-002',
    name: 'DeepSearch Omega',
    status: 'Active',
    type: 'Researcher',
    currentTask: 'Analyzing competitor DeFi protocols for synthetic asset design',
    progress: 45,
    tasksCompleted: 1203,
    avgResponseTime: '3.4s',
    uptime: '7d 12h',
  },
  {
    id: 'agent-003',
    name: 'PixelForge V2',
    status: 'Active',
    type: 'Designer',
    currentTask: 'Generating UI component variants for xcrow-website',
    progress: 88,
    tasksCompleted: 562,
    avgResponseTime: '2.1s',
    uptime: '3d 8h',
  },
  {
    id: 'agent-004',
    name: 'DataMind Pro',
    status: 'Active',
    type: 'Analyst',
    currentTask: 'Processing on-chain transaction patterns and anomaly detection',
    progress: 33,
    tasksCompleted: 2104,
    avgResponseTime: '0.8s',
    uptime: '21d 3h',
  },
  {
    id: 'agent-005',
    name: 'HelpDesk AI',
    status: 'Idle',
    type: 'Support',
    currentTask: 'Waiting for incoming support tickets...',
    progress: 0,
    tasksCompleted: 3891,
    avgResponseTime: '0.5s',
    uptime: '30d 0h',
  },
  {
    id: 'agent-006',
    name: 'CodeWeaver Beta',
    status: 'Active',
    type: 'Builder',
    currentTask: 'Refactoring authentication middleware across all services',
    progress: 61,
    tasksCompleted: 421,
    avgResponseTime: '1.8s',
    uptime: '5d 14h',
  },
  {
    id: 'agent-007',
    name: 'InsightEngine',
    status: 'Idle',
    type: 'Researcher',
    currentTask: 'Idle - last task: market sentiment analysis completed',
    progress: 0,
    tasksCompleted: 956,
    avgResponseTime: '4.2s',
    uptime: '10d 2h',
  },
  {
    id: 'agent-008',
    name: 'SentinelWatch',
    status: 'Offline',
    type: 'Analyst',
    currentTask: 'Offline - scheduled maintenance',
    progress: 0,
    tasksCompleted: 1567,
    avgResponseTime: '1.1s',
    uptime: '0d 0h',
  },
]

const recentActivity: ActivityItem[] = [
  {
    id: 'act-1',
    agent: 'Nexus Builder Alpha',
    action: 'Completed API endpoint generation for payment module',
    timestamp: '2m ago',
    type: 'success',
  },
  {
    id: 'act-2',
    agent: 'DeepSearch Omega',
    action: 'Found 14 relevant research papers on zero-knowledge proofs',
    timestamp: '5m ago',
    type: 'info',
  },
  {
    id: 'act-3',
    agent: 'DataMind Pro',
    action: 'Flagged unusual transaction volume on monitored wallet',
    timestamp: '8m ago',
    type: 'warning',
  },
  {
    id: 'act-4',
    agent: 'PixelForge V2',
    action: 'Generated 12 button variants and 4 card layouts',
    timestamp: '12m ago',
    type: 'success',
  },
  {
    id: 'act-5',
    agent: 'HelpDesk AI',
    action: 'Resolved ticket #4821 - user authentication issue',
    timestamp: '18m ago',
    type: 'success',
  },
  {
    id: 'act-6',
    agent: 'SentinelWatch',
    action: 'Agent went offline for scheduled maintenance',
    timestamp: '25m ago',
    type: 'error',
  },
  {
    id: 'act-7',
    agent: 'CodeWeaver Beta',
    action: 'Started refactoring task: auth middleware migration',
    timestamp: '32m ago',
    type: 'info',
  },
  {
    id: 'act-8',
    agent: 'InsightEngine',
    action: 'Completed market sentiment analysis - bearish signal detected',
    timestamp: '45m ago',
    type: 'warning',
  },
]

const activityTypeStyles: Record<string, string> = {
  success: 'text-emerald-400 bg-emerald-500/10',
  info: 'text-blue-400 bg-blue-500/10',
  warning: 'text-amber-400 bg-amber-500/10',
  error: 'text-red-400 bg-red-500/10',
}

export default function AgentClawPage() {
  const [showDeployMenu, setShowDeployMenu] = useState(false)

  const activeAgents = mockAgents.filter((a) => a.status === 'Active').length
  const totalCompleted = mockAgents.reduce((sum, a) => sum + a.tasksCompleted, 0)
  const activeAgentsList = mockAgents.filter((a) => a.status === 'Active')
  const successRate = 97.3
  const avgResponseTime =
    activeAgentsList.length > 0
      ? (
          activeAgentsList.reduce((sum, a) => sum + parseFloat(a.avgResponseTime), 0) /
          activeAgentsList.length
        ).toFixed(1)
      : '0'

  return (
    <div className="space-y-8">
      <Header
        title="AgentClaw - AI Agent Army"
        description="Deploy, monitor, and orchestrate your AI agent fleet"
      />

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Active Agents</p>
              <p className="text-3xl font-bold text-foreground mt-1">{activeAgents}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{mockAgents.length} total</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <Bot className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Tasks Completed</p>
              <p className="text-3xl font-bold text-foreground mt-1">{totalCompleted.toLocaleString('en-US')}</p>
              <p className="text-xs text-emerald-400 mt-0.5">+127 today</p>
            </div>
            <div className="p-2.5 rounded-lg bg-primary/10">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Success Rate</p>
              <p className="text-3xl font-bold text-foreground mt-1">{successRate}%</p>
              <p className="text-xs text-emerald-400 mt-0.5">+0.2% this week</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Avg Response Time</p>
              <p className="text-3xl font-bold text-foreground mt-1">{avgResponseTime}s</p>
              <p className="text-xs text-emerald-400 mt-0.5">-0.3s from avg</p>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10">
              <Timer className="h-5 w-5 text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* System Health Indicators */}
      <div className="glass-card glow-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            System Health
          </h3>
          <span className="text-xs text-emerald-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_hsl(142_76%_36%/0.6)]" />
            All Systems Operational
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/30">
            <Cpu className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">CPU Load</p>
              <p className="text-sm font-semibold text-foreground">28%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/30">
            <MemoryStick className="h-4 w-4 text-purple-400" />
            <div>
              <p className="text-xs text-muted-foreground">Memory</p>
              <p className="text-sm font-semibold text-foreground">6.2 GB</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/30">
            <Wifi className="h-4 w-4 text-emerald-400" />
            <div>
              <p className="text-xs text-muted-foreground">Network</p>
              <p className="text-sm font-semibold text-foreground">124 Mbps</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/30">
            <Server className="h-4 w-4 text-cyan-400" />
            <div>
              <p className="text-xs text-muted-foreground">GPU Util</p>
              <p className="text-sm font-semibold text-foreground">54%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/30">
            <Activity className="h-4 w-4 text-amber-400" />
            <div>
              <p className="text-xs text-muted-foreground">Queue</p>
              <p className="text-sm font-semibold text-foreground">3 tasks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Agent Grid + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Agent Fleet</h2>
            <div className="relative">
              <button
                onClick={() => setShowDeployMenu(!showDeployMenu)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(var(--primary)/0.3)] transition-all duration-200"
              >
                <Plus className="h-4 w-4" />
                Deploy New Agent
              </button>

              {showDeployMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-border/50 bg-card shadow-xl z-50 p-2">
                  {(Object.keys(agentTypeConfig) as AgentType[]).map((type) => {
                    const config = agentTypeConfig[type]
                    return (
                      <button
                        key={type}
                        onClick={() => setShowDeployMenu(false)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-secondary/50 transition-colors"
                      >
                        <span className={`p-1.5 rounded-md ${config.bg} ${config.color}`}>
                          {config.icon}
                        </span>
                        <span>Deploy {type}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockAgents.map((agent) => {
              const typeConfig = agentTypeConfig[agent.type]
              const statConfig = statusConfig[agent.status]

              return (
                <div
                  key={agent.id}
                  className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] group border border-border/50"
                >
                  {/* Agent Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${typeConfig.bg} ${typeConfig.color}`}>
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">{agent.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${statConfig.bg} ${statConfig.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${statConfig.dot}`} />
                            {agent.status}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${typeConfig.bg} ${typeConfig.color}`}>
                            {typeConfig.icon}
                            {agent.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Current Task */}
                  <div className="mb-3">
                    <p className="text-xs text-muted-foreground mb-1.5">Current Task</p>
                    <p className="text-xs text-foreground/80 line-clamp-2 leading-relaxed">
                      {agent.currentTask}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  {agent.status === 'Active' && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-muted-foreground">Progress</span>
                        <span className="text-[10px] font-medium text-foreground">{agent.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-1000"
                          style={{ width: `${agent.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Agent Stats */}
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground mb-3 pt-2 border-t border-border/30">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      {agent.tasksCompleted} tasks
                    </span>
                    <span className="flex items-center gap-1">
                      <Timer className="h-3 w-3" />
                      {agent.avgResponseTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {agent.uptime}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 pt-2 border-t border-border/30">
                    {agent.status === 'Active' && (
                      <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-colors">
                        <Pause className="h-3 w-3" />
                        Pause
                      </button>
                    )}
                    {(agent.status === 'Idle' || agent.status === 'Offline') && (
                      <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors">
                        <Play className="h-3 w-3" />
                        Resume
                      </button>
                    )}
                    <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      <RotateCcw className="h-3 w-3" />
                      Reassign
                    </button>
                    <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[10px] font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                      <XCircle className="h-3 w-3" />
                      Terminate
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <div className="glass-card glow-border rounded-xl overflow-hidden">
            <div className="divide-y divide-border/30">
              {recentActivity.map((item) => (
                <div
                  key={item.id}
                  className="p-4 hover:bg-secondary/20 transition-colors group/item"
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-1.5 rounded-md shrink-0 ${activityTypeStyles[item.type]}`}>
                      {item.type === 'success' && <CheckCircle2 className="h-3 w-3" />}
                      {item.type === 'info' && <Sparkles className="h-3 w-3" />}
                      {item.type === 'warning' && <AlertTriangle className="h-3 w-3" />}
                      {item.type === 'error' && <XCircle className="h-3 w-3" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-foreground">{item.agent}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {item.action}
                      </p>
                      <p className="text-[10px] text-muted-foreground/60 mt-1 flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" />
                        {item.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-border/30">
              <button className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-colors">
                View All Activity
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
