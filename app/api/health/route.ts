import { NextResponse } from 'next/server'
import { checkNeonConnection } from '@/lib/neon-content'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({
      status: 'ok',
      database: 'not_configured',
      contentSource: 'markdown-fallback',
    })
  }

  const connected = await checkNeonConnection()

  return NextResponse.json(
    {
      status: connected ? 'ok' : 'degraded',
      database: connected ? 'connected' : 'unavailable',
      contentSource: connected ? 'neon-postgresql' : 'markdown-fallback',
    },
    { status: connected ? 200 : 503 },
  )
}
