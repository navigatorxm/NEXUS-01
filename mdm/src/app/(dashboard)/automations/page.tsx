'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  Zap,
  Play,
  Pause,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  GitBranch,
  MessageSquare,
  Mail,
  CreditCard,
  Globe,
  Database,
  Cloud,
  Send,
  Share2,
  Workflow,
  Plus,
  Import,
  FileText,
  Link2,
  ChevronRight,
  Timer,
  TriangleAlert,
  Sparkles,
  Settings2,
  Hash,
  Activity,
  Boxes,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// ── Stats Data ──────────────────────────────────────────────────────────────
const stats = [
  { label: 'Total Flows', value: 24, icon: Workflow, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Active', value: 18, icon: Play, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Paused', value: 4, icon: Pause, color: 'text-warning', bg: 'bg-warning/10' },
  { label: 'Failed', value: 2, icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
]

// ── Automation Flows ────────────────────────────────────────────────────────
type FlowStatus = 'active' | 'paused' | 'error'

interface Flow {
  id: string
  name: string
  trigger: string
  actions: number
  lastRun: string
  status: FlowStatus
  steps: string[]
}

const flows: Flow[] = [
  {
    id: 'flow-1',
    name: 'New Lead → Slack Notify → CRM Update',
    trigger: 'Webhook',
    actions: 3,
    lastRun: '2 min ago',
    status: 'active',
    steps: ['New Lead', 'Slack Notify', 'CRM Update'],
  },
  {
    id: 'flow-2',
    name: 'GitHub Push → Build → Deploy → Notify',
    trigger: 'GitHub Event',
    actions: 4,
    lastRun: '15 min ago',
    status: 'active',
    steps: ['GitHub Push', 'Build', 'Deploy', 'Notify'],
  },
  {
    id: 'flow-3',
    name: 'Daily Revenue Report → Email + Slack',
    trigger: 'Schedule (Daily)',
    actions: 3,
    lastRun: '6h ago',
    status: 'active',
    steps: ['Revenue Report', 'Email', 'Slack'],
  },
  {
    id: 'flow-4',
    name: 'New Client Signup → Welcome Email → Onboarding',
    trigger: 'Database Trigger',
    actions: 3,
    lastRun: '1h ago',
    status: 'active',
    steps: ['Client Signup', 'Welcome Email', 'Onboarding'],
  },
  {
    id: 'flow-5',
    name: 'Server Alert → PagerDuty → Auto-Scale',
    trigger: 'Monitoring Alert',
    actions: 3,
    lastRun: '—',
    status: 'paused',
    steps: ['Server Alert', 'PagerDuty', 'Auto-Scale'],
  },
  {
    id: 'flow-6',
    name: 'Social Post → Cross-Platform Publish',
    trigger: 'Manual / API',
    actions: 2,
    lastRun: 'Failed 3h ago',
    status: 'error',
    steps: ['Social Post', 'Cross-Platform Publish'],
  },
]

// ── Connected Services ──────────────────────────────────────────────────────
type ServiceStatus = 'connected' | 'pending' | 'disconnected'

interface Service {
  name: string
  status: ServiceStatus
  icon: typeof GitBranch
  color: string
}

const services: Service[] = [
  { name: 'GitHub', status: 'connected', icon: GitBranch, color: 'text-white' },
  { name: 'Slack', status: 'connected', icon: MessageSquare, color: 'text-purple-400' },
  { name: 'Vercel', status: 'connected', icon: Cloud, color: 'text-white' },
  { name: 'Supabase', status: 'connected', icon: Database, color: 'text-emerald-400' },
  { name: 'Gmail', status: 'connected', icon: Mail, color: 'text-red-400' },
  { name: 'Stripe', status: 'pending', icon: CreditCard, color: 'text-violet-400' },
  { name: 'Discord', status: 'disconnected', icon: Hash, color: 'text-indigo-400' },
  { name: 'Notion', status: 'disconnected', icon: FileText, color: 'text-white' },
  { name: 'Make.com', status: 'connected', icon: Boxes, color: 'text-fuchsia-400' },
  { name: 'Zapier', status: 'disconnected', icon: Zap, color: 'text-orange-400' },
  { name: 'n8n', status: 'connected', icon: Activity, color: 'text-rose-400' },
]

// ── Execution Logs ──────────────────────────────────────────────────────────
interface ExecutionLog {
  id: string
  timestamp: string
  flow: string
  duration: string
  status: 'success' | 'failed' | 'running'
  triggerType: string
}

const executionLogs: ExecutionLog[] = [
  { id: 'log-1', timestamp: '2026-04-05 14:32:18', flow: 'New Lead → Slack Notify → CRM Update', duration: '1.2s', status: 'success', triggerType: 'Webhook' },
  { id: 'log-2', timestamp: '2026-04-05 14:17:45', flow: 'GitHub Push → Build → Deploy → Notify', duration: '3m 42s', status: 'success', triggerType: 'GitHub Event' },
  { id: 'log-3', timestamp: '2026-04-05 13:45:02', flow: 'New Client Signup → Welcome Email → Onboarding', duration: '2.8s', status: 'success', triggerType: 'DB Trigger' },
  { id: 'log-4', timestamp: '2026-04-05 11:30:00', flow: 'Social Post → Cross-Platform Publish', duration: '12.4s', status: 'failed', triggerType: 'Manual' },
  { id: 'log-5', timestamp: '2026-04-05 08:00:03', flow: 'Daily Revenue Report → Email + Slack', duration: '8.1s', status: 'success', triggerType: 'Schedule' },
  { id: 'log-6', timestamp: '2026-04-05 07:58:11', flow: 'GitHub Push → Build → Deploy → Notify', duration: '4m 05s', status: 'success', triggerType: 'GitHub Event' },
]

// ── Quick Actions ───────────────────────────────────────────────────────────
const quickActions = [
  { label: 'Create Flow', icon: Plus, color: 'text-primary', bg: 'bg-primary/10 hover:bg-primary/20' },
  { label: 'Import Template', icon: Import, color: 'text-success', bg: 'bg-success/10 hover:bg-success/20' },
  { label: 'View Logs', icon: FileText, color: 'text-warning', bg: 'bg-warning/10 hover:bg-warning/20' },
  { label: 'Connect Service', icon: Link2, color: 'text-violet-400', bg: 'bg-violet-500/10 hover:bg-violet-500/20' },
]

// ── Helper Components ───────────────────────────────────────────────────────

function StatusBadge({ status }: { status: FlowStatus | ServiceStatus | 'success' | 'failed' | 'running' }) {
  const config: Record<string, { label: string; classes: string }> = {
    active: { label: 'Active', classes: 'bg-success/15 text-success border-success/30' },
    connected: { label: 'Connected', classes: 'bg-success/15 text-success border-success/30' },
    success: { label: 'Success', classes: 'bg-success/15 text-success border-success/30' },
    paused: { label: 'Paused', classes: 'bg-warning/15 text-warning border-warning/30' },
    pending: { label: 'Pending', classes: 'bg-warning/15 text-warning border-warning/30' },
    running: { label: 'Running', classes: 'bg-primary/15 text-primary border-primary/30' },
    error: { label: 'Error', classes: 'bg-destructive/15 text-destructive border-destructive/30' },
    failed: { label: 'Failed', classes: 'bg-destructive/15 text-destructive border-destructive/30' },
    disconnected: { label: 'Not Connected', classes: 'bg-muted text-muted-foreground border-border' },
  }

  const cfg = config[status] || config.disconnected

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium', cfg.classes)}>
      <span className={cn(
        'h-1.5 w-1.5 rounded-full',
        status === 'active' || status === 'connected' || status === 'success' ? 'bg-success' :
        status === 'paused' || status === 'pending' ? 'bg-warning' :
        status === 'running' ? 'bg-primary animate-pulse' :
        status === 'error' || status === 'failed' ? 'bg-destructive' :
        'bg-muted-foreground'
      )} />
      {cfg.label}
    </span>
  )
}

// ── Main Page ───────────────────────────────────────────────────────────────

export default function AutomationsPage() {
  const [selectedFlow, setSelectedFlow] = useState<string | null>(null)

  return (
    <div className="space-y-8">
      <Header
        title="Automations & Connectors"
        description="Manage automation flows, connected services, and execution pipelines"
      />

      {/* ── Quick Actions ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickActions.map((action) => (
          <button
            key={action.label}
            className={cn(
              'glass-card glow-border rounded-xl p-4 flex items-center gap-3 transition-all duration-300 hover:border-primary/30 group cursor-pointer',
            )}
          >
            <div className={cn('p-2.5 rounded-lg transition-colors', action.bg)}>
              <action.icon className={cn('h-5 w-5', action.color)} />
            </div>
            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {/* ── Stats Row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{s.label}</p>
                <span className="text-2xl font-bold text-foreground">{s.value}</span>
              </div>
              <div className={cn('p-2.5 rounded-lg', s.bg)}>
                <s.icon className={cn('h-5 w-5', s.color)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Automation Flows ─────────────────────────────────────────────── */}
      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Automation Flows</h2>
          </div>
          <span className="text-xs text-muted-foreground">{flows.length} flows configured</span>
        </div>

        <div className="divide-y divide-border/30">
          {flows.map((flow) => (
            <div
              key={flow.id}
              onClick={() => setSelectedFlow(selectedFlow === flow.id ? null : flow.id)}
              className={cn(
                'px-5 py-4 transition-all duration-200 cursor-pointer hover:bg-secondary/30',
                selectedFlow === flow.id && 'bg-secondary/40',
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={cn(
                      'p-1.5 rounded-md',
                      flow.status === 'active' ? 'bg-success/10' :
                      flow.status === 'paused' ? 'bg-warning/10' : 'bg-destructive/10'
                    )}>
                      {flow.status === 'active' ? <Play className="h-3.5 w-3.5 text-success" /> :
                       flow.status === 'paused' ? <Pause className="h-3.5 w-3.5 text-warning" /> :
                       <AlertCircle className="h-3.5 w-3.5 text-destructive" />}
                    </div>
                    <span className="text-sm font-medium text-foreground truncate">{flow.name}</span>
                  </div>

                  {/* Step visualizer */}
                  <div className="flex items-center gap-1.5 ml-9 mb-2">
                    {flow.steps.map((step, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="text-[11px] px-2 py-0.5 rounded bg-secondary/80 text-muted-foreground whitespace-nowrap">
                          {step}
                        </span>
                        {i < flow.steps.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-muted-foreground/50 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 ml-9 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Send className="h-3 w-3" />
                      {flow.trigger}
                    </span>
                    <span className="flex items-center gap-1">
                      <Boxes className="h-3 w-3" />
                      {flow.actions} actions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {flow.lastRun}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={flow.status} />
                  <ChevronRight className={cn(
                    'h-4 w-4 text-muted-foreground transition-transform duration-200',
                    selectedFlow === flow.id && 'rotate-90'
                  )} />
                </div>
              </div>

              {/* Expanded Detail */}
              {selectedFlow === flow.id && (
                <div className="mt-4 ml-9 p-4 rounded-lg bg-secondary/30 border border-border/30">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Trigger Type</span>
                      <p className="text-foreground font-medium mt-0.5">{flow.trigger}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Actions</span>
                      <p className="text-foreground font-medium mt-0.5">{flow.actions} steps</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Executed</span>
                      <p className="text-foreground font-medium mt-0.5">{flow.lastRun}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status</span>
                      <p className="mt-0.5"><StatusBadge status={flow.status} /></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      Edit Flow
                    </button>
                    <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                      View Logs
                    </button>
                    {flow.status === 'active' ? (
                      <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-warning/10 text-warning hover:bg-warning/20 transition-colors">
                        Pause
                      </button>
                    ) : flow.status === 'paused' ? (
                      <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-success/10 text-success hover:bg-success/20 transition-colors">
                        Resume
                      </button>
                    ) : (
                      <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Connected Services Grid ──────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Link2 className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Connected Services</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((svc) => (
            <div
              key={svc.name}
              className={cn(
                'glass-card glow-border rounded-xl p-4 transition-all duration-300 hover:border-primary/30 group',
                svc.status === 'disconnected' && 'opacity-70 hover:opacity-100'
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'p-2.5 rounded-lg',
                    svc.status === 'connected' ? 'bg-success/10' :
                    svc.status === 'pending' ? 'bg-warning/10' : 'bg-secondary'
                  )}>
                    <svc.icon className={cn('h-5 w-5', svc.color)} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{svc.name}</p>
                    <StatusBadge status={svc.status} />
                  </div>
                </div>
              </div>

              <button
                className={cn(
                  'w-full mt-2 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-200',
                  svc.status === 'connected'
                    ? 'bg-secondary/80 text-muted-foreground hover:text-foreground hover:bg-secondary'
                    : svc.status === 'pending'
                    ? 'bg-warning/10 text-warning hover:bg-warning/20'
                    : 'bg-primary/10 text-primary hover:bg-primary/20'
                )}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <Settings2 className="h-3.5 w-3.5" />
                  {svc.status === 'connected' ? 'Configure' : svc.status === 'pending' ? 'Complete Setup' : 'Connect'}
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Workflow Builder Teaser ───────────────────────────────────────── */}
      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="relative p-8 flex flex-col items-center justify-center text-center">
          {/* Stylized background grid */}
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />

          {/* Decorative flow preview */}
          <div className="relative mb-6 flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 border border-primary/20">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Trigger</span>
            </div>
            <div className="w-8 h-px bg-gradient-to-r from-primary/60 to-success/60 relative">
              <ArrowRight className="h-3 w-3 text-primary/60 absolute -right-1 -top-1.5" />
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-success/10 border border-success/20">
              <Settings2 className="h-4 w-4 text-success" />
              <span className="text-sm font-medium text-success">Process</span>
            </div>
            <div className="w-8 h-px bg-gradient-to-r from-success/60 to-warning/60 relative">
              <ArrowRight className="h-3 w-3 text-success/60 absolute -right-1 -top-1.5" />
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-warning/10 border border-warning/20">
              <Send className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium text-warning">Action</span>
            </div>
          </div>

          <div className="relative flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-bold text-foreground">Visual Flow Builder</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4 max-w-md">
            Drag-and-drop automation builder with conditional logic, branching, and real-time testing. Design complex workflows visually.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Timer className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Coming Soon</span>
          </div>
        </div>
      </div>

      {/* ── Recent Execution Logs ────────────────────────────────────────── */}
      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Recent Execution Logs</h2>
          </div>
          <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
            View All
          </button>
        </div>

        {/* Table header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50">
          <span className="col-span-2">Timestamp</span>
          <span className="col-span-4">Flow</span>
          <span className="col-span-2">Duration</span>
          <span className="col-span-2">Trigger</span>
          <span className="col-span-2 text-right">Status</span>
        </div>

        <div className="divide-y divide-border/30">
          {executionLogs.map((log) => (
            <div
              key={log.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-3.5 text-sm hover:bg-secondary/20 transition-colors"
            >
              <span className="col-span-2 text-xs text-muted-foreground font-mono">
                {log.timestamp}
              </span>
              <span className="col-span-4 text-foreground truncate text-xs">
                {log.flow}
              </span>
              <span className="col-span-2 text-xs text-muted-foreground flex items-center gap-1">
                <Timer className="h-3 w-3" />
                {log.duration}
              </span>
              <span className="col-span-2 text-xs text-muted-foreground">
                {log.triggerType}
              </span>
              <span className="col-span-2 flex justify-start md:justify-end">
                <StatusBadge status={log.status} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
