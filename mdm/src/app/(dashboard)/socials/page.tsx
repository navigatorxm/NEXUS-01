'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import {
  TrendingUp,
  TrendingDown,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Calendar,
  Clock,
  Plus,
  BarChart3,
  Sparkles,
  PenTool,
  Image,
  Type,
  Palette,
  ExternalLink,
  Play,
  ChevronRight,
  Users,
  Zap,
  ArrowUpRight,
  Lightbulb,
  Send,
} from 'lucide-react'

// --- Platform Data ---

const platforms = [
  {
    name: 'Twitter / X',
    icon: '𝕏',
    followers: '24.8K',
    engagement: '4.2%',
    postsThisWeek: 12,
    trend: 'up' as const,
    trendValue: '+3.1%',
    color: 'bg-zinc-800',
    borderColor: 'border-zinc-600',
    accentColor: 'text-white',
    iconBg: 'bg-zinc-700',
  },
  {
    name: 'LinkedIn',
    icon: 'in',
    followers: '18.2K',
    engagement: '5.8%',
    postsThisWeek: 5,
    trend: 'up' as const,
    trendValue: '+7.2%',
    color: 'bg-[#0A66C2]/10',
    borderColor: 'border-[#0A66C2]/30',
    accentColor: 'text-[#0A66C2]',
    iconBg: 'bg-[#0A66C2]',
  },
  {
    name: 'Instagram',
    icon: 'IG',
    followers: '42.1K',
    engagement: '6.4%',
    postsThisWeek: 8,
    trend: 'up' as const,
    trendValue: '+5.6%',
    color: 'bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10',
    borderColor: 'border-pink-500/30',
    accentColor: 'text-pink-400',
    iconBg: 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400',
  },
  {
    name: 'YouTube',
    icon: 'YT',
    followers: '31.5K',
    engagement: '3.9%',
    postsThisWeek: 2,
    trend: 'down' as const,
    trendValue: '-1.2%',
    color: 'bg-[#FF0000]/10',
    borderColor: 'border-[#FF0000]/30',
    accentColor: 'text-[#FF0000]',
    iconBg: 'bg-[#FF0000]',
  },
  {
    name: 'TikTok',
    icon: 'TT',
    followers: '67.3K',
    engagement: '8.1%',
    postsThisWeek: 6,
    trend: 'up' as const,
    trendValue: '+12.4%',
    color: 'bg-zinc-800',
    borderColor: 'border-zinc-600',
    accentColor: 'text-cyan-400',
    iconBg: 'bg-gradient-to-r from-cyan-400 via-white to-pink-500',
  },
]

// --- Content Calendar ---

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const calendarEvents = [
  { day: 0, time: '9:00 AM', platform: 'Twitter / X', title: 'Thread: AI Trends 2026', color: 'bg-zinc-600' },
  { day: 0, time: '2:00 PM', platform: 'LinkedIn', title: 'Case Study Post', color: 'bg-[#0A66C2]' },
  { day: 1, time: '10:00 AM', platform: 'Instagram', title: 'Carousel: Product Tips', color: 'bg-pink-500' },
  { day: 1, time: '4:00 PM', platform: 'TikTok', title: 'Behind the Scenes', color: 'bg-cyan-500' },
  { day: 2, time: '11:00 AM', platform: 'Twitter / X', title: 'Poll: Feature Vote', color: 'bg-zinc-600' },
  { day: 2, time: '3:00 PM', platform: 'YouTube', title: 'Tutorial Upload', color: 'bg-[#FF0000]' },
  { day: 3, time: '9:00 AM', platform: 'LinkedIn', title: 'Thought Leadership', color: 'bg-[#0A66C2]' },
  { day: 3, time: '1:00 PM', platform: 'Instagram', title: 'Reel: Quick Demo', color: 'bg-pink-500' },
  { day: 4, time: '10:00 AM', platform: 'Twitter / X', title: 'Announcement Tweet', color: 'bg-zinc-600' },
  { day: 4, time: '5:00 PM', platform: 'TikTok', title: 'Trending Audio Remix', color: 'bg-cyan-500' },
  { day: 5, time: '12:00 PM', platform: 'Instagram', title: 'Story: Weekend Vibes', color: 'bg-pink-500' },
  { day: 6, time: '6:00 PM', platform: 'YouTube', title: 'Shorts: Weekly Recap', color: 'bg-[#FF0000]' },
]

// --- Recent Posts ---

const recentPosts = [
  {
    platform: 'Twitter / X',
    platformColor: 'bg-zinc-700',
    preview: 'Just shipped our biggest update yet. Here\'s what changed and why it matters...',
    likes: 842,
    comments: 127,
    shares: 256,
    reach: '48.2K',
    time: '2 hours ago',
  },
  {
    platform: 'Instagram',
    platformColor: 'bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400',
    preview: 'Behind the scenes of our design process. Swipe to see the evolution.',
    likes: 2341,
    comments: 89,
    shares: 134,
    reach: '32.1K',
    time: '5 hours ago',
  },
  {
    platform: 'LinkedIn',
    platformColor: 'bg-[#0A66C2]',
    preview: 'We just closed our Series B at $50M. Here\'s what we learned about fundraising...',
    likes: 1567,
    comments: 203,
    shares: 412,
    reach: '89.4K',
    time: '1 day ago',
  },
  {
    platform: 'TikTok',
    platformColor: 'bg-gradient-to-r from-cyan-400 to-pink-500',
    preview: 'POV: When your code compiles on the first try #devlife #coding',
    likes: 15420,
    comments: 892,
    shares: 3201,
    reach: '284K',
    time: '1 day ago',
  },
  {
    platform: 'YouTube',
    platformColor: 'bg-[#FF0000]',
    preview: 'Building a Full-Stack App in 10 Minutes | Speed Coding Challenge',
    likes: 4231,
    comments: 567,
    shares: 891,
    reach: '127K',
    time: '3 days ago',
  },
]

// --- Content Ideas ---

const contentIdeas = [
  { title: 'AI automation workflow tutorial', platform: 'YouTube', status: 'Draft', priority: 'High' },
  { title: '10 productivity hacks thread', platform: 'Twitter / X', status: 'Queued', priority: 'Medium' },
  { title: 'Team culture photo carousel', platform: 'Instagram', status: 'In Review', priority: 'Low' },
  { title: 'Q1 results breakdown', platform: 'LinkedIn', status: 'Queued', priority: 'High' },
  { title: 'Day in the life TikTok', platform: 'TikTok', status: 'Idea', priority: 'Medium' },
  { title: 'Customer testimonial reel', platform: 'Instagram', status: 'Draft', priority: 'High' },
]

const statusColors: Record<string, string> = {
  Idea: 'bg-zinc-500/20 text-zinc-400',
  Draft: 'bg-blue-500/20 text-blue-400',
  Queued: 'bg-yellow-500/20 text-yellow-400',
  'In Review': 'bg-purple-500/20 text-purple-400',
}

const priorityDots: Record<string, string> = {
  High: 'bg-red-400',
  Medium: 'bg-yellow-400',
  Low: 'bg-emerald-400',
}

// --- Brand Assets ---

const brandColors = [
  { name: 'Primary', hex: '#6366F1', tw: 'bg-indigo-500' },
  { name: 'Accent', hex: '#06B6D4', tw: 'bg-cyan-500' },
  { name: 'Success', hex: '#10B981', tw: 'bg-emerald-500' },
  { name: 'Warning', hex: '#F59E0B', tw: 'bg-amber-500' },
  { name: 'Dark', hex: '#18181B', tw: 'bg-zinc-900' },
  { name: 'Light', hex: '#F4F4F5', tw: 'bg-zinc-100' },
]

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
  }
  return num.toString()
}

export default function SocialsPage() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const filteredEvents = selectedDay !== null
    ? calendarEvents.filter((e) => e.day === selectedDay)
    : calendarEvents

  return (
    <div className="space-y-8">
      <Header
        title="Socials & Creatives Hub"
        description="Manage your social media presence and creative assets"
      />

      {/* Quick Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Calendar className="h-4 w-4" />
          Schedule Post
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <PenTool className="h-4 w-4" />
          Create Content
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <BarChart3 className="h-4 w-4" />
          View Analytics
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <Sparkles className="h-4 w-4" />
          AI Generate
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Reach</p>
              <span className="text-2xl font-bold text-foreground">580.7K</span>
              <p className="text-xs mt-1 text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +18.2% this month
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-500/10">
              <Eye className="h-5 w-5 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Engagement Rate</p>
              <span className="text-2xl font-bold text-foreground">5.7%</span>
              <p className="text-xs mt-1 text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +0.8% this month
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-purple-500/10">
              <Heart className="h-5 w-5 text-purple-400" />
            </div>
          </div>
        </div>
        <div className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Follower Growth</p>
              <span className="text-2xl font-bold text-foreground">+4.2K</span>
              <p className="text-xs mt-1 text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +22.1% this month
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10">
              <Users className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Platform Overview Cards */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Platform Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className={`glass-card rounded-xl p-4 border ${p.borderColor} hover:border-primary/40 transition-all duration-300 cursor-pointer group`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-lg ${p.iconBg} flex items-center justify-center text-white text-xs font-bold`}>
                  {p.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.followers} followers</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Engagement</span>
                  <span className="text-xs font-semibold text-foreground">{p.engagement}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Posts/week</span>
                  <span className="text-xs font-semibold text-foreground">{p.postsThisWeek}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Growth</span>
                  <span className={`text-xs font-semibold flex items-center gap-0.5 ${p.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {p.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {p.trendValue}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Calendar */}
      <div className="glass-card glow-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-foreground">Content Calendar</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">This Week</span>
            <button
              onClick={() => setSelectedDay(null)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                selectedDay === null
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              All
            </button>
          </div>
        </div>
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {days.map((day, idx) => {
            const eventCount = calendarEvents.filter((e) => e.day === idx).length
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(selectedDay === idx ? null : idx)}
                className={`text-center py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedDay === idx
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <div>{day}</div>
                {eventCount > 0 && (
                  <div className="flex items-center justify-center gap-0.5 mt-1">
                    {Array.from({ length: Math.min(eventCount, 3) }).map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${selectedDay === idx ? 'bg-primary-foreground/60' : 'bg-primary/60'}`} />
                    ))}
                  </div>
                )}
              </button>
            )
          })}
        </div>
        {/* Events */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-4">
          {filteredEvents.map((event, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 bg-secondary/40 rounded-lg hover:bg-secondary/70 transition-colors cursor-pointer group"
            >
              <div className={`w-1 h-10 rounded-full ${event.color} shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                  {event.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-muted-foreground">{event.platform}</span>
                  <span className="text-xs text-muted-foreground/50">|</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {days[event.day]} {event.time}
                  </span>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Recent Posts Performance */}
      <div className="glass-card glow-border rounded-xl p-5">
        <h2 className="text-lg font-semibold text-foreground mb-5">Recent Posts Performance</h2>
        <div className="space-y-3">
          {recentPosts.map((post, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors group"
            >
              <div className={`w-10 h-10 rounded-lg ${post.platformColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                {post.platform === 'Twitter / X' && '𝕏'}
                {post.platform === 'Instagram' && 'IG'}
                {post.platform === 'LinkedIn' && 'in'}
                {post.platform === 'TikTok' && 'TT'}
                {post.platform === 'YouTube' && <Play className="h-4 w-4 fill-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-foreground leading-relaxed truncate">{post.preview}</p>
                    <p className="text-xs text-muted-foreground mt-1">{post.platform} -- {post.time}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
                </div>
                <div className="flex items-center gap-5 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Heart className="h-3.5 w-3.5 text-pink-400" />
                    {formatNumber(post.likes)}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MessageCircle className="h-3.5 w-3.5 text-blue-400" />
                    {formatNumber(post.comments)}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Share2 className="h-3.5 w-3.5 text-emerald-400" />
                    {formatNumber(post.shares)}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Eye className="h-3.5 w-3.5 text-purple-400" />
                    {post.reach}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Content Queue + Brand Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Ideas / Queue */}
        <div className="lg:col-span-2 glass-card glow-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-foreground">Content Queue</h2>
            <button className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors">
              <Plus className="h-4 w-4" />
              Add Idea
            </button>
          </div>
          <div className="space-y-2.5">
            {contentIdeas.map((idea, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group"
              >
                <div className={`w-2 h-2 rounded-full ${priorityDots[idea.priority]} shrink-0`} />
                <Lightbulb className="h-4 w-4 text-yellow-400/60 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                    {idea.title}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground hidden sm:block">{idea.platform}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[idea.status]}`}>
                  {idea.status}
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Brand Assets */}
        <div className="glass-card glow-border rounded-xl p-5">
          <h2 className="text-lg font-semibold text-foreground mb-5">Brand Assets</h2>

          {/* Colors */}
          <div className="mb-5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Brand Colors</p>
            <div className="grid grid-cols-3 gap-2">
              {brandColors.map((color) => (
                <div key={color.name} className="text-center group cursor-pointer">
                  <div className={`w-full h-10 rounded-lg ${color.tw} group-hover:ring-2 group-hover:ring-primary/50 transition-all`} />
                  <p className="text-xs text-muted-foreground mt-1.5">{color.name}</p>
                  <p className="text-[10px] text-muted-foreground/60">{color.hex}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fonts */}
          <div className="mb-5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Typography</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-secondary/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">Inter</span>
                </div>
                <span className="text-xs text-muted-foreground">Headings</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-secondary/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">DM Sans</span>
                </div>
                <span className="text-xs text-muted-foreground">Body</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-secondary/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-mono text-foreground">JetBrains Mono</span>
                </div>
                <span className="text-xs text-muted-foreground">Code</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Quick Access</p>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2.5 p-2.5 bg-secondary/40 rounded-lg hover:bg-secondary/70 transition-colors text-left group">
                <Image className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground flex-1">Logo Files</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full flex items-center gap-2.5 p-2.5 bg-secondary/40 rounded-lg hover:bg-secondary/70 transition-colors text-left group">
                <Palette className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground flex-1">Style Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="w-full flex items-center gap-2.5 p-2.5 bg-secondary/40 rounded-lg hover:bg-secondary/70 transition-colors text-left group">
                <Zap className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground flex-1">Templates</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
