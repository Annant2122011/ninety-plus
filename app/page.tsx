import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronRight, CircleDot, ShieldCheck, Users } from 'lucide-react'
import { HeadlineTicker } from '@/components/home/headline-ticker'
import { Hero } from '@/components/home/hero'
import { NextUpPanel } from '@/components/home/next-up-panel'
import { CopyCode } from '@/components/copy-code'
import { NewsCard } from '@/components/news-card'
import { Pitch } from '@/components/pitch'
import { PlayerCard } from '@/components/player-card'
import { SectionHeading } from '@/components/section-heading'
import { StatusPill } from '@/components/status-pill'
import { getActiveLineup, getCodes, getEvents, getNews, getPlayers, getSiteInfo } from '@/lib/cms'
import { eventState, formatShortDate, toPlayerCard } from '@/lib/players'

export default async function HomePage() {
  const [site, news, players, events, codes, lineup] = await Promise.all([
    getSiteInfo(), getNews(), getPlayers(), getEvents(), getCodes(), getActiveLineup(),
  ])

  const featured = news.find((post) => post.data.featured) ?? news[0] ?? null
  const secondary = news.filter((post) => post.slug !== featured?.slug).slice(0, 2)
  const activeCodes = codes.filter((code) => code.data.state === 'active')
  const openEvents = events
    .map((event) => ({ event, state: eventState(event.data.startDate, event.data.endDate) }))
    .filter((item) => item.state !== 'ended')
    .sort((a, b) => a.state === b.state ? a.event.data.startDate.localeCompare(b.event.data.startDate) : a.state === 'live' ? -1 : 1)
  const nextEvent = openEvents[0]?.event ?? events[0] ?? null
  const liveCount = events.filter((event) => eventState(event.data.startDate, event.data.endDate) === 'live').length
  const topPlayers = players.slice(0, 4)
  const average = lineup?.data.slots.length
    ? Math.round(lineup.data.slots.reduce((total, slot) => total + slot.ovr, 0) / lineup.data.slots.length)
    : null

  return (
    <>
      <Hero
        site={site}
        topPlayer={players[0] ?? null}
        stats={{ players: players.length, activeCodes: activeCodes.length, liveEvents: liveCount }}
      />
      <HeadlineTicker posts={news} />

      <div className="page-shell pb-8">
        <section className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          {nextEvent ? <NextUpPanel event={nextEvent} /> : (
            <div className="panel flex min-h-[270px] flex-col justify-between p-6 sm:p-8">
              <p className="eyebrow"><CircleDot className="size-3.5" /> Event tracker</p>
              <div>
                <h2 className="display-title max-w-lg text-4xl sm:text-5xl">No live event.<br /><span className="text-gold">Stay on the radar.</span></h2>
                <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">New promos and tournaments will appear here when they are added to the index.</p>
              </div>
              <Link href="/events" className="inline-flex items-center gap-2 text-xs font-semibold text-gold">Browse events <ArrowUpRight className="size-3.5" /></Link>
            </div>
          )}

          <section className="spotlight-card panel flex flex-col p-6 sm:p-7">
            <div className="relative z-10 flex items-center justify-between gap-3">
              <p className="eyebrow">Reward drop</p>
              <StatusPill state="active" label={`${activeCodes.length} active`} />
            </div>
            <div className="relative z-10 mt-5">
              <h2 className="display-title text-3xl sm:text-4xl">Codes worth<br /><span className="text-gold">claiming.</span></h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">A short list of rewards with expiry dates kept in view.</p>
            </div>
            <ul className="relative z-10 mt-6 space-y-2.5">
              {activeCodes.slice(0, 3).map((code) => (
                <li key={code.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[.08] bg-black/20 px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{code.data.reward}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{code.data.expires ? `Ends ${formatShortDate(code.data.expires)}` : 'No expiry listed'}</p>
                  </div>
                  <CopyCode code={code.data.code} />
                </li>
              ))}
              {!activeCodes.length && <li className="rounded-xl border border-white/[.08] px-4 py-5 text-center text-xs text-muted-foreground">No active codes right now.</li>}
            </ul>
            <Link href="/codes" className="relative z-10 mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold text-gold">All redeem codes <ArrowRight className="size-3.5" /></Link>
          </section>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Latest signals"
            title="What’s happening in the game."
            description="Updates, market notes and guides selected from the NINETY+ feed."
            action={{ href: '/news', label: 'View all updates' }}
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            {featured && <NewsCard post={featured} size="wide" />}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {secondary.map((post) => <NewsCard key={post.slug} post={post} size="compact" />)}
              {!featured && !secondary.length && <div className="panel p-8 text-sm text-muted-foreground">No updates published yet.</div>}
            </div>
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Player index"
            title="Built around the players."
            description="Compare ratings and face stats, then find the cards that fit the way you play."
            action={{ href: '/players', label: 'Open player database' }}
          />
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {topPlayers.map((player) => <PlayerCard key={player.slug} player={toPlayerCard(player)} />)}
          </div>
        </section>

        {lineup && (
          <section className="mt-20">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Squad room / 01</p>
                <h2 className="display-title mt-3 text-4xl sm:text-5xl">{lineup.title}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{lineup.data.notes ?? 'The current NINETY+ starting XI.'}</p>
              </div>
              <Link href="/lineup" className="button-ghost">Full squad <ArrowUpRight className="size-4" /></Link>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,390px)_1fr]">
              <div className="rounded-[1.5rem] border border-white/10 bg-[#0d1710] p-3 sm:p-4">
                <Pitch formation={lineup.data.formation} slots={lineup.data.slots} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="panel p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <p className="eyebrow"><Users className="size-3.5" /> Squad overview</p>
                    <span className="text-[10px] text-muted-foreground">{lineup.data.formation}</span>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div><p className="font-display text-5xl font-semibold tracking-[-.08em] text-gold">{average ?? '—'}</p><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-muted-foreground">Average OVR</p></div>
                    <div><p className="font-display text-5xl font-semibold tracking-[-.08em] text-foreground">{lineup.data.bench.length}</p><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-muted-foreground">Bench players</p></div>
                  </div>
                  <Link href="/lineup" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-gold">See formation breakdown <ArrowUpRight className="size-3.5" /></Link>
                </div>
                <div className="panel p-5 sm:p-6">
                  <div className="flex items-center justify-between"><p className="eyebrow"><ShieldCheck className="size-3.5" /> Starting XI</p><span className="text-[10px] text-muted-foreground">11 players</span></div>
                  <ul className="mt-5 divide-y divide-white/[.07]">
                    {lineup.data.slots.slice(0, 6).map((slot, index) => (
                      <li key={`${slot.player}-${index}`} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                        <span className="min-w-0 truncate text-foreground/75">{slot.player}</span>
                        <span className="font-mono font-semibold text-gold">{slot.ovr}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/lineup" className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[.15em] text-muted-foreground transition hover:text-gold">Open squad <ChevronRight className="size-3.5" /></Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  )
}
