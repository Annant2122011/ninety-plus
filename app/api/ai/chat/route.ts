import { NextResponse } from 'next/server'

/**
 * AI endpoints are intentionally paused while the content and database layers
 * are stabilized. This prevents the experimental chat flow from appearing
 * available before it is ready.
 */
export async function POST() {
  return NextResponse.json(
    { error: 'The AI assistant is temporarily disabled.' },
    { status: 503 },
  )
}
