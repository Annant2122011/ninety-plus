import type { PROGRAMS } from '@/v0-cms.config'
import type { PlayerEntry } from '@/lib/cms'

export type Program = (typeof PROGRAMS)[number]

export type PlayerCardData = {
  slug: string
  playerId?: number
  cardId?: number
  name: string
  position: string
  ovr: number
  program: string
  programName?: string
  club: string
  nation: string
  league: string
  gender: string
  portraitUrl?: string
  cardImageUrl?: string
  cardBackgroundUrl?: string
  renderzUrl?: string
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

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {}
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

function asNumber(value: unknown): number | undefined {
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

export function toPlayerCard(entry: PlayerEntry): PlayerCardData {
  const data = entry.data as unknown as Record<string, unknown>
  const images = asRecord(data.cardImages)
  const cardId = asNumber(data.cardId)
  const playerId = asNumber(data.playerId)
  const cardImageUrl =
    asString(data.cardImageUrl) ??
    asString(images.playerCardImage) ??
    asString(data.playerImageUrl) ??
    asString(data.portraitUrl)
  const cardBackgroundUrl =
    asString(data.cardBackgroundUrl) ??
    asString(images.playerCardBackground)

  return {
    slug: entry.slug,
    playerId,
    cardId,
    name: asString(data.name) ?? entry.title,
    position: asString(data.position) ?? 'ST',
    ovr: asNumber(data.ovr) ?? 0,
    program: asString(data.program) ?? 'Event',
    programName: asString(data.programName),
    club: asString(data.club) ?? 'Club not listed',
    nation: asString(data.nation) ?? 'Nation not listed',
    league: asString(data.league) ?? '',
    gender: asString(data.gender) ?? "Men's Football",
    portraitUrl: cardImageUrl,
    cardImageUrl,
    cardBackgroundUrl,
    renderzUrl: asString(data.renderzUrl),
    alternatePositions: Array.isArray(data.alternatePositions)
      ? data.alternatePositions.filter((value): value is string => typeof value === 'string')
      : [],
    preferredFoot: asString(data.preferredFoot) ?? null,
    pace: asNumber(data.pace) ?? 1,
    shooting: asNumber(data.shooting) ?? 1,
    passing: asNumber(data.passing) ?? 1,
    dribbling: asNumber(data.dribbling) ?? 1,
    defending: asNumber(data.defending) ?? 1,
    physical: asNumber(data.physical) ?? 1,
    skillMoves: asNumber(data.skillMoves) ?? 3,
    weakFoot: asNumber(data.weakFoot) ?? 3,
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

export function formatDate(date?: string): string {
  if (!date) return ''
  const parsed = new Date(date)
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
  const parsed = new Date(date)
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
