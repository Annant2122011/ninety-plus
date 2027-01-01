import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { PlayerCard } from '@/components/player-card'
import { getPlayerBySlug, getPlayers } from '@/lib/cms'
import { STAT_KEYS, statLabels, toPlayerCard, type StatKey } from '@/lib/players'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const players = await getPlayers()
  return players.map((player) => ({ slug: player.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const player = await getPlayerBySlug((await params).slug)
  if (!player) return { title: 'Player not found' }
  const { name, ovr, position, program, club } = player.data
  return {
    title: `${name} — ${ovr} ${position} ${program}`,
    description: `${name} (${club}) in FC Mobile: ${ovr} OVR ${position}, ${program} card, full face stats, skill moves, weak foot and market price.`,
  }
}

export default async function PlayerPage({ params }: Params) {
  const player = await getPlayerBySlug((await params).slug)
  if (!player) notFound()

  const { data } = player
  const labels = statLabels(data.position)
  const all = await getPlayers()
  const similar = all
    .filter((item) => item.slug !== player.slug)
    .sort((a, b) => {
      const sameA = a.data.position === data.position ? 1 : 0
      const sameB = b.data.position === data.position ? 1 : 0
      return sameB - sameA || b.data.ovr - a.data.ovr
    })
    .slice(0, 4)

  const meta: Array<[string, string]> = [
    ['Market price', data.price ?? 'Not listed'],
    ['Program', data.program],
    ['Skill moves', `${data.skillMoves} star`],
    ['Weak foot', `${data.weakFoot} star`],
  ]

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
      <Link
        href="/players"
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition hover:text-gold"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        Player database
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
        <div className="mx-auto w-full max-w-[300px] lg:sticky lg:top-28">
          <PlayerCard player={toPlayerCard(player)} />
        </div>

        <div>
          <p className="eyebrow">
            {data.program} card · {data.position}
          </p>
          <h1 className="display-title mt-2 text-5xl sm:text-6xl">{data.name}</h1>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {data.club} · {data.nation}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {meta.map(([label, value]) => (
              <div key={label} className="panel px-4 py-3.5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1.5 font-display text-[15px] font-bold uppercase tracking-tight text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <section className="panel mt-6 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Face stats</p>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {data.ovr} OVR
              </span>
            </div>
            <div className="mt-5 space-y-3.5">
              {STAT_KEYS.map((key: StatKey) => (
                <div key={key}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-foreground/70">
                      {labels[key]}
                    </span>
                    <span className="font-display text-base font-black text-foreground">
                      {data[key]}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-bright"
                      style={{ width: `${data[key]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {player.body && (
            <section className="mt-8">
              <p className="eyebrow">Scouting note</p>
              <Content markdown={player.body} className="rich-text mt-3" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Ratings are refreshed by the desk after every patch
              </p>
            </section>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Similar cards</p>
              <h2 className="display-title mt-2 text-3xl sm:text-4xl">More from the board</h2>
            </div>
            <Link
              href="/players"
              className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-gold transition hover:text-gold-bright"
            >
              All players
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {similar.map((item) => (
              <PlayerCard key={item.slug} player={toPlayerCard(item)} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
