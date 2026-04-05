'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/header'
import RepoCard from '@/components/dashboard/repo-card'
import { REPOS, type Repo } from '@/lib/constants'
import { GitBranch, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'

type FilterType = 'all' | 'online' | 'warning' | 'offline'

export default function ReposPage() {
  const [loading, setLoading] = useState(true)
  const [repos, setRepos] = useState<Repo[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch('/api/repos')
        const data = await res.json()
        if (data.success) setRepos(data.data)
      } catch (error) {
        console.error('Failed to fetch repos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  const filteredRepos = filter === 'all' ? repos : repos.filter((r) => r.status === filter)

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: repos.length },
    { key: 'online', label: 'Online', count: repos.filter((r) => r.status === 'online').length },
    { key: 'warning', label: 'Warning', count: repos.filter((r) => r.status === 'warning').length },
    { key: 'offline', label: 'Offline', count: repos.filter((r) => r.status === 'offline').length },
  ]

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-48 bg-secondary rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-secondary rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Header
        title="Repositories"
        description="Monitor and manage all system repositories"
      />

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRepos.map((repo) => (
          <RepoCard key={repo.id} {...repo} />
        ))}
      </div>

      {filteredRepos.length === 0 && (
        <div className="text-center py-12">
          <GitBranch className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">No repositories match the selected filter.</p>
        </div>
      )}
    </div>
  )
}
