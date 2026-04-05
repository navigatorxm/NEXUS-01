import { NextResponse } from 'next/server'
import { REPOS } from '@/lib/constants'

export async function GET() {
  try {
    const reposWithDetails = REPOS.map((repo) => ({
      ...repo,
      health: repo.status === 'online' ? 100 : repo.status === 'warning' ? 72 : 0,
      deployments: Math.floor(Math.random() * 50) + 10,
      issues: Math.floor(Math.random() * 20),
      pullRequests: Math.floor(Math.random() * 15),
    }))

    return NextResponse.json({
      success: true,
      data: reposWithDetails,
      summary: {
        total: REPOS.length,
        online: REPOS.filter((r) => r.status === 'online').length,
        warning: REPOS.filter((r) => r.status === 'warning').length,
        offline: REPOS.filter((r) => r.status === 'offline').length,
      },
    })
  } catch (error) {
    console.error('Failed to fetch repos:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch repository data' },
      { status: 500 }
    )
  }
}
