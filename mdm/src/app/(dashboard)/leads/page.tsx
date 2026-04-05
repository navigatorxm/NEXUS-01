'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  Users,
  DollarSign,
  TrendingUp,
  Target,
  Trophy,
  Plus,
  Upload,
  Send,
  Download,
  Building2,
  Clock,
  Star,
  ArrowRight,
  Phone,
  Mail,
  Globe,
  Linkedin,
  MessageSquare,
  ChevronRight,
  Filter,
} from 'lucide-react'

// --- Mock Data ---

const pipelineStages = [
  {
    name: 'New Leads',
    count: 5,
    color: 'border-blue-500',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-400',
    leads: [
      { name: 'Sarah Chen', company: 'TechFlow Inc', value: '$18,000', source: 'Website', days: 2 },
      { name: 'Marcus Rivera', company: 'DataSync Corp', value: '$24,500', source: 'LinkedIn', days: 1 },
      { name: 'Emily Watson', company: 'CloudNine AI', value: '$31,000', source: 'Referral', days: 3 },
      { name: 'James Park', company: 'NovaByte', value: '$12,000', source: 'Cold Outreach', days: 1 },
      { name: 'Aisha Patel', company: 'QuantumLeap', value: '$8,500', source: 'Website', days: 4 },
    ],
  },
  {
    name: 'Contacted',
    count: 3,
    color: 'border-yellow-500',
    bgColor: 'bg-yellow-500/10',
    textColor: 'text-yellow-400',
    leads: [
      { name: 'David Kim', company: 'Nexus Labs', value: '$22,000', source: 'Referral', days: 5 },
      { name: 'Rachel Moore', company: 'Pinnacle SaaS', value: '$15,500', source: 'LinkedIn', days: 3 },
      { name: 'Tom Bradley', company: 'Vertex Digital', value: '$19,000', source: 'Website', days: 7 },
    ],
  },
  {
    name: 'Qualified',
    count: 4,
    color: 'border-purple-500',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-400',
    leads: [
      { name: 'Lisa Zhang', company: 'Orbit Systems', value: '$28,000', source: 'Referral', days: 10 },
      { name: 'Nathan Cole', company: 'Streamline.io', value: '$16,200', source: 'LinkedIn', days: 8 },
      { name: 'Priya Sharma', company: 'AlphaMetrics', value: '$21,000', source: 'Website', days: 6 },
      { name: 'Kevin O\'Brien', company: 'FusionStack', value: '$34,500', source: 'Referral', days: 12 },
    ],
  },
  {
    name: 'Proposal',
    count: 2,
    color: 'border-orange-500',
    bgColor: 'bg-orange-500/10',
    textColor: 'text-orange-400',
    leads: [
      { name: 'Monica Lee', company: 'ZenithTech', value: '$42,000', source: 'Referral', days: 15 },
      { name: 'Carlos Mendez', company: 'Apex Cloud', value: '$38,000', source: 'LinkedIn', days: 11 },
    ],
  },
  {
    name: 'Closed Won',
    count: 8,
    color: 'border-emerald-500',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    leads: [
      { name: 'Anna Williams', company: 'BrightPath', value: '$27,000', source: 'Referral', days: 0 },
      { name: 'Robert Chang', company: 'CoreLogic AI', value: '$19,500', source: 'Website', days: 0 },
      { name: 'Jessica Hall', company: 'Vantage Point', value: '$33,000', source: 'LinkedIn', days: 0 },
      { name: 'Michael Torres', company: 'SwiftDeploy', value: '$14,800', source: 'Referral', days: 0 },
      { name: 'Sophie Laurent', company: 'NeuralNet Co', value: '$45,000', source: 'Referral', days: 0 },
      { name: 'Derek Johnson', company: 'PulseMetrics', value: '$11,200', source: 'Cold Outreach', days: 0 },
      { name: 'Yuki Tanaka', company: 'DataForge', value: '$22,500', source: 'Website', days: 0 },
      { name: 'Brendan Murphy', company: 'ScaleOps', value: '$18,000', source: 'LinkedIn', days: 0 },
    ],
  },
  {
    name: 'Closed Lost',
    count: 1,
    color: 'border-red-500',
    bgColor: 'bg-red-500/10',
    textColor: 'text-red-400',
    leads: [
      { name: 'Greg Foster', company: 'Legacy Corp', value: '$9,000', source: 'Cold Outreach', days: 0 },
    ],
  },
]

const topLeads = [
  { name: 'Sophie Laurent', company: 'NeuralNet Co', value: '$45,000', stage: 'Closed Won', lastContact: 'Today', priority: 'High' },
  { name: 'Monica Lee', company: 'ZenithTech', value: '$42,000', stage: 'Proposal', lastContact: 'Yesterday', priority: 'High' },
  { name: 'Carlos Mendez', company: 'Apex Cloud', value: '$38,000', stage: 'Proposal', lastContact: '2 days ago', priority: 'High' },
  { name: 'Kevin O\'Brien', company: 'FusionStack', value: '$34,500', stage: 'Qualified', lastContact: '3 days ago', priority: 'Medium' },
  { name: 'Jessica Hall', company: 'Vantage Point', value: '$33,000', stage: 'Closed Won', lastContact: 'Today', priority: 'Low' },
  { name: 'Emily Watson', company: 'CloudNine AI', value: '$31,000', stage: 'New Lead', lastContact: '1 day ago', priority: 'High' },
  { name: 'Lisa Zhang', company: 'Orbit Systems', value: '$28,000', stage: 'Qualified', lastContact: '4 days ago', priority: 'Medium' },
  { name: 'Anna Williams', company: 'BrightPath', value: '$27,000', stage: 'Closed Won', lastContact: 'Today', priority: 'Low' },
]

const leadSources = [
  { name: 'Referral', percentage: 40, color: 'bg-emerald-500' },
  { name: 'Website', percentage: 25, color: 'bg-blue-500' },
  { name: 'LinkedIn', percentage: 20, color: 'bg-sky-500' },
  { name: 'Cold Outreach', percentage: 15, color: 'bg-orange-500' },
]

const priorityColors: Record<string, string> = {
  High: 'bg-red-500/20 text-red-400 border-red-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
}

const stageColors: Record<string, string> = {
  'New Lead': 'bg-blue-500/20 text-blue-400',
  'Contacted': 'bg-yellow-500/20 text-yellow-400',
  'Qualified': 'bg-purple-500/20 text-purple-400',
  'Proposal': 'bg-orange-500/20 text-orange-400',
  'Closed Won': 'bg-emerald-500/20 text-emerald-400',
  'Closed Lost': 'bg-red-500/20 text-red-400',
}

export default function LeadsPage() {
  const [activeView, setActiveView] = useState<'pipeline' | 'table'>('pipeline')

  return (
    <div className="space-y-8">
      <Header
        title="Leads & Client Pipeline"
        description="Manage your sales pipeline and track client relationships"
      />

      {/* Quick Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          Add Lead
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <Upload className="h-4 w-4" />
          Import Contacts
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <Send className="h-4 w-4" />
          Send Campaign
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <Download className="h-4 w-4" />
          Export Pipeline
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Pipeline Value</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">$284K</span>
              </div>
              <p className="text-xs mt-1 text-emerald-400">+12.5% from last month</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <DollarSign className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Conversion Rate</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">34%</span>
              </div>
              <p className="text-xs mt-1 text-emerald-400">+2.1% from last month</p>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-500/10">
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Deal Size</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">$12.4K</span>
              </div>
              <p className="text-xs mt-1 text-yellow-400">-0.8% from last month</p>
            </div>
            <div className="p-2.5 rounded-lg bg-purple-500/10">
              <Target className="h-5 w-5 text-purple-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">72%</span>
              </div>
              <p className="text-xs mt-1 text-emerald-400">+5.3% from last month</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <Trophy className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveView('pipeline')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeView === 'pipeline'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          }`}
        >
          Pipeline View
        </button>
        <button
          onClick={() => setActiveView('table')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeView === 'table'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          }`}
        >
          Table View
        </button>
      </div>

      {/* Pipeline Kanban View */}
      {activeView === 'pipeline' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {pipelineStages.map((stage) => (
            <div
              key={stage.name}
              className={`flex-shrink-0 w-[280px] glass-card rounded-xl border-t-2 ${stage.color}`}
            >
              <div className="p-4 border-b border-border/30">
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-semibold ${stage.textColor}`}>{stage.name}</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stage.bgColor} ${stage.textColor}`}>
                    {stage.count}
                  </span>
                </div>
              </div>
              <div className="p-3 space-y-2.5 max-h-[420px] overflow-y-auto">
                {stage.leads.map((lead, idx) => (
                  <div
                    key={idx}
                    className="bg-secondary/50 rounded-lg p-3 hover:bg-secondary/80 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {lead.name}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Building2 className="h-3 w-3" />
                          {lead.company}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-emerald-400">{lead.value}</span>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {lead.days > 0 && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {lead.days}d
                          </span>
                        )}
                        <span className="px-1.5 py-0.5 rounded bg-secondary text-xs">{lead.source}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {activeView === 'table' && (
        <div className="glass-card glow-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border/50 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Top Leads</h2>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Sorted by deal value</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Company</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Deal Value</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Stage</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Last Contact</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Priority</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/20">
                {topLeads.map((lead, idx) => (
                  <tr key={idx} className="hover:bg-secondary/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                          {lead.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-foreground">{lead.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{lead.company}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-emerald-400">{lead.value}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${stageColors[lead.stage] || 'bg-secondary text-muted-foreground'}`}>
                        {lead.stage}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{lead.lastContact}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full border ${priorityColors[lead.priority]}`}>
                        {lead.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground" title="Call">
                          <Phone className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground" title="Email">
                          <Mail className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground" title="View">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bottom Row: Lead Sources + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Sources */}
        <div className="glass-card glow-border rounded-xl p-5">
          <h2 className="text-lg font-semibold text-foreground mb-5">Lead Sources</h2>
          <div className="space-y-4">
            {leadSources.map((source) => (
              <div key={source.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    {source.name === 'Referral' && <Users className="h-4 w-4 text-emerald-400" />}
                    {source.name === 'Website' && <Globe className="h-4 w-4 text-blue-400" />}
                    {source.name === 'LinkedIn' && <Linkedin className="h-4 w-4 text-sky-400" />}
                    {source.name === 'Cold Outreach' && <MessageSquare className="h-4 w-4 text-orange-400" />}
                    <span className="text-sm font-medium text-foreground">{source.name}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{source.percentage}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-secondary/50 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${source.color} transition-all duration-700`}
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-border/30">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Leads This Month</span>
              <span className="font-bold text-foreground">23</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card glow-border rounded-xl p-5">
          <h2 className="text-lg font-semibold text-foreground mb-5">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New lead added', detail: 'Sarah Chen from TechFlow Inc', time: '2 min ago', icon: Plus, color: 'text-blue-400 bg-blue-500/10' },
              { action: 'Deal closed', detail: 'Sophie Laurent - NeuralNet Co ($45K)', time: '1 hour ago', icon: Trophy, color: 'text-emerald-400 bg-emerald-500/10' },
              { action: 'Proposal sent', detail: 'Monica Lee - ZenithTech ($42K)', time: '3 hours ago', icon: Send, color: 'text-orange-400 bg-orange-500/10' },
              { action: 'Lead qualified', detail: 'Kevin O\'Brien moved to Qualified', time: '5 hours ago', icon: Star, color: 'text-purple-400 bg-purple-500/10' },
              { action: 'Follow-up call', detail: 'Rachel Moore at Pinnacle SaaS', time: '6 hours ago', icon: Phone, color: 'text-yellow-400 bg-yellow-500/10' },
              { action: 'Email campaign sent', detail: '156 contacts reached', time: 'Yesterday', icon: Mail, color: 'text-sky-400 bg-sky-500/10' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 group">
                <div className={`p-2 rounded-lg ${item.color} shrink-0`}>
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.action}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
