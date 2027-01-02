import { NextResponse } from 'next/server'
import { neon } from '@neondatabase/serverless'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type ImportRecord = {
  slug: string
  title: string
  data: Record<string, unknown>
  sort_order: number
}

let importSql: ReturnType<typeof neon> | null = null

function getImportSql() {
  const url = process.env.FCM_IMPORT_DATABASE_URL
  if (!url) return null
  if (!importSql) importSql = neon(url)
  return importSql
}

function isAuthorized(request: Request): boolean {
  const expected = process.env.FCM_IMPORT_TOKEN
  const provided = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  return Boolean(expected && provided && provided === expected)
}

function validRecord(value: unknown): value is ImportRecord {
  if (!value || typeof value !== 'object') return false
  const row = value as Record<string, unknown>
  const data = row.data as Record<string, unknown> | undefined
  return typeof row.slug === 'string' &&
    /^fcm-[a-z0-9-]{4,100}$/.test(row.slug) &&
    typeof row.title === 'string' && row.title.trim().length > 0 &&
    Number.isSafeInteger(row.sort_order) &&
    Boolean(data) &&
    data?.edition === 'FC Mobile 27' &&
    data?.status === 'published' &&
    data?.gender === "Men's Football" &&
    Number.isSafeInteger(data?.cardId) &&
    Number.isSafeInteger(data?.ovr) &&
    Number(data?.ovr) >= 1 && Number(data?.ovr) <= 150
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }

  const sql = getImportSql()
  if (!sql) {
    return NextResponse.json({ error: 'The isolated import database is not configured.' }, { status: 503 })
  }

  try {
    const body = await request.json() as { action?: string; records?: unknown[] }
    if (body.action === 'clear') {
      const deleted = await sql`
        DELETE FROM public.content_entries
        WHERE collection = 'players'
        RETURNING slug
      ` as unknown as Array<{ slug: string }>
      return NextResponse.json({ deleted: deleted.length })
    }

    if (body.action !== 'batch' || !Array.isArray(body.records) ||
      body.records.length < 1 || body.records.length > 100 ||
      !body.records.every(validRecord)) {
      return NextResponse.json({ error: 'Invalid import batch.' }, { status: 400 })
    }

    const payload = JSON.stringify(body.records)
    const inserted = await sql`
      INSERT INTO public.content_entries
        (collection, slug, title, data, body, published, sort_order)
      SELECT
        'players',
        incoming.slug,
        incoming.title,
        incoming.data,
        NULL,
        true,
        incoming.sort_order
      FROM jsonb_to_recordset(${payload}::jsonb)
        AS incoming(slug text, title text, data jsonb, sort_order integer)
      ON CONFLICT (collection, slug) DO UPDATE SET
        title = EXCLUDED.title,
        data = EXCLUDED.data,
        body = EXCLUDED.body,
        published = EXCLUDED.published,
        sort_order = EXCLUDED.sort_order,
        updated_at = now()
      RETURNING slug
    ` as unknown as Array<{ slug: string }>
    return NextResponse.json({ upserted: inserted.length })
  } catch (error) {
    console.error('[ninety-plus] FC Mobile catalogue import failed:', error)
    return NextResponse.json({ error: 'Catalogue batch was not imported.' }, { status: 500 })
  }
}
