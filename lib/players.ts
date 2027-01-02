import type { PROGRAMS } from '@/v0-cms.config'
import type { PlayerEntry } from '@/lib/cms'

export type Program = (typeof PROGRAMS)[number]

export type PlayerCardData = {
  slug: string
  playerId?: number
  name: string
  position: string
  ovr: number
  program: string
  club: string
  nation: string
  league: string
  gender: string
  portraitUrl?: string
  cardImageUrl?: string
  alternatePositions: string[]
  preferredFoot?: string | null
  pace: number
  shooting: number
  passing: number
  dribbling: number
  defending: number
  physical: number
  skillMoves: number
  weakFoot: number
}

export function toPlayerCard(entry: PlayerEntry): PlayerCardData {
  const data = entry.data
  return {
    slug: entry.slug,
    playerId: data.playerId,
    name: data.name,
    position: data.position,
    ovr: data.ovr,
    program: data.program,
    club: data.club,
    nation: data.nation,
    league: data.league ?? '',
    gender: data.gender ?? '',
    portraitUrl: data.portraitUrl ?? (data.playerId ? `https://media.eafc27.wiki/heads/${data.playerId}.webp` : undefined),
    // Card art is resolved from a remote CDN at runtime; no image bytes are stored in Neon.
    cardImageUrl: data.playerId ? `https://assets.fodder.gg/renders/${data.playerId}.webp` : undefined,
    alternatePositions: data.alternatePositions ?? [],
    preferredFoot: data.preferredFoot ?? null,
    pace: data.pace,
    shooting: data.shooting,
    passing: data.passing,
    dribbling: data.dribbling,
    defending: data.defending,
    physical: data.physical,
    skillMoves: data.skillMoves,
    weakFoot: data.weakFoot,
  }
}

export const STAT_KEYS = [
  'pace',
  'shooting',
  'passing',
  'dribbling',
  'defending',
  'physical',
] as const

export type StatKey = (typeof STAT_KEYS)[number]

const OUTFIELD_LABELS: Record<StatKey, string> = {
  pace: 'PAC',
  shooting: 'SHO',
  passing: 'PAS',
  dribbling: 'DRI',
  defending: 'DEF',
  physical: 'PHY',
}

const KEEPER_LABELS: Record<StatKey, string> = {
  pace: 'SPD',
  shooting: 'DIV',
  passing: 'KIC',
  dribbling: 'REF',
  defending: 'HAN',
  physical: 'POS',
}

export function statLabels(position: string): Record<StatKey, string> {
  return position === 'GK' ? KEEPER_LABELS : OUTFIELD_LABELS
}

export const PROGRAM_STYLES: Record<Program, { frame: string; badge: string }> = {
  Base: {
    frame: 'from-[#d9e4d8] via-[#8b9c8a] to-[#39463b]',
    badge: 'bg-[#111a12] text-[#dce9d9]',
  },
  TOTY: {
    frame: 'from-[#ffe9a8] via-[#f2b441] to-[#8c5a13]',
    badge: 'bg-[#1a1206] text-[#ffe08a]',
  },
  TOTS: {
    frame: 'from-[#f6d27a] via-[#d89b2e] to-[#6e4a11]',
    badge: 'bg-[#1c1408] text-[#f6d27a]',
  },
  Icon: {
    frame: 'from-[#f3e3c0] via-[#c9a15b] to-[#6b4e22]',
    badge: 'bg-[#1b1608] text-[#f3e3c0]',
  },
  Hero: {
    frame: 'from-[#f0c56b] via-[#b87a2a] to-[#5a3a14]',
    badge: 'bg-[#1a1109] text-[#f0c56b]',
  },
  Rare: {
    frame: 'from-[#e9bc5c] via-[#b77f25] to-[#5c3d10]',
    badge: 'bg-[#1a1208] text-[#e9bc5c]',
  },
  Gold: {
    frame: 'from-[#d9c08a] via-[#9c7c3d] to-[#4a3a1c]',
    badge: 'bg-[#161206] text-[#d9c08a]',
  },
  Event: {
    frame: 'from-[#a9f0dc] via-[#3fbf9a] to-[#14553f]',
    badge: 'bg-[#061712] text-[#9fe8d2]',
  },
}

export function formatDate(date?: string): string {
  if (!date) return ''
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatShortDate(date?: string): string {
  if (!date) return ''
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

export type EventState = 'live' | 'upcoming' | 'ended'

export function eventState(startDate: string, endDate?: string): EventState {
  const today = new Date()
  const todayIso = today.toISOString().slice(0, 10)
  if (todayIso < startDate) return 'upcoming'
  if (endDate && todayIso > endDate) return 'ended'
  return 'live'
}

export function daysUntil(date?: string): number | null {
  if (!date) return null
  const target = new Date(`${date}T23:59:59Z`).getTime()
  if (Number.isNaN(target)) return null
  return Math.ceil((target - Date.now()) / 86_400_000)
}

export function slugifyName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
