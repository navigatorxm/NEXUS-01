'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Receipt,
  PiggyBank,
  BarChart3,
  FileText,
  Download,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
  Server,
  Globe,
  Megaphone,
  Cpu,
} from 'lucide-react'

const revenueProjects = [
  { name: 'XMBot', revenue: 12400, color: 'bg-primary' },
  { name: 'AIRS / CryptoGod', revenue: 8200, color: 'bg-emerald-500' },
  { name: 'hire4sure', revenue: 3100, color: 'bg-amber-500' },
  { name: 'XClaw Services', revenue: 5800, color: 'bg-violet-500' },
]

const maxRevenue = Math.max(...revenueProjects.map((p) => p.revenue))

const expenseCategories = [
  { name: 'Infrastructure', amount: 2400, icon: Server, color: 'text-primary', bg: 'bg-primary/10' },
  { name: 'API Costs', amount: 1800, icon: Cpu, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { name: 'Domains', amount: 240, icon: Globe, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { name: 'Marketing', amount: 3200, icon: Megaphone, color: 'text-violet-500', bg: 'bg-violet-500/10' },
]

const transactions = [
  { date: '2026-04-04', description: 'XMBot Pro Subscription x12', amount: 2880, status: 'completed' as const },
  { date: '2026-04-03', description: 'AWS Infrastructure Invoice', amount: -1240, status: 'completed' as const },
  { date: '2026-04-03', description: 'OpenAI API Usage - March', amount: -890, status: 'pending' as const },
  { date: '2026-04-02', description: 'AIRS Enterprise License', amount: 4500, status: 'completed' as const },
  { date: '2026-04-02', description: 'XClaw Consulting - Retainer', amount: 2900, status: 'completed' as const },
  { date: '2026-04-01', description: 'Domain Renewals (x6)', amount: -240, status: 'completed' as const },
  { date: '2026-03-31', description: 'hire4sure SaaS Revenue', amount: 3100, status: 'completed' as const },
  { date: '2026-03-30', description: 'Google Ads Campaign', amount: -1600, status: 'failed' as const },
]

const budgetAlerts = [
  { category: 'Marketing', spent: 3200, budget: 3500, severity: 'warning' as const },
  { category: 'API Costs', spent: 1800, budget: 2000, severity: 'warning' as const },
  { category: 'Infrastructure', spent: 2400, budget: 4000, severity: 'normal' as const },
]

const statusConfig = {
  completed: { label: 'Completed', icon: CheckCircle2, class: 'text-emerald-400 bg-emerald-400/10' },
  pending: { label: 'Pending', icon: Clock, class: 'text-amber-400 bg-amber-400/10' },
  failed: { label: 'Failed', icon: XCircle, class: 'text-red-400 bg-red-400/10' },
}

export default function FinancePage() {
  const [activeAction, setActiveAction] = useState<string | null>(null)

  const totalRevenue = revenueProjects.reduce((sum, p) => sum + p.revenue, 0)
  const totalExpenses = expenseCategories.reduce((sum, e) => sum + e.amount, 0)
  const netProfit = totalRevenue - totalExpenses

  const handleAction = (action: string) => {
    setActiveAction(action)
    setTimeout(() => setActiveAction(null), 1500)
  }

  return (
    <div className="space-y-8">
      <Header
        title="Financial Control Layer"
        description="Revenue tracking, expense management, and financial analytics"
      />

      {/* Revenue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">
                  ${totalRevenue.toLocaleString('en-US')}
                </span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                <span className="text-xs text-emerald-400">+12.5% from last month</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <DollarSign className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">MRR</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">$26,840</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                <span className="text-xs text-emerald-400">+8.3% growth</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-primary/10">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>

        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Expenses</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">
                  ${totalExpenses.toLocaleString('en-US')}
                </span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowDownRight className="h-3 w-3 text-red-400" />
                <span className="text-xs text-red-400">+4.2% from last month</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-red-500/10">
              <CreditCard className="h-5 w-5 text-red-400" />
            </div>
          </div>
        </div>

        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Net Profit</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-emerald-400">
                  ${netProfit.toLocaleString('en-US')}
                </span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                <span className="text-xs text-emerald-400">+15.1% margin improvement</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <PiggyBank className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue by Project + Expense Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue by Project */}
        <div className="lg:col-span-2 glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Revenue by Project</h2>
          </div>
          <div className="space-y-5">
            {revenueProjects.map((project) => (
              <div key={project.name} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{project.name}</span>
                  <span className="text-sm font-bold text-foreground">
                    ${project.revenue.toLocaleString('en-US')}/mo
                  </span>
                </div>
                <div className="w-full h-3 bg-secondary/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${project.color} rounded-full transition-all duration-700 ease-out group-hover:opacity-90`}
                    style={{ width: `${(project.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-muted-foreground">
                    {((project.revenue / totalRevenue) * 100).toFixed(1)}% of total
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Monthly Revenue</span>
            <span className="text-lg font-bold text-foreground">${totalRevenue.toLocaleString('en-US')}</span>
          </div>
        </div>

        {/* Expense Categories */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-6">
            <Receipt className="h-5 w-5 text-warning" />
            <h2 className="text-lg font-semibold text-foreground">Expense Breakdown</h2>
          </div>
          <div className="space-y-4">
            {expenseCategories.map((expense) => (
              <div
                key={expense.name}
                className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors duration-200"
              >
                <div className={`p-2 rounded-lg ${expense.bg}`}>
                  <expense.icon className={`h-4 w-4 ${expense.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{expense.name}</p>
                  <div className="w-full h-1.5 bg-secondary/50 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${expense.color.replace('text-', 'bg-')}`}
                      style={{ width: `${(expense.amount / totalExpenses) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-bold text-foreground whitespace-nowrap">
                  ${expense.amount.toLocaleString('en-US')}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Expenses</span>
            <span className="text-lg font-bold text-red-400">${totalExpenses.toLocaleString('en-US')}</span>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-card glow-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
          </div>
          <span className="text-xs text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-full">
            Last 7 days
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50">
                <th className="text-left py-3 px-5 font-medium">Date</th>
                <th className="text-left py-3 px-5 font-medium">Description</th>
                <th className="text-right py-3 px-5 font-medium">Amount</th>
                <th className="text-center py-3 px-5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {transactions.map((tx, i) => {
                const status = statusConfig[tx.status]
                const StatusIcon = status.icon
                return (
                  <tr
                    key={i}
                    className="hover:bg-secondary/30 transition-colors duration-150"
                  >
                    <td className="py-3.5 px-5 text-sm text-muted-foreground whitespace-nowrap">
                      {tx.date}
                    </td>
                    <td className="py-3.5 px-5 text-sm text-foreground">{tx.description}</td>
                    <td
                      className={`py-3.5 px-5 text-sm font-semibold text-right whitespace-nowrap ${
                        tx.amount >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString('en-US')}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-center">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.class}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {status.label}
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Budget Alerts + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Alerts */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <h2 className="text-lg font-semibold text-foreground">Budget Alerts</h2>
          </div>
          <div className="space-y-4">
            {budgetAlerts.map((alert) => {
              const percentage = (alert.spent / alert.budget) * 100
              const isWarning = percentage >= 80
              return (
                <div
                  key={alert.category}
                  className={`p-4 rounded-lg border transition-colors duration-200 ${
                    isWarning
                      ? 'bg-amber-500/5 border-amber-500/20 hover:border-amber-500/40'
                      : 'bg-secondary/30 border-border/50 hover:border-border'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{alert.category}</span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        isWarning
                          ? 'text-amber-400 bg-amber-400/10'
                          : 'text-emerald-400 bg-emerald-400/10'
                      }`}
                    >
                      {percentage.toFixed(0)}% used
                    </span>
                  </div>
                  <div className="w-full h-2 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isWarning ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-muted-foreground">
                      ${alert.spent.toLocaleString('en-US')} spent
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ${alert.budget.toLocaleString('en-US')} budget
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card glow-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => handleAction('report')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-primary/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Generate Report</p>
                <p className="text-xs text-muted-foreground">Create a detailed financial summary</p>
              </div>
              {activeAction === 'report' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </button>

            <button
              onClick={() => handleAction('csv')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-emerald-500/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
                <Download className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Export CSV</p>
                <p className="text-xs text-muted-foreground">Download transaction data as spreadsheet</p>
              </div>
              {activeAction === 'csv' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald-400 transition-colors" />
              )}
            </button>

            <button
              onClick={() => handleAction('alert')}
              className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border/50 hover:border-amber-500/40 hover:bg-secondary/50 transition-all duration-200 group"
            >
              <div className="p-2.5 rounded-lg bg-amber-500/10 group-hover:bg-amber-500/20 transition-colors">
                <Bell className="h-5 w-5 text-amber-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">Set Budget Alert</p>
                <p className="text-xs text-muted-foreground">Configure threshold notifications</p>
              </div>
              {activeAction === 'alert' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              ) : (
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-amber-400 transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
