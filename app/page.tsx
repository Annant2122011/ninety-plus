import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AskStrip } from '@/components/home/ask-strip'
import { HeadlineTicker } from '@/components/home/headline-ticker'
import { Hero } from '@/components/home/hero'
import { NextUpPanel } from '@/components/home/next-up-panel'
import { CopyCode } from '@/components/copy-code'
import { NewsCard } from '@/components/news-card'
import { Pitch } from '@/components/pitch'
import { PlayerCard } from '@/components/player-card'
import { SectionHeading } from '@/components/section-heading'
import { StatusPill } from '@/components/status-pill'
import {
  getActiveLineup,
  getCodes,
  getEvents,
  getNews,
  getPlayers,
  getSiteInfo,
} from '@/lib/cms'
import { eventState, formatShortDate, toPlayerCard } from '@/lib/players'

export default async function HomePage() {
  const [site, news, players, events, codes, lineup] = await Promise.all([
    getSiteInfo(),
    getNews(),
    getPlayers(),
    getEvents(),
    getCodes(),
    getActiveLineup(),
  ])

  const featured = news.find((post) => post.data.featured) ?? news[0] ?? null
  const secondary = news.filter((post) => post.slug !== featured?.slug).slice(0, 2)
  const activeCodes = codes.filter((code) => code.data.state === 'active')

  const openEvents = events
    .map((event) => ({ event, state: eventState(event.data.startDate, event.data.endDate) }))
    .filter((item) => item.state !== 'ended')
    .sort((a, b) => {
      if (a.state !== b.state) return a.state === 'live' ? -1 : 1
      return a.event.data.startDate.localeCompare(b.event.data.startDate)
    })
  const nextEvent = openEvents[0]?.event ?? events[0] ?? null
  const liveCount = events.filter(
    (event) => eventState(event.data.startDate, event.data.endDate) === 'live',
  ).length

  const topPlayers = players.slice(0, 4)
  const avgOvr =
    lineup && lineup.data.slots.length > 0
      ? Math.round(
          lineup.data.slots.reduce((total, slot) => total + slot.ovr, 0) /
            lineup.data.slots.length,
        )
      : null

  return (
    <>
      <Hero
        site={site}
        topPlayer={players[0] ?? null}
        stats={{
          players: players.length,
          activeCodes: activeCodes.length,
          liveEvents: liveCount,
        }}
      />

      <HeadlineTicker posts={news} />

      <div className="mx-auto max-w-7xl px-5">
        <section className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          {nextEvent && <NextUpPanel event={nextEvent} />}

          <section className="panel flex flex-col p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Redeem codes</p>
              <StatusPill state="active" label={`${activeCodes.length} active`} />
            </div>
            <h3 className="display-title mt-3 text-3xl">Free rewards, while they last.</h3>

            <ul className="mt-6 space-y-3">
              {activeCodes.slice(0, 3).map((code) => (
                <li
                  key={code.slug}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-background/50 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">{code.data.reward}</p>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {code.data.expires
                        ? `Expires ${formatShortDate(code.data.expires)}`
                        : 'No expiry listed'}
                    </p>
                  </div>
                  <CopyCode code={code.data.code} />
                </li>
              ))}
              {activeCodes.length === 0 && (
                <li className="rounded-xl border border-line bg-background/50 px-4 py-6 text-center text-sm text-muted-foreground">
                  No active codes right now. New ones land here first.
                </li>
              )}
            </ul>

            <Link
              href="/codes"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-gold transition hover:text-gold-bright"
            >
              All redeem codes
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </section>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="The feed"
            title="Latest from the desk"
            description="Patch notes, market reads, event breakdowns and guides — written from the same data as the player database."
            action={{ href: '/news', label: 'All news' }}
          />
          <div className="mt-8 space-y-4">
            {featured && <NewsCard post={featured} size="wide" />}
            <div className="grid gap-4 md:grid-cols-2">
              {secondary.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Player database"
            title="Top rated on the board"
            description="OVR, six face stats, skill moves, weak foot and current market price for every card worth building around."
            action={{ href: '/players', label: 'Open database' }}
          />
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {topPlayers.map((player) => (
              <PlayerCard key={player.slug} player={toPlayerCard(player)} />
            ))}
          </div>
        </section>

        {lineup && (
          <section className="mt-20">
            <SectionHeading
              eyebrow="Current lineup"
              title={lineup.title}
              description={lineup.data.notes ?? undefined}
              action={{ href: '/lineup', label: 'Full lineup' }}
            />
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start">
              <Pitch formation={lineup.data.formation} slots={lineup.data.slots} />
              <div className="space-y-4">
                <dl className="grid grid-cols-3 gap-4">
                  {[
                    ['Formation', lineup.data.formation],
                    ['Average OVR', avgOvr ?? '—'],
                    ['Bench', lineup.data.bench.length],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="panel px-4 py-4">
                      <dd className="font-display text-2xl font-black leading-none text-foreground">
                        {value}
                      </dd>
                      <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="panel p-5">
                  <p className="eyebrow">Starting XI</p>
                  <ul className="mt-4 space-y-2.5">
                    {lineup.data.slots.map((slot, index) => (
                      <li
                        key={`${slot.player}-${index}`}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-foreground/85">{slot.player}</span>
                        <span className="font-display text-sm font-bold text-gold-bright">
                          {slot.ovr}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/lineup"
                    className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold transition hover:text-gold-bright"
                  >
                    Full lineup breakdown
                    <ArrowRight
                      className="size-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="mt-20 mb-4">
          <AskStrip />
        </section>
      </div>
    </>
  )
}
