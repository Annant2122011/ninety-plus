import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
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
  return { title: `${name} — ${ovr} ${position} ${program}`, description: `${name} (${club}) in FC Mobile: ${ovr} OVR ${position}, ${program} card, full face stats, skill moves and weak foot.` }
}

export default async function PlayerPage({ params }: Params) {
  const player = await getPlayerBySlug((await params).slug)
  if (!player) notFound()

  const { data } = player
  const labels = statLabels(data.position)
  const all = await getPlayers()
  const similar = all.filter((item) => item.slug !== player.slug)
    .sort((a, b) => (b.data.position === data.position ? 1 : 0) - (a.data.position === data.position ? 1 : 0) || b.data.ovr - a.data.ovr)
    .slice(0, 4)

  const meta: Array<[string, string]> = [
    ['Market price', data.price ?? 'Not listed'],
    ['Program', data.program],
    ['Skill moves', `${data.skillMoves} star`],
    ['Weak foot', `${data.weakFoot} star`],
  ]

  return (
    <div className="page-shell pb-12 pt-10 sm:pt-14">
      <Link href="/players" className="button-ghost min-h-9 px-3.5 text-xs"><ArrowLeft className="size-3.5" /> Player index</Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
        <div className="mx-auto w-full max-w-[280px] lg:sticky lg:top-28"><PlayerCard player={toPlayerCard(player)} /></div>
        <div>
          <p className="eyebrow">{data.program} / {data.position}</p>
          <h1 className="display-title mt-3 text-5xl sm:text-6xl">{data.name}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{data.club} <span className="px-1 text-foreground/20">/</span> {data.nation}</p>
          <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {meta.map(([label, value]) => <div key={label} className="panel p-4"><dt className="text-[9px] font-semibold uppercase tracking-[.16em] text-muted-foreground">{label}</dt><dd className="mt-2 font-display text-base font-semibold tracking-tight text-foreground">{value}</dd></div>)}
          </dl>
          <section className="panel mt-4 p-5 sm:p-6">
            <div className="flex items-center justify-between"><p className="eyebrow">Face stats</p><span className="font-mono text-xs text-gold">{data.ovr} OVR</span></div>
            <div className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {STAT_KEYS.map((key: StatKey) => (
                <div key={key}>
                  <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground">{labels[key]}</span><span className="font-display text-lg font-semibold text-foreground">{data[key]}</span></div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full rounded-full bg-primary" style={{ width: `${data[key]}%` }} /></div>
                </div>
              ))}
            </div>
          </section>
          {player.body && <section className="mt-8"><p className="eyebrow">Scouting notes</p><Content markdown={player.body} className="rich-text mt-4" /></section>}
        </div>
      </div>
      {similar.length > 0 && <section className="mt-16"><div className="flex items-end justify-between gap-4"><div><p className="eyebrow">Similar cards</p><h2 className="display-title mt-2 text-3xl sm:text-4xl">Keep comparing.</h2></div><Link href="/players" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold">All players <ArrowUpRight className="size-3.5" /></Link></div><div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{similar.map((item) => <PlayerCard key={item.slug} player={toPlayerCard(item)} />)}</div></section>}
    </div>
  )
}
