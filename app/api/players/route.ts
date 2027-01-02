import { NextResponse } from 'next/server'
import { getPlayerPage } from '@/lib/cms'
import { toPlayerCard } from '@/lib/players'

export const dynamic = 'force-dynamic'

const POSITION_GROUPS = new Set(['All', 'Attack', 'Midfield', 'Defence', 'Keeper'])
const SORTS = new Set(['ovr', 'pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'])

function positiveInteger(value: string | null, fallback: number, maximum: number): number {
  if (!value) return fallback
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, maximum) : fallback
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = positiveInteger(searchParams.get('page'), 1, 100_000)
  const pageSize = positiveInteger(searchParams.get('pageSize'), 48, 48)
  const rawGroup = searchParams.get('positionGroup') ?? 'All'
  const rawSort = searchParams.get('sort') ?? 'ovr'
  const minOvr = positiveInteger(searchParams.get('minOvr'), 0, 150)
  const program = (searchParams.get('program') ?? '').trim().slice(0, 80)
  const search = (searchParams.get('search') ?? '').trim().slice(0, 120)

  try {
    const result = await getPlayerPage({
      page,
      pageSize,
      search,
      positionGroup: POSITION_GROUPS.has(rawGroup) ? rawGroup : 'All',
      minOvr,
      program,
      sort: SORTS.has(rawSort) ? rawSort : 'ovr',
    })
    return NextResponse.json(
      { players: result.players.map(toPlayerCard), total: result.total, page, pageSize },
      { headers: { 'Cache-Control': 'private, no-store' } },
    )
  } catch (error) {
    console.error('[ninety-plus] Player API failed:', error)
    return NextResponse.json(
      { error: 'The player database is temporarily unavailable.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
