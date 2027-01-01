import {
  getActiveLineup,
  getCodes,
  getEvents,
  getNews,
  getPlayers,
  getSiteInfo,
} from '@/lib/cms'
import { formationSlots } from '@/lib/formations'
import { eventState, formatDate } from '@/lib/players'

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export async function buildSiteContext(): Promise<string> {
  const [site, codes, events, news, players, lineup] = await Promise.all([
    getSiteInfo(),
    getCodes(),
    getEvents(),
    getNews(),
    getPlayers(),
    getActiveLineup(),
  ])

  const activeCodes = codes.filter((code) => code.data.state === 'active')
  const expiredCodes = codes.filter((code) => code.data.state !== 'active')

  const lines: string[] = [
    `TODAY: ${today()}`,
    `SITE: ${site.name} — ${site.tagline}`,
    `SEASON: ${site.season}${site.seasonEnds ? ` (ends ${site.seasonEnds})` : ''}`,
    site.announcement ? `ANNOUNCEMENT BAR: ${site.announcement}` : '',
    site.pinnedCode ? `PINNED CODE: ${site.pinnedCode}` : '',
    '',
    'ACTIVE REDEEM CODES:',
    ...(activeCodes.length
      ? activeCodes.map(
          (code) =>
            `- ${code.data.code} — ${code.data.reward} — expires ${formatDate(code.data.expires) || 'unknown'}${code.data.note ? ` (${code.data.note})` : ''}`,
        )
      : ['- none']),
    expiredCodes.length
      ? `EXPIRED CODES: ${expiredCodes.map((code) => code.data.code).join(', ')}`
      : '',
    '',
    'EVENTS:',
    ...events.map((event) => {
      const state = eventState(event.data.startDate, event.data.endDate)
      return `- ${event.data.title} (${event.data.kind}) — ${event.data.startDate} to ${event.data.endDate ?? 'open'} — ${state.toUpperCase()} — ${event.data.summary}`
    }),
    '',
    'NEWS:',
    ...news.map(
      (post) =>
        `- [${post.data.date}] ${post.title} (${post.data.category}) — ${post.data.description ?? ''} — /news/${post.slug}`,
    ),
    '',
    'PLAYERS (ovr, position, program, club, nation, PAC/SHO/PAS/DRI/DEF/PHY, skill moves, weak foot, price):',
    ...players.map(
      (player) =>
        `- ${player.data.name} — ${player.data.ovr} ${player.data.position}, ${player.data.program}, ${player.data.club}, ${player.data.nation} — ${player.data.pace}/${player.data.shooting}/${player.data.passing}/${player.data.dribbling}/${player.data.defending}/${player.data.physical} — SM${player.data.skillMoves} WF${player.data.weakFoot}${player.data.price ? ` — ${player.data.price}` : ''}`,
    ),
    '',
  ]

  if (lineup) {
    const slots = formationSlots(lineup.data.formation)
    lines.push(
      `CURRENT LINEUP: ${lineup.title} — ${lineup.data.formation}`,
      lineup.data.slots
        .map((slot, index) => `${slots[index]?.code ?? `#${index + 1}`} ${slot.player} ${slot.ovr}`)
        .join(', '),
      lineup.data.bench.length ? `BENCH: ${lineup.data.bench.join(', ')}` : '',
      lineup.data.notes ? `NOTES: ${lineup.data.notes}` : '',
    )
  }

  return lines.filter((line) => line !== undefined).join('\n')
}

export async function buildStudioSnapshot(): Promise<string> {
  const [site, news, players, events, codes, lineup] = await Promise.all([
    getSiteInfo(),
    getNews(),
    getPlayers(),
    getEvents(),
    getCodes(),
    getActiveLineup(),
  ])

  const liveEvents = events.filter((event) => eventState(event.data.startDate, event.data.endDate) !== 'ended')

  return [
    `TODAY: ${today()}`,
    `SITE: ${site.name} — ${site.season} — season ends ${site.seasonEnds ?? 'not set'}`,
    `TOTALS: ${news.length} news posts, ${players.length} players, ${events.length} events, ${codes.length} redeem codes, ${lineup ? 1 : 0} lineup`,
    `LIVE OR UPCOMING EVENTS: ${liveEvents.map((event) => `${event.data.title} (${event.slug})`).join(', ') || 'none'}`,
    `ACTIVE CODES: ${codes
      .filter((code) => code.data.state === 'active')
      .map((code) => `${code.data.code} (expires ${code.data.expires ?? 'n/a'})`)
      .join(', ') || 'none'}`,
    `CURRENT LINEUP: ${lineup ? `${lineup.title} — ${lineup.data.formation} — ${lineup.data.slots.length} slots` : 'none'}`,
  ].join('\n')
}

export function buildPublicSystemPrompt(context: string): string {
  return `You are the desk assistant on NINETY+, an independent FC Mobile fan site. You answer questions about the site's own content: player ratings, news, ongoing events, redeem codes and the owner's current lineup.

Rules:
- Answer ONLY from the SITE CONTEXT below. If the answer is not in it, say so in one short sentence and point to the nearest page (/players, /news, /events, /codes, /lineup).
- Lead with the answer. Keep replies under 90 words unless the user asks for detail. Use short bullets when listing more than one item.
- Quote redeem codes exactly as written and always mention their expiry date.
- Never invent ratings, codes, dates or events. You are read-only: you cannot edit the site.
- Plain text only: no markdown headings, no tables, no emojis.
- Refer to the game as FC Mobile.

SITE CONTEXT
${context}`
}

export function buildStudioSystemPrompt(snapshot: string): string {
  return `You are the editor-in-chief of NINETY+, an independent FC Mobile fan site. You manage its content through tools: news posts, the player database, events, redeem codes, the current lineup and site info.

Voice: concise, confident, data-first. Football in UK English (never "soccer"). No hype words, no emojis, no clickbait.

Working rules:
- Before updating or deleting existing content, call list_entries to get the real slug. Never guess slugs.
- Saving tools replace only the fields you pass; omit a field to keep its current value. Read an entry first if you are unsure what it contains.
- New entries publish immediately unless you pass status "draft". Use draft when the user is still deciding.
- Never invent redeem codes, dates or rewards. Only record what the user gives you; if a code or date is missing, ask for it.
- News bodies: Markdown, 150-250 words, at least two "##" sections, at least one list or table, concrete numbers where the user gave them.
- Player notes: 50-80 words of Markdown with one clear usage tip.
- Call delete_entry only when the user's latest message explicitly asks to delete that item.
- After saving, reply in one or two sentences: what changed, the slug, and which page shows it. Never paste a full body back.
- If a tool returns an error, read it, fix the input and try once more; then tell the user what is blocking you.

CURRENT STATE
${snapshot}`
}
