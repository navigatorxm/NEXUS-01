import { NextResponse } from 'next/server'
import { AGENTS } from '@/lib/constants'

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: AGENTS,
      summary: {
        total: AGENTS.length,
        online: AGENTS.filter((a) => a.status === 'online').length,
        warning: AGENTS.filter((a) => a.status === 'warning').length,
        offline: AGENTS.filter((a) => a.status === 'offline').length,
        totalTasksCompleted: AGENTS.reduce((sum, a) => sum + a.tasksCompleted, 0),
        avgCpu: Math.round(
          AGENTS.filter((a) => a.status !== 'offline').reduce((sum, a) => sum + a.cpu, 0) /
            AGENTS.filter((a) => a.status !== 'offline').length
        ),
      },
    })
  } catch (error) {
    console.error('Failed to fetch agents:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch agent data' },
      { status: 500 }
    )
  }
}
