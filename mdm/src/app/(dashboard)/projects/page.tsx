'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  Rocket,
  Globe,
  Clock,
  Server,
  Activity,
  Hammer,
  Lightbulb,
  ExternalLink,
  Play,
  HeartPulse,
  ScrollText,
  FolderKanban,
  CircleDot,
  Hexagon,
  Terminal,
  FileCode2,
  Boxes,
  FlaskConical,
  LayoutDashboard,
  BriefcaseBusiness,
  Scale,
  Bird,
  Blocks,
  Paperclip,
  Bot,
} from 'lucide-react'

type ProjectStatus = 'Live' | 'Building' | 'Planned'

interface Project {
  id: string
  name: string
  description: string
  framework: string
  domain: string
  port: string
  status: ProjectStatus
  lastDeploy: string
  icon: React.ReactNode
}

const projects: Project[] = [
  {
    id: 'cryptogod',
    name: 'CryptoGod / AIRS',
    description: 'AI-powered crypto research and analytics system',
    framework: 'Next.js',
    domain: 'xmone.xyz',
    port: '3001',
    status: 'Live',
    lastDeploy: '2h ago',
    icon: <Activity className="h-5 w-5" />,
  },
  {
    id: 'crypd',
    name: 'CrypD / U-OS Token',
    description: 'DeFi token platform with smart contracts',
    framework: 'Next.js + Solidity',
    domain: 'xm1.space',
    port: '3001',
    status: 'Live',
    lastDeploy: '5h ago',
    icon: <Hexagon className="h-5 w-5" />,
  },
  {
    id: 'xclaw',
    name: 'XClaw / NavOS',
    description: 'Navigator OS backend API and orchestration',
    framework: 'Python FastAPI',
    domain: 'navos.space',
    port: '5000',
    status: 'Live',
    lastDeploy: '1h ago',
    icon: <Terminal className="h-5 w-5" />,
  },
  {
    id: 'xmbot',
    name: 'XMBot MVP',
    description: 'AI chatbot with multi-model orchestration',
    framework: 'Next.js + FastAPI',
    domain: 'xmbot.online',
    port: '8000',
    status: 'Live',
    lastDeploy: '30m ago',
    icon: <Bot className="h-5 w-5" />,
  },
  {
    id: 'hire4sure',
    name: 'hire4sure',
    description: 'Recruitment platform and talent acquisition',
    framework: 'Next.js',
    domain: 'xmone.online',
    port: '3000',
    status: 'Live',
    lastDeploy: '1d ago',
    icon: <BriefcaseBusiness className="h-5 w-5" />,
  },
  {
    id: 'mdm',
    name: 'MDM / Navigator OS',
    description: 'Master device manager and control panel',
    framework: 'Next.js + Prisma',
    domain: 'localhost:3003',
    port: '3003',
    status: 'Live',
    lastDeploy: 'Just now',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    id: 'legal-ai',
    name: 'Legal-AI',
    description: 'AI-powered legal document analysis and generation',
    framework: 'React + Vite',
    domain: '-',
    port: '-',
    status: 'Building',
    lastDeploy: '-',
    icon: <Scale className="h-5 w-5" />,
  },
  {
    id: 'xcrow-website',
    name: 'xcrow-website',
    description: 'Escrow service landing and web interface',
    framework: 'React + Vite',
    domain: '-',
    port: '-',
    status: 'Building',
    lastDeploy: '-',
    icon: <Bird className="h-5 w-5" />,
  },
  {
    id: 'w3-synthetic',
    name: 'w3-synthetic-assets',
    description: 'Web3 synthetic asset creation and management',
    framework: 'React + Hardhat',
    domain: '-',
    port: '-',
    status: 'Planned',
    lastDeploy: '-',
    icon: <Blocks className="h-5 w-5" />,
  },
  {
    id: 'paperclip',
    name: 'paperclip',
    description: 'Monorepo tooling and shared utilities',
    framework: 'TypeScript Monorepo',
    domain: '-',
    port: '-',
    status: 'Planned',
    lastDeploy: '-',
    icon: <Paperclip className="h-5 w-5" />,
  },
  {
    id: 'ivamini',
    name: 'IVAmini-V3',
    description: 'Intelligent virtual assistant micro-service',
    framework: 'Python Flask',
    domain: '-',
    port: '-',
    status: 'Planned',
    lastDeploy: '-',
    icon: <FlaskConical className="h-5 w-5" />,
  },
]

const statusConfig: Record<ProjectStatus, { color: string; bg: string; dot: string; border: string }> = {
  Live: {
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    dot: 'bg-emerald-400 shadow-[0_0_8px_hsl(142_76%_36%/0.6)]',
    border: 'border-emerald-500/20',
  },
  Building: {
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    dot: 'bg-amber-400 shadow-[0_0_8px_hsl(38_92%_50%/0.6)]',
    border: 'border-amber-500/20',
  },
  Planned: {
    color: 'text-zinc-400',
    bg: 'bg-zinc-500/10',
    dot: 'bg-zinc-500 animate-pulse',
    border: 'border-zinc-500/20',
  },
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All')

  const counts = {
    total: projects.length,
    live: projects.filter((p) => p.status === 'Live').length,
    building: projects.filter((p) => p.status === 'Building').length,
    planned: projects.filter((p) => p.status === 'Planned').length,
  }

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.status === filter)

  return (
    <div className="space-y-8">
      <Header
        title="Projects Command Center"
        description="Overview of all NEXUS-01 projects and deployments"
      />

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Projects</p>
              <p className="text-3xl font-bold text-foreground mt-1">{counts.total}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-primary/10">
              <FolderKanban className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-emerald-500/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Live</p>
              <p className="text-3xl font-bold text-emerald-400 mt-1">{counts.live}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <Rocket className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-amber-500/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Building</p>
              <p className="text-3xl font-bold text-amber-400 mt-1">{counts.building}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10">
              <Hammer className="h-5 w-5 text-amber-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-zinc-500/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Planned</p>
              <p className="text-3xl font-bold text-zinc-400 mt-1">{counts.planned}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-zinc-500/10">
              <Lightbulb className="h-5 w-5 text-zinc-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions + Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          {(['All', 'Live', 'Building', 'Planned'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === status
                  ? 'bg-primary text-primary-foreground shadow-[0_0_12px_hsl(var(--primary)/0.3)]'
                  : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {status}
              <span className="ml-1.5 text-xs opacity-70">
                {status === 'All' ? counts.total : counts[status.toLowerCase() as keyof typeof counts]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all duration-200">
            <Play className="h-3.5 w-3.5" />
            Deploy All
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-200">
            <HeartPulse className="h-3.5 w-3.5" />
            Health Check
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-secondary/50 text-muted-foreground border border-border/50 hover:bg-secondary hover:text-foreground transition-all duration-200">
            <ScrollText className="h-3.5 w-3.5" />
            View Logs
          </button>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((project) => {
          const config = statusConfig[project.status]
          return (
            <div
              key={project.id}
              className={`glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)] group border ${config.border}`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${config.bg} ${config.color}`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{project.description}</p>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                  {project.status}
                </span>
                <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">
                  <FileCode2 className="h-3 w-3 inline mr-1 -mt-0.5" />
                  {project.framework}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between py-1.5 border-t border-border/30">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5" />
                    Domain
                  </span>
                  {project.domain !== '-' ? (
                    <a
                      href={`https://${project.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
                    >
                      {project.domain}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-zinc-600">Not assigned</span>
                  )}
                </div>
                <div className="flex items-center justify-between py-1.5 border-t border-border/30">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5" />
                    Port
                  </span>
                  <span className="text-foreground font-mono text-xs">
                    {project.port !== '-' ? `:${project.port}` : '-'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-t border-border/30">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Last Deploy
                  </span>
                  <span className={`text-xs font-medium ${project.lastDeploy === 'Just now' ? 'text-emerald-400' : 'text-foreground'}`}>
                    {project.lastDeploy}
                  </span>
                </div>
              </div>

              {/* Hover Action */}
              {project.status === 'Live' && (
                <div className="mt-4 pt-3 border-t border-border/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2">
                    <button className="flex-1 py-1.5 text-xs font-medium text-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      Redeploy
                    </button>
                    <button className="flex-1 py-1.5 text-xs font-medium text-center rounded-lg bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      Logs
                    </button>
                    <button className="flex-1 py-1.5 text-xs font-medium text-center rounded-lg bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                      Settings
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <FolderKanban className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">No projects match the selected filter.</p>
        </div>
      )}
    </div>
  )
}
