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

type PromotionRow = {
  slug: string
  title: string
  data: Record<string, unknown>
  body: string | null
  published: boolean
  sort_order: number
}

let stagingSql: ReturnType<typeof neon> | null = null
let productionSql: ReturnType<typeof neon> | null = null

function getStagingSql() {
  const url = process.env.FCM_IMPORT_DATABASE_URL
  if (!url) return null
  if (!stagingSql) stagingSql = neon(url)
  return stagingSql
}

function getProductionSql() {
  const url = process.env.FCM_IMPORT_PROD_DATABASE_URL
  if (!url) return null
  if (!productionSql) productionSql = neon(url)
  return productionSql
}

function validRecord(value: unknown): value is ImportRecord {
  if (!value || typeof value !== 'object') return false
  const row = value as Record<string, unknown>
  const data = row.data as Record<string, unknown> | undefined
  return typeof row.slug === 'string' &&
    /^fcm-\d{4,12}$/.test(row.slug) &&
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
  const staging = getStagingSql()
  if (!staging) {
    return NextResponse.json({ error: 'The isolated staging database is not configured.' }, { status: 503 })
  }

  try {
    const body = await request.json() as {
      action?: string
      records?: unknown[]
      offset?: number
      limit?: number
    }

    if (body.action === 'promote') {
      const target = getProductionSql()
      if (!target) {
        return NextResponse.json({ error: 'The production promotion target is not configured.' }, { status: 503 })
      }

      const offset = Number(body.offset ?? 0)
      const limit = Number(body.limit ?? 100)
      if (!Number.isSafeInteger(offset) || offset < 0 ||
        !Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
        return NextResponse.json({ error: 'Invalid promotion batch range.' }, { status: 400 })
      }

      const sourceRows = await staging`
        SELECT slug, title, data, body, published, sort_order
        FROM public.content_entries
        WHERE collection = 'players'
          AND published = true
          AND data->>'status' = 'published'
          AND data->>'edition' = 'FC Mobile 27'
          AND data->>'gender' = 'Men''s Football'
        ORDER BY slug ASC
        LIMIT ${limit} OFFSET ${offset}
      ` as unknown as PromotionRow[]

      if (sourceRows.length === 0) {
        return NextResponse.json({ offset, read: 0, upserted: 0, complete: true })
      }

      const payload = JSON.stringify(sourceRows)
      const promoted = await target`
        INSERT INTO public.content_entries
          (collection, slug, title, data, body, published, sort_order)
        SELECT
          'players',
          incoming.slug,
          incoming.title,
          incoming.data,
          incoming.body,
          true,
          incoming.sort_order
        FROM jsonb_to_recordset(${payload}::jsonb)
          AS incoming(slug text, title text, data jsonb, body text, published boolean, sort_order integer)
        ON CONFLICT (collection, slug) DO UPDATE SET
          title = EXCLUDED.title,
          data = EXCLUDED.data,
          body = EXCLUDED.body,
          published = EXCLUDED.published,
          sort_order = EXCLUDED.sort_order,
          updated_at = now()
        RETURNING slug
      ` as unknown as Array<{ slug: string }>

      return NextResponse.json({
        offset,
        read: sourceRows.length,
        upserted: promoted.length,
        complete: sourceRows.length < limit,
      }, { headers: { 'Cache-Control': 'no-store' } })
    }

    if (body.action !== 'batch' || !Array.isArray(body.records) ||
      body.records.length < 1 || body.records.length > 100 ||
      !body.records.every(validRecord)) {
      return NextResponse.json({ error: 'Invalid import batch.' }, { status: 400 })
    }

    const payload = JSON.stringify(body.records)
    const inserted = await staging`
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

    return NextResponse.json({ upserted: inserted.length }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('[ninety-plus] FC Mobile catalogue operation failed:', error)
    return NextResponse.json({ error: 'Catalogue operation failed.' }, { status: 500 })
  }
}
