import { tool } from 'ai'
import { z } from 'zod'
import { FORMATIONS, NEWS_CATEGORIES, POSITIONS, PROGRAMS } from '@/v0-cms.config'
import { cms } from '@/lib/cms'
import { deleteContent, saveContent, toSlug, type CollectionName } from '@/lib/content-store'
import { FORMATION_SLOTS } from '@/lib/formations'

const COLLECTIONS = ['news', 'players', 'events', 'codes', 'lineups', 'site'] as const

const SLOT_ORDERS = Object.entries(FORMATION_SLOTS)
  .map(([name, slots]) => `${name}: ${slots.map((slot) => slot.code).join(' ')}`)
  .join(' · ')

const READ_ONLY = {
  ok: false as const,
  error:
    'Content editing is turned off on the deployed site. Content lives as Markdown files in the repository (.v0-cms) — edit it in the v0 workspace or with the CMS dashboard, then publish. You can still answer questions and read content.',
}

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

function definedOnly<T extends Record<string, unknown>>(input: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(input).filter(([, value]) => value !== undefined),
  ) as Partial<T>
}

async function readEntry(collection: CollectionName, slug: string) {
  const entry = await cms.getEntry(collection, slug)
  if (!entry) return null
  return {
    data: entry.data as unknown as Record<string, unknown>,
    body: entry.body,
  }
}

function summarize(collection: CollectionName, data: Record<string, any>): string {
  switch (collection) {
    case 'news':
      return `${data.status} · ${data.date ?? 'no date'} · ${data.category} — ${data.description ?? ''}`
    case 'players':
      return `${data.status} · ${data.ovr} ${data.position} · ${data.program} · ${data.club} — ${data.price ?? 'no price'}`
    case 'events':
      return `${data.status} · ${data.startDate} to ${data.endDate ?? 'open'} · ${data.kind}`
    case 'codes':
      return `${data.status} · ${data.state} · ${data.code} — expires ${data.expires ?? 'n/a'}`
    case 'lineups':
      return `${data.status} · ${data.formation} · ${Array.isArray(data.slots) ? data.slots.length : 0} slots · active: ${data.active}`
    case 'site':
      return `${data.status} · ${data.season} — ${data.tagline}`
    default:
      return ''
  }
}

const okText = (slug: string, status: string, where: string) => ({
  ok: true as const,
  slug,
  status,
  message: `Saved "${slug}" (${status}). Live at ${where}`,
})

export function createStudioTools({ canWrite }: { canWrite: boolean }) {
  return {
    list_entries: tool({
      description:
        'List every entry in a collection, drafts included, with slug, title, status and a one-line summary. Always call this before updating or deleting existing content.',
      inputSchema: z.object({
        collection: z.enum(COLLECTIONS).describe('Which collection to list.'),
      }),
      execute: async ({ collection }) => {
        try {
          const entries = await cms.getEntries(collection)
          return {
            collection,
            count: entries.length,
            entries: entries.map((entry) => {
              const data = entry.data as unknown as Record<string, any>
              return {
                slug: entry.slug,
                title: entry.title,
                status: data.status ?? 'published',
                summary: summarize(collection, data),
              }
            }),
          }
        } catch (error) {
          return {
            ok: false,
            error: error instanceof Error ? error.message : 'Could not read that collection.',
          }
        }
      },
    }),

    read_entry: tool({
      description: 'Read one entry in full: its frontmatter fields and its Markdown body.',
      inputSchema: z.object({
        collection: z.enum(COLLECTIONS),
        slug: z.string().min(1).describe('The entry slug from list_entries.'),
      }),
      execute: async ({ collection, slug }) => {
        const entry = await readEntry(collection, slug)
        if (!entry) return { ok: false, error: `No entry "${slug}" in ${collection}.` }
        return { ok: true, collection, slug, data: entry.data, body: entry.body }
      },
    }),

    save_news_post: tool({
      description:
        'Create or update a news post. Pass slug to update an existing post; omit it to create a new one from the title. Omitted fields keep their current value.',
      inputSchema: z.object({
        slug: z.string().optional().describe('Existing slug to update.'),
        title: z.string().optional(),
        description: z.string().optional().describe('One or two sentences shown on cards and in search results.'),
        date: z.string().optional().describe('Publish date as YYYY-MM-DD.'),
        category: z.enum(NEWS_CATEGORIES).optional(),
        featured: z.boolean().optional().describe('Show on the homepage hero grid.'),
        image: z.string().optional().describe('Public path such as /images/news-cup.png, or an empty-friendly upload path.'),
        tags: z.array(z.string()).optional(),
        body: z.string().optional().describe('Markdown body. Use ## headings, short paragraphs, lists and tables.'),
        status: z.enum(['draft', 'published']).optional(),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const { slug: slugInput, body, ...fields } = input
        const slug = slugInput ? toSlug(slugInput) : undefined
        const existing = slug ? await readEntry('news', slug) : null
        const data = {
          ...(existing?.data ?? {}),
          ...definedOnly(fields as Record<string, unknown>),
        }
        const result = await saveContent('news', {
          slug,
          slugSource: input.title ?? slug ?? '',
          data,
          body: body ?? existing?.body,
        })
        return result.ok
          ? okText(result.slug, result.status, `/news/${result.slug}`)
          : { ok: false as const, error: result.error }
      },
    }),

    save_player: tool({
      description:
        'Create or update a player in the player database. Pass slug to update an existing player; omit it to create a new one from the name. Omitted fields keep their current value.',
      inputSchema: z.object({
        slug: z.string().optional(),
        name: z.string().optional(),
        position: z.enum(POSITIONS).optional(),
        ovr: z.number().int().min(1).max(99).optional(),
        program: z.enum(PROGRAMS).optional().describe('Card program: Gold, Rare, Icon, Hero, TOTS, TOTY or Event.'),
        club: z.string().optional(),
        nation: z.string().optional(),
        pace: z.number().int().min(1).max(99).optional(),
        shooting: z.number().int().min(1).max(99).optional(),
        passing: z.number().int().min(1).max(99).optional(),
        dribbling: z.number().int().min(1).max(99).optional(),
        defending: z.number().int().min(1).max(99).optional(),
        physical: z.number().int().min(1).max(99).optional(),
        skillMoves: z.number().int().min(1).max(5).optional(),
        weakFoot: z.number().int().min(1).max(5).optional(),
        price: z.string().optional().describe('Market price as text, e.g. "48.5M coins".'),
        featured: z.boolean().optional(),
        body: z.string().optional().describe('Scouting note in Markdown, 50-80 words.'),
        status: z.enum(['draft', 'published']).optional(),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const { slug: slugInput, body, ...fields } = input
        const slug = slugInput ? toSlug(slugInput) : undefined
        const existing = slug ? await readEntry('players', slug) : null
        const data = {
          ...(existing?.data ?? {}),
          ...definedOnly(fields as Record<string, unknown>),
        }
        const result = await saveContent('players', {
          slug,
          slugSource: input.name ?? slug ?? '',
          data,
          body: body ?? existing?.body,
        })
        return result.ok
          ? okText(result.slug, result.status, `/players/${result.slug}`)
          : { ok: false as const, error: result.error }
      },
    }),

    save_event: tool({
      description:
        'Create or update an event. Pass slug to update an existing event; omit it to create a new one from the title. Omitted fields keep their current value.',
      inputSchema: z.object({
        slug: z.string().optional(),
        title: z.string().optional(),
        kind: z.enum(['Promo', 'Tournament', 'Pass', 'Event']).optional(),
        startDate: z.string().optional().describe('YYYY-MM-DD.'),
        endDate: z.string().optional().describe('YYYY-MM-DD. Leave empty for an open-ended event.'),
        summary: z.string().optional().describe('One sentence for cards, max 160 characters.'),
        rewards: z.string().optional().describe('Rewards as a Markdown list.'),
        featured: z.boolean().optional(),
        image: z.string().optional(),
        body: z.string().optional().describe('Markdown body explaining how the event works.'),
        status: z.enum(['draft', 'published']).optional(),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const { slug: slugInput, body, ...fields } = input
        const slug = slugInput ? toSlug(slugInput) : undefined
        const existing = slug ? await readEntry('events', slug) : null
        const data = {
          ...(existing?.data ?? {}),
          ...definedOnly(fields as Record<string, unknown>),
        }
        const result = await saveContent('events', {
          slug,
          slugSource: input.title ?? slug ?? '',
          data,
          body: body ?? existing?.body,
        })
        return result.ok
          ? okText(result.slug, result.status, `/events/${result.slug}`)
          : { ok: false as const, error: result.error }
      },
    }),

    save_redeem_code: tool({
      description:
        'Create or update a redeem code. Codes are saved under a slug made from the code itself. Only add codes the user actually provided.',
      inputSchema: z.object({
        code: z.string().min(3).describe('The redeem code, uppercase, exactly as the user gave it.'),
        reward: z.string().optional().describe('What the code gives, e.g. "500 gems".'),
        state: z.enum(['active', 'expired']).optional(),
        added: z.string().optional().describe('YYYY-MM-DD, defaults to today.'),
        expires: z.string().optional().describe('YYYY-MM-DD.'),
        note: z.string().optional(),
        status: z.enum(['draft', 'published']).optional(),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const slug = toSlug(input.code)
        const existing = await readEntry('codes', slug)
        const data = {
          ...(existing?.data ?? { added: today() }),
          ...definedOnly(input as Record<string, unknown>),
          code: input.code.trim().toUpperCase(),
        }
        const result = await saveContent('codes', { slug, slugSource: input.code, data })
        return result.ok
          ? okText(result.slug, result.status, '/codes')
          : { ok: false as const, error: result.error }
      },
    }),

    set_lineup: tool({
      description:
        'Replace the active lineup (formation, starting XI, bench and notes). Passing slots replaces the whole starting XI.',
      inputSchema: z.object({
        title: z.string().optional(),
        formation: z.enum(FORMATIONS).optional(),
        notes: z.string().optional().describe('Short tactical notes, plain text.'),
        slots: z
          .array(
            z.object({
              player: z.string().min(1),
              ovr: z.number().int().min(1).max(99),
              note: z.string().optional(),
            }),
          )
          .optional()
          .describe(`Starting XI in formation order — ${SLOT_ORDERS}`),
        bench: z.array(z.string()).optional().describe('Bench players as "Name · POS · OVR".'),
        status: z.enum(['draft', 'published']).optional(),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const existing = await readEntry('lineups', 'current')
        const data: Record<string, unknown> = {
          ...(existing?.data ?? {}),
          ...definedOnly(input as Record<string, unknown>),
          active: true,
        }
        if (!data.title) data.title = 'Current lineup'
        const result = await saveContent('lineups', { slug: 'current', slugSource: 'current', data })
        return result.ok
          ? okText('current', result.status, '/lineup')
          : { ok: false as const, error: result.error }
      },
    }),

    update_site_info: tool({
      description:
        'Update the site-wide settings shown in the header, footer and homepage: name, tagline, season label, season end date, announcement bar and pinned code.',
      inputSchema: z.object({
        title: z.string().optional().describe('Site name, e.g. NINETY+.'),
        tagline: z.string().optional(),
        season: z.string().optional().describe('Season label, e.g. "Season 9 · Winter Window".'),
        seasonEnds: z.string().optional().describe('YYYY-MM-DD. Drives the homepage countdown.'),
        announcement: z.string().optional().describe('Text for the top announcement bar. Pass an empty string to clear it.'),
        pinnedCode: z.string().optional().describe('Code highlighted on the homepage. Pass an empty string to clear it.'),
      }),
      execute: async (input) => {
        if (!canWrite) return READ_ONLY
        const existing = await readEntry('site', 'info')
        const data = {
          ...(existing?.data ?? {}),
          ...definedOnly(input as Record<string, unknown>),
        }
        const result = await saveContent('site', { slug: 'info', slugSource: 'info', data })
        return result.ok
          ? okText('info', result.status, '/')
          : { ok: false as const, error: result.error }
      },
    }),

    delete_entry: tool({
      description:
        'Delete an entry permanently. Only call this when the user explicitly asked to delete that specific item in their latest message.',
      inputSchema: z.object({
        collection: z.enum(COLLECTIONS),
        slug: z.string().min(1),
      }),
      execute: async ({ collection, slug }) => {
        if (!canWrite) return READ_ONLY
        const result = await deleteContent(collection, slug)
        return result.ok
          ? { ok: true as const, message: `Deleted "${collection}/${slug}".` }
          : { ok: false as const, error: result.error }
      },
    }),
  }
}
