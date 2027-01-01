import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
import { getNeonCollection, getNeonEntry } from '@/lib/neon-content'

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

async function getCollection<K extends CollectionKey>(collection: K): Promise<EntryOf<K>[]> {
  const neonEntries = await getNeonCollection(collection)
  if (neonEntries !== null) return neonEntries as unknown as EntryOf<K>[]
  return (await cms.getEntries(collection)) as EntryOf<K>[]
}

async function getEntry<K extends CollectionKey>(
  collection: K,
  slug: string,
): Promise<EntryOf<K> | null> {
  const neonEntry = await getNeonEntry(collection, slug)
  if (neonEntry !== undefined) return neonEntry as unknown as EntryOf<K> | null
  return (await cms.getEntry(collection, slug)) as EntryOf<K> | null
}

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
  tagline: 'An independent FC Mobile database and community desk.',
  season: 'FC Mobile',
}

export async function getSiteInfo(): Promise<SiteInfo> {
  try {
    const entry = await getEntry('site', 'info')
    if (!entry) return fallbackSite
    return {
      name: entry.data.title,
      tagline: entry.data.tagline,
      season: entry.data.season,
      seasonEnds: entry.data.seasonEnds,
      announcement: entry.data.announcement,
      pinnedCode: entry.data.pinnedCode,
    }
  } catch (error) {
    console.error('[ninety-plus] Site settings read failed:', error)
    return fallbackSite
  }
}

export async function getNews(limit?: number): Promise<NewsEntry[]> {
  const entries = (await getCollection('news'))
    .filter(isPublished)
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? ''))
  return typeof limit === 'number' ? entries.slice(0, limit) : entries
}

export async function getNewsBySlug(slug: string): Promise<NewsEntry | null> {
  const entry = await getEntry('news', slug)
  return entry && isPublished(entry) ? entry : null
}

export async function getPlayers(): Promise<PlayerEntry[]> {
  return (await getCollection('players'))
    .filter(isPublished)
    .sort((a, b) => b.data.ovr - a.data.ovr || a.data.name.localeCompare(b.data.name))
}

export async function getPlayerBySlug(slug: string): Promise<PlayerEntry | null> {
  const entry = await getEntry('players', slug)
  return entry && isPublished(entry) ? entry : null
}

export async function getEvents(): Promise<EventEntry[]> {
  return (await getCollection('events')).filter(isPublished)
}

export async function getEventBySlug(slug: string): Promise<EventEntry | null> {
  const entry = await getEntry('events', slug)
  return entry && isPublished(entry) ? entry : null
}

/** Expiry is authoritative even when an editor forgets to update the code state. */
export async function getCodes(): Promise<CodeEntry[]> {
  const today = new Date().toISOString().slice(0, 10)
  const entries = (await getCollection('codes'))
    .filter(isPublished)
    .map((entry) => {
      const expiredByDate = Boolean(
        entry.data.state === 'active' &&
          entry.data.expires &&
          Date.now() > new Date(`${entry.data.expires}T23:59:59.999Z`).getTime(),
      )
      return expiredByDate
        ? { ...entry, data: { ...entry.data, state: 'expired' as const } }
        : entry
    })

  return entries.sort((a, b) => {
    if (a.data.state !== b.data.state) return a.data.state === 'active' ? -1 : 1
    return b.data.added.localeCompare(a.data.added)
  })
}

export async function getActiveLineup(): Promise<LineupEntry | null> {
  const lineups = (await getCollection('lineups')).filter(isPublished)
  return lineups.find((entry) => entry.data.active) ?? lineups[0] ?? null
}
