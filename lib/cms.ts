import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export type CollectionKey = keyof typeof config.collections
export type EntryOf<K extends CollectionKey> = Awaited<
  ReturnType<typeof cms.getEntries<K>>
>[number]

export type NewsEntry = EntryOf<'news'>
export type PlayerEntry = EntryOf<'players'>
export type EventEntry = EntryOf<'events'>
export type CodeEntry = EntryOf<'codes'>
export type LineupEntry = EntryOf<'lineups'>
export type SiteEntry = EntryOf<'site'>

const isPublished = (entry: { data: { status?: string } }) =>
  entry.data.status === 'published'

export type SiteInfo = {
  name: string
  tagline: string
  season: string
  seasonEnds?: string
  announcement?: string
  pinnedCode?: string
}

const fallbackSite: SiteInfo = {
  name: 'NINETY+',
  tagline: 'The FC Mobile intelligence desk.',
  season: 'Season 9',
}

export async function getSiteInfo(): Promise<SiteInfo> {
  try {
    const entry = await cms.getEntry('site', 'info')
    if (!entry) return fallbackSite
    return {
      name: entry.data.title,
      tagline: entry.data.tagline,
      season: entry.data.season,
      seasonEnds: entry.data.seasonEnds,
      announcement: entry.data.announcement,
      pinnedCode: entry.data.pinnedCode,
    }
  } catch {
    return fallbackSite
  }
}

export async function getNews(limit?: number): Promise<NewsEntry[]> {
  const entries = (await cms.getEntries('news')).filter(isPublished)
  return typeof limit === 'number' ? entries.slice(0, limit) : entries
}

export async function getNewsBySlug(slug: string): Promise<NewsEntry | null> {
  const entry = await cms.getEntry('news', slug)
  return entry && isPublished(entry) ? entry : null
}

export async function getPlayers(): Promise<PlayerEntry[]> {
  return (await cms.getEntries('players')).filter(isPublished)
}

export async function getPlayerBySlug(slug: string): Promise<PlayerEntry | null> {
  const entry = await cms.getEntry('players', slug)
  return entry && isPublished(entry) ? entry : null
}

export async function getEvents(): Promise<EventEntry[]> {
  return (await cms.getEntries('events')).filter(isPublished)
}

export async function getEventBySlug(slug: string): Promise<EventEntry | null> {
  const entry = await cms.getEntry('events', slug)
  return entry && isPublished(entry) ? entry : null
}

export async function getCodes(): Promise<CodeEntry[]> {
  const entries = (await cms.getEntries('codes')).filter(isPublished)
  return entries.sort((a, b) => {
    if (a.data.state !== b.data.state) return a.data.state === 'active' ? -1 : 1
    return b.data.added.localeCompare(a.data.added)
  })
}

export async function getActiveLineup(): Promise<LineupEntry | null> {
  const lineups = (await cms.getEntries('lineups')).filter(isPublished)
  return lineups.find((entry) => entry.data.active) ?? lineups[0] ?? null
}
