import { NextResponse } from 'next/server'
import { SYSTEM_METRICS } from '@/lib/constants'

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: SYSTEM_METRICS,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Failed to fetch metrics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch system metrics' },
      { status: 500 }
    )
  }
}
