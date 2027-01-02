import 'server-only'

import { neon } from '@neondatabase/serverless'

type ContentRow = {
  slug: string
  title: string
  data: Record<string, unknown>
  body: string | null
}

let sqlClient: ReturnType<typeof neon> | null = null

function getSqlClient() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) return null
  if (!sqlClient) sqlClient = neon(connectionString)
  return sqlClient
}

/** null = Neon unavailable; [] = collection exists but has no published records. */
export async function getNeonCollection(collection: string): Promise<ContentRow[] | null> {
  const sql = getSqlClient()
  if (!sql) return null

  try {
    const rows = (await sql`
      SELECT slug, title, data, body
      FROM public.content_entries
      WHERE collection = ${collection} AND published = true
      ORDER BY sort_order ASC, updated_at DESC
    `) as unknown as Array<Record<string, unknown>>

    return rows.map((row) => ({
      slug: String(row.slug),
      title: String(row.title),
      data: row.data as Record<string, unknown>,
      body: typeof row.body === 'string' ? row.body : null,
    }))
  } catch (error) {
    console.error('[ninety-plus] Neon collection read failed:', collection, error)
    return null
  }
}

export async function getNeonEntry(
  collection: string,
  slug: string,
): Promise<ContentRow | null | undefined> {
  const sql = getSqlClient()
  if (!sql) return undefined

  try {
    const rows = (await sql`
      SELECT slug, title, data, body
      FROM public.content_entries
      WHERE collection = ${collection}
        AND slug = ${slug}
        AND published = true
      LIMIT 1
    `) as unknown as Array<Record<string, unknown>>
    const row = rows[0]
    if (!row) return null

    return {
      slug: String(row.slug),
      title: String(row.title),
      data: row.data as Record<string, unknown>,
      body: typeof row.body === 'string' ? row.body : null,
    }
  } catch (error) {
    console.error('[ninety-plus] Neon entry read failed:', collection, slug, error)
    return undefined
  }
}

export async function checkNeonConnection(): Promise<boolean> {
  const sql = getSqlClient()
  if (!sql) return false
  try {
    await sql`SELECT 1 AS ok`
    return true
  } catch (error) {
    console.error('[ninety-plus] Neon health check failed:', error)
    return false
  }
}

export type NeonPlayerFilters = {
  page?: number
  pageSize?: number
  search?: string
  positionGroup?: string
  minOvr?: number
  program?: string
  sort?: string
}

export async function getNeonPlayersPage(filters: NeonPlayerFilters = {}): Promise<{ items: ContentRow[]; total: number } | null> {
  const sql = getSqlClient()
  if (!sql) return null

  const page = Math.max(1, Math.floor(filters.page ?? 1))
  const pageSize = Math.min(48, Math.max(1, Math.floor(filters.pageSize ?? 48)))
  const offset = (page - 1) * pageSize
  const searchText = (filters.search ?? '').trim().toLowerCase()
  const search = `%${searchText}%`
  const positionGroup = filters.positionGroup ?? 'All'
  const minOvr = Math.max(0, Math.min(150, Math.floor(filters.minOvr ?? 0)))
  const program = (filters.program ?? '').trim().toLowerCase()
  const sort = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'].includes(filters.sort ?? '')
    ? filters.sort!
    : 'ovr'

  try {
    const rows = (await sql`
      SELECT slug, title, data, body, COUNT(*) OVER() AS total_count
      FROM public.content_entries
      WHERE collection = 'players'
        AND published = true
        AND data->>'status' = 'published'
        AND data->>'edition' = 'FC Mobile 27'
        AND coalesce(data->>'gender', 'Men''s Football') <> 'Women''s Football'
        AND (
          ${searchText} = ''
          OR lower(concat_ws(' ', title, slug, data->>'club', data->>'league', data->>'nation',
            data->>'position', data->>'program', data->>'programName', data->>'cardId')) LIKE ${search}
        )
        AND (
          ${positionGroup} = 'All'
          OR (${positionGroup} = 'Attack' AND data->>'position' IN ('ST', 'CF', 'LF', 'RF', 'LW', 'RW'))
          OR (${positionGroup} = 'Midfield' AND data->>'position' IN ('CAM', 'CM', 'CDM', 'LM', 'RM'))
          OR (${positionGroup} = 'Defence' AND data->>'position' IN ('LB', 'CB', 'RB', 'LWB', 'RWB'))
          OR (${positionGroup} = 'Keeper' AND data->>'position' = 'GK')
        )
        AND (
          ${minOvr} = 0
          OR NULLIF(data->>'ovr', '')::integer >= ${minOvr}
        )
        AND (
          ${program} = ''
          OR lower(coalesce(data->>'programName', data->>'program', '')) LIKE ${`%${program}%`}
        )
      ORDER BY
        CASE WHEN ${sort} = 'ovr' THEN NULLIF(data->>'ovr', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'pace' THEN NULLIF(data->>'pace', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'shooting' THEN NULLIF(data->>'shooting', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'passing' THEN NULLIF(data->>'passing', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'dribbling' THEN NULLIF(data->>'dribbling', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'defending' THEN NULLIF(data->>'defending', '')::integer END DESC NULLS LAST,
        CASE WHEN ${sort} = 'physical' THEN NULLIF(data->>'physical', '')::integer END DESC NULLS LAST,
        NULLIF(data->>'ovr', '')::integer DESC,
        title ASC,
        slug ASC
      LIMIT ${pageSize} OFFSET ${offset}
    `) as unknown as Array<Record<string, unknown>>

    const total = rows.length ? Number(rows[0].total_count ?? 0) : 0
    return {
      items: rows.map((row) => ({
        slug: String(row.slug),
        title: String(row.title),
        data: row.data as Record<string, unknown>,
        body: typeof row.body === 'string' ? row.body : null,
      })),
      total,
    }
  } catch (error) {
    console.error('[ninety-plus] Neon player search failed:', error)
    return null
  }
}

export async function getNeonPlayersCount(): Promise<number | null> {
  const sql = getSqlClient()
  if (!sql) return null
  try {
    const rows = (await sql`
      SELECT count(*)::integer AS total
      FROM public.content_entries
      WHERE collection = 'players'
        AND published = true
        AND data->>'status' = 'published'
        AND data->>'edition' = 'FC Mobile 27'
        AND coalesce(data->>'gender', 'Men''s Football') <> 'Women''s Football'
    `) as unknown as Array<{ total: number }>
    return Number(rows[0]?.total ?? 0)
  } catch (error) {
    console.error('[ninety-plus] Neon player count failed:', error)
    return null
  }
}
