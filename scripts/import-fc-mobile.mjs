#!/usr/bin/env node
/**
 * Full FC Mobile 27 card catalogue import from RenderZ's public SvelteKit listing data.
 *
 * The listing is paginated at /players/__data.json?page=N (24 cards per page).
 * This script keeps one row per RenderZ assetId so different cards for the same
 * footballer remain separate records. It stores image URLs, never image binaries.
 *
 * Required environment for writes:
 *   FCM_IMPORT_URL    Preview origin for the protected staging import route
 *
 * Run from the repository root:
 *   node scripts/import-fc-mobile.mjs --dry-run
 *   node scripts/import-fc-mobile.mjs --import
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const ORIGIN = 'https://renderz.app'
const PAGE_SIZE = 24
const MAX_PAGES = 2_000
const FETCH_TIMEOUT_MS = 20_000
const requestedStartPage = Number(process.argv.find((arg) => arg.startsWith('--start-page='))?.split('=')[1])
const START_PAGE = Number.isSafeInteger(requestedStartPage) && requestedStartPage > 0 ? Math.min(requestedStartPage, MAX_PAGES) : 1
const requestedPages = Number(process.argv.find((arg) => arg.startsWith('--pages='))?.split('=')[1])
const PAGE_LIMIT = Number.isSafeInteger(requestedPages) && requestedPages > 0 ? Math.min(requestedPages, MAX_PAGES) : MAX_PAGES
const REQUEST_INTERVAL_MS = 1_050
const BATCH_SIZE = 80
const SNAPSHOT_DATE = new Date().toISOString().slice(0, 10)
const args = new Set(process.argv.slice(2))
const dryRun = args.has('--dry-run')
const doImport = args.has('--import')
const allowPartial = args.has('--allow-partial')

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hydratePacked(values) {
  const hydrate = (index) => {
    if (!Number.isInteger(index) || index < 0 || index >= values.length) return undefined
    return revive(values[index])
  }
  const revive = (value) => {
    if (value === null || typeof value !== 'object') return value
    if (Array.isArray(value)) return value.map((item) => typeof item === 'number' ? hydrate(item) : revive(item))
    const out = {}
    for (const [key, item] of Object.entries(value)) out[key] = typeof item === 'number' ? hydrate(item) : revive(item)
    return out
  }
  return hydrate(0)
}

function extractListingPage(payload) {
  for (const node of payload.nodes ?? []) {
    if (!isRecord(node) || !Array.isArray(node.data)) continue
    const value = hydratePacked(node.data)
    if (isRecord(value) && Array.isArray(value.players) &&
      Number.isInteger(value.listPage) && Number.isInteger(value.pageSize)) {
      return value
    }
  }
  throw new Error('RenderZ page did not contain the expected players listing node.')
}

function cleanName(value) {
  if (typeof value !== 'string') return ''
  return value.trim()
}

function displayEntity(entity, kind) {
  if (!isRecord(entity)) return `${kind} not listed`
  const name = cleanName(entity.name)
  if (name && !/^(TeamName_|NationName_|LeagueName_)/i.test(name)) return name
  return entity.id ? `${kind} #${entity.id}` : `${kind} not listed`
}

function slugPart(value) {
  return cleanName(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)
}

function programCategory(source, tags) {
  const value = `${source ?? ''} ${tags ?? ''}`.toUpperCase()
  if (value.includes('PROGRAM_ICONS') || /\bICONS?\b/.test(value)) return 'Icon'
  if (value.includes('PROGRAM_HERO') || /\bHEROES?\b/.test(value)) return 'Hero'
  if (value.includes('TOTY')) return 'TOTY'
  if (value.includes('TOTS')) return 'TOTS'
  if (value.includes('GOLD')) return 'Gold'
  if (value.includes('SILVER') || value.includes('BASE')) return 'Base'
  if (value.includes('RARE')) return 'Rare'
  return 'Event'
}

const EVENT_LABELS = {
  WW27: 'Winter Wonders 27',
  RIVALS27: 'Rivals 27',
  SHAPESHIFTERS27: 'Shapeshifters 27',
  UCL27: 'UEFA Champions League 27',
  TOTY27: 'Team of the Year 27',
  TOTS27: 'Team of the Season 27',
  ICONS10: 'Icons',
  HEROES10: 'Heroes',
}

function programLabel(source, tags) {
  const parts = typeof tags === 'string' ? tags.split(',').map((x) => x.trim()).filter(Boolean) : []
  const eventTag = parts.find((tag) => EVENT_LABELS[tag] || /\d{2}$/.test(tag) && !/^(BASEOVR|PHASE)/i.test(tag))
  const category = String(source ?? '').replace(/^PROGRAM_/i, '').replaceAll('_', ' ').trim()
  return {
    eventTag: eventTag ?? '',
    programName: EVENT_LABELS[eventTag] ?? (eventTag ? eventTag.replace(/(\d{2})$/, ' $1').replaceAll('_', ' ') : category || 'Event'),
    programCode: String(source ?? ''),
  }
}

function priceLabel(priceData) {
  if (!isRecord(priceData)) return undefined
  const entry = priceData['0'] ?? priceData['1'] ?? Object.values(priceData)[0]
  const amount = isRecord(entry) ? Number(entry.basePrice) : NaN
  if (!Number.isFinite(amount) || amount <= 0) return undefined
  if (amount >= 1e9) return `${(amount / 1e9).toFixed(1).replace(/\.0$/, '')}B`
  if (amount >= 1e6) return `${(amount / 1e6).toFixed(1).replace(/\.0$/, '')}M`
  return amount.toLocaleString('en-US')
}

function toImportRecord(raw) {
  if (!isRecord(raw)) return null
  const cardId = Number(raw.assetId)
  const playerId = Number(raw.playerId)
  const ovr = Number(raw.rating)
  const position = cleanName(raw.position || raw.cardMetaPosition)
  if (!Number.isSafeInteger(cardId) || cardId <= 0 ||
    !Number.isSafeInteger(playerId) || playerId <= 0 ||
    !Number.isSafeInteger(ovr) || ovr <= 0 || !position) return null

  const first = cleanName(raw.firstName)
  const last = cleanName(raw.lastName)
  const name = cleanName(raw.cardName) || [first, last].filter(Boolean).join(' ') || cleanName(raw.commonName)
  if (!name) return null

  const images = isRecord(raw.images) ? raw.images : {}
  const avg = position === 'GK' && isRecord(raw.avgGkStats) ? raw.avgGkStats : (isRecord(raw.avgStats) ? raw.avgStats : {})
  const tags = typeof raw.tags === 'string' ? raw.tags.split(',').map((x) => x.trim()).filter(Boolean) : []
  const source = cleanName(raw.source)
  const programme = programLabel(source, tags)
  const category = programCategory(source, raw.tags)
  const face = [avg.avg1, avg.avg2, avg.avg3, avg.avg4, avg.avg5, avg.avg6].map((v) => Number(v))
  if (face.some((v) => !Number.isFinite(v) || v <= 0 || v > 200)) return null

  const cardSlug = slugPart(name) || 'player'
  const cardImages = {}
  for (const [key, value] of Object.entries(images)) {
    if (typeof value === 'string' && value.startsWith('https://')) cardImages[key] = value
  }

  const playerRender = cleanName(images.playerCardImage)
  const background = cleanName(images.playerCardBackground)
  const data = {
    name,
    firstName: first,
    lastName: last,
    cardId,
    playerId,
    position,
    ovr,
    program: category,
    programName: programme.programName,
    programCode: programme.programCode,
    eventTag: programme.eventTag,
    club: displayEntity(raw.club, 'Club'),
    clubId: isRecord(raw.club) ? Number(raw.club.id) || null : null,
    nation: displayEntity(raw.nation, 'Nation'),
    nationId: isRecord(raw.nation) ? Number(raw.nation.id) || null : null,
    league: displayEntity(raw.league, 'League'),
    leagueId: isRecord(raw.league) ? Number(raw.league.id) || null : null,
    gender: "Men's Football",
    edition: 'FC Mobile 27',
    status: 'published',
    pace: face[0],
    shooting: face[1],
    passing: face[2],
    dribbling: face[3],
    defending: face[4],
    physical: face[5],
    skillMoves: Math.max(1, Math.min(5, Number(raw.skillMovesLevel) || 3)),
    weakFoot: Math.max(1, Math.min(5, Number(raw.weakFoot) || 3)),
    preferredFoot: Number(raw.foot) === 1 ? 'Right' : Number(raw.foot) === 2 ? 'Left' : undefined,
    alternatePositions: Array.isArray(raw.potentialPositions)
      ? raw.potentialPositions.filter((value) => typeof value === 'string' && value.trim() && value !== position)
      : [],
    heightCm: Number.isFinite(Number(raw.height)) ? Number(raw.height) : null,
    weightKg: Number.isFinite(Number(raw.weight)) ? Number(raw.weight) : null,
    birthdate: cleanName(raw.birthday) || null,
    attributes: isRecord(raw.stats)
      ? Object.fromEntries(Object.entries(raw.stats).filter(([, value]) => typeof value === 'number' && Number.isFinite(value)))
      : {},
    playstyles: Array.isArray(raw.playStyles)
      ? raw.playStyles.map((style) => isRecord(style) ? cleanName(style.resolvedName || style.name || style.titleKey) : '').filter(Boolean)
      : [],
    playstyleDetails: Array.isArray(raw.playStyles) ? raw.playStyles.filter(isRecord) : [],
    traits: Array.isArray(raw.traits)
      ? raw.traits.map((trait) => isRecord(trait) ? cleanName(trait.resolvedName || trait.name || trait.title) : '').filter(Boolean)
      : [],
    traitDetails: Array.isArray(raw.traits) ? raw.traits.filter(isRecord) : [],
    cardImages,
    cardImageUrl: playerRender || undefined,
    cardBackgroundUrl: background || undefined,
    portraitUrl: playerRender || undefined,
    portraitSource: 'RenderZ FC Mobile CDN',
    renderzUrl: `${ORIGIN}/player/${cardId}-${cardSlug}`,
    cardTags: tags,
    auctionable: typeof raw.auctionable === 'boolean' ? raw.auctionable : undefined,
    workRateAtt: Number.isFinite(Number(raw.workRateAtt)) ? Number(raw.workRateAtt) : undefined,
    workRateDef: Number.isFinite(Number(raw.workRateDef)) ? Number(raw.workRateDef) : undefined,
    totalStats: isRecord(raw.stats) ? Number(raw.stats.total) || undefined : undefined,
    metaRating: isRecord(raw.metaData) ? Number(raw.metaData.metaRating) || undefined : undefined,
    price: priceLabel(raw.priceData),
    snapshotDate: SNAPSHOT_DATE,
  }

  return {
    // Card ID, not footballer ID or name, is the stable FC Mobile card identity.
    // This deliberately matches the existing fcm-${cardId} rows and upserts them.
    slug: `fcm-${cardId}`,
    title: name,
    data,
    sort_order: -(ovr * 100_000) + cardId,
  }
}

async function fetchListingPage(page) {
  const url = `${ORIGIN}/players/__data.json?page=${page}`
  let lastError
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'Accept-Language': 'en-US,en;q=0.9',
          Referer: `${ORIGIN}/players`,
          'User-Agent': 'Mozilla/5.0 (compatible; NINETYplusCatalog/1.0; +https://renderz.app/players)',
        },
        cache: 'no-store',
        signal: controller.signal,
      })
      if (response.status === 429 || response.status >= 500) {
        const retryAfter = Number(response.headers.get('retry-after'))
        const waitMs = Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000 + 1500
          : Math.min(60_000, attempt * 5_000)
        lastError = new Error(`RenderZ returned HTTP ${response.status} for page ${page}`)
        console.warn(`Retryable RenderZ response on page ${page} (attempt ${attempt}/6): ${response.status}; waiting ${Math.round(waitMs / 1000)}s`)
        await new Promise((resolve) => setTimeout(resolve, waitMs))
        continue
      }
      if (!response.ok) {
        throw new Error(`RenderZ returned non-retryable HTTP ${response.status} for page ${page}`)
      }
      return extractListingPage(await response.json())
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      if (message.includes('non-retryable HTTP')) throw error
      lastError = error instanceof Error ? error : new Error(message)
      const waitMs = Math.min(30_000, attempt * 3_000)
      console.warn(`RenderZ fetch error on page ${page} (attempt ${attempt}/6): ${message}; retrying in ${Math.round(waitMs / 1000)}s`)
      if (attempt < 6) await new Promise((resolve) => setTimeout(resolve, waitMs))
    } finally {
      clearTimeout(timeout)
    }
  }
  throw lastError ?? new Error(`Could not fetch RenderZ page ${page}`)
}

async function importBatch(endpoint, records) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'batch', records }),
  })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(`Import endpoint returned HTTP ${response.status}: ${message.slice(0, 500)}`)
  }
  return response.json()
}

async function main() {
  if (!dryRun && !doImport) throw new Error('Choose --dry-run or --import.')
  const endpoint = (process.env.FCM_IMPORT_URL || '').replace(/\/$/, '') + '/api/internal/catalog-import'
  if (doImport && !endpoint.startsWith('https://')) {
    throw new Error('FCM_IMPORT_URL must be an HTTPS origin for --import.')
  }

  let lastRequestAt = 0
  const seen = new Map()
  const uniqueIds = new Set()
  const distribution = {}
  const imageStats = { cardImage: 0, background: 0, both: 0, missingCardImage: 0, missingBackground: 0 }
  let pageCount = 0
  let listed = 0
  let maxOvr = 0
  let minOvr = 999
  let hasMore = true
  let batch = []
  let upserted = 0

  for (let page = START_PAGE; page <= PAGE_LIMIT && hasMore; page += 1) {
    const waitMs = Math.max(0, REQUEST_INTERVAL_MS - (Date.now() - lastRequestAt))
    if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs))
    const started = Date.now()
    const listing = await fetchListingPage(page)
    lastRequestAt = Date.now()

    // RenderZ currently clamps page requests beyond its public listing cap to the
    // last available page while still returning hasMore=true. Never reprocess that
    // same final page forever: stop when the returned page number does not advance.
    if (listing.listPage !== page) {
      console.log(`RenderZ page ${page} resolved to ${listing.listPage}; reached the public listing boundary.`)
      hasMore = false
      break
    }

    pageCount += 1
    listed += listing.players.length
    hasMore = Boolean(listing.hasMore)

    for (const raw of listing.players) {
      const record = toImportRecord(raw)
      if (!record) continue
      const cardId = record.data.cardId
      const previous = seen.get(cardId)
      if (uniqueIds.has(cardId)) {
        // Duplicate rows on a listing page represent the same card ID.
        // Reconcile while buffered; skip the ID if it was already imported.
        if (!previous) continue
        const oldImages = Object.keys(previous.data.cardImages ?? {}).length
        const newImages = Object.keys(record.data.cardImages ?? {}).length
        if (newImages > oldImages || (!previous.data.price && record.data.price)) {
          seen.set(cardId, record)
        }
        continue
      }
      uniqueIds.add(cardId)
      seen.set(cardId, record)
      distribution[record.data.ovr] = (distribution[record.data.ovr] ?? 0) + 1
      if (record.data.cardImageUrl) imageStats.cardImage += 1
      else imageStats.missingCardImage += 1
      if (record.data.cardBackgroundUrl) imageStats.background += 1
      else imageStats.missingBackground += 1
      if (record.data.cardImageUrl && record.data.cardBackgroundUrl) imageStats.both += 1
      maxOvr = Math.max(maxOvr, record.data.ovr)
      minOvr = Math.min(minOvr, record.data.ovr)
    }

    if (page % 10 === 0 || !hasMore) {
      console.log(`pages=${pageCount} listed=${listed} uniqueCards=${uniqueIds.size} OVR=${maxOvr}.. ${minOvr} hasMore=${hasMore} fetchMs=${Date.now() - started}`)
    }

    if (doImport && seen.size >= BATCH_SIZE) {
      const all = [...seen.values()]
      while (all.length >= BATCH_SIZE) {
        batch = all.splice(0, BATCH_SIZE)
        const result = await importBatch(endpoint, batch)
        upserted += Number(result.upserted ?? 0)
        for (const record of batch) seen.delete(record.data.cardId)
      }
    }
  }

  const remaining = [...seen.values()]
  if (doImport && remaining.length) {
    for (let index = 0; index < remaining.length; index += BATCH_SIZE) {
      const chunk = remaining.slice(index, index + BATCH_SIZE)
      const result = await importBatch(endpoint, chunk)
      upserted += Number(result.upserted ?? 0)
    }
  }

  if (hasMore && doImport && !allowPartial) {
    throw new Error(`Reached PAGE_LIMIT=${PAGE_LIMIT}; records fetched so far were committed, but the catalogue is not complete.`)
  }

  const records = doImport ? [] : [...seen.values()]

  await mkdir(join(process.cwd(), 'artifacts'), { recursive: true })
  await writeFile(
    join(process.cwd(), 'artifacts', 'fc-mobile-import-report.json'),
    JSON.stringify({
      snapshotDate: SNAPSHOT_DATE,
      pagesFetched: pageCount,
      listingRows: listed,
      uniqueCardIds: uniqueIds.size,
      maxOvr,
      minOvr: minOvr === 999 ? null : minOvr,
      upserted,
      ovrDistribution: distribution,
      imageCoverage: imageStats,
      complete: !hasMore,
      startPage: START_PAGE,
      pageLimit: PAGE_LIMIT,
    }, null, 2),
  )
  console.log(JSON.stringify({
    pagesFetched: pageCount,
    listingRows: listed,
    uniqueCards: uniqueIds.size,
    maxOvr,
    minOvr: minOvr === 999 ? null : minOvr,
    upserted,
    complete: !hasMore,
  }, null, 2))
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
