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
