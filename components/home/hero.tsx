import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, Activity, Users, Ticket } from 'lucide-react'
import { toPlayerCard } from '@/lib/players'
import type { PlayerEntry, SiteInfo } from '@/lib/cms'

export function Hero({
  site,
  topPlayer,
  stats,
}: {
  site: SiteInfo
  topPlayer: PlayerEntry | null
  stats: { players: number; activeCodes: number; liveEvents: number }
}) {
  const leader = topPlayer ? toPlayerCard(topPlayer) : null

  return (
    <section className="page-shell pt-10 sm:pt-16">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e140f]">
        <div aria-hidden className="grid-field absolute inset-0 opacity-65" />
        <div aria-hidden className="dot-field absolute -right-20 -top-20 size-[34rem] opacity-30" />
        <div aria-hidden className="absolute -right-24 top-1/3 -z-10 size-[28rem] rounded-full bg-[#b7ed70]/[.06] blur-[100px]" />

        <div className="relative grid gap-10 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(310px,.8fr)] lg:gap-12 lg:px-14 lg:py-14">
          <div className="flex flex-col justify-between">
            <div>
              <div className="eyebrow">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-gold" />
                </span>
                {site.season} <span className="text-foreground/25">/</span> Independent index
              </div>
              <h1 className="display-title mt-8 max-w-3xl text-[clamp(3.1rem,7.4vw,6.8rem)]">
                FC MOBILE,
                <br />
                <span className="text-gold">WITHOUT</span> THE NOISE.
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-foreground/60 sm:text-base">
                The useful side of the game, in one place. Player intelligence, live events, community updates and rewards — organised for the next move.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/players" className="button-primary">
                  Explore the index <ArrowUpRight className="size-4" />
                </Link>
                <Link href="/lineup" className="button-ghost">
                  View the squad <ArrowDownRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs text-foreground/50">
              <span className="inline-flex items-center gap-2"><Activity className="size-3.5 text-gold" /> Updated index</span>
              <span className="inline-flex items-center gap-2"><Users className="size-3.5 text-gold" /> Player database</span>
              <span className="inline-flex items-center gap-2"><Ticket className="size-3.5 text-gold" /> Reward tracker</span>
            </div>
          </div>

          <div className="grid content-end gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[1.4rem] border border-white/10 bg-black/25 p-5 backdrop-blur-xl sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">The index / 001</span>
                <span className="rounded-full border border-gold/20 bg-gold/[.08] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.16em] text-gold">Live board</span>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-3">
                {[
                  { value: stats.players, label: 'Players' },
                  { value: stats.liveEvents, label: 'Live events' },
                  { value: stats.activeCodes, label: 'Active codes' },
                ].map((item) => (
                  <div key={item.label} className="min-w-0">
                    <p className="font-display text-3xl font-semibold tracking-[-.06em] text-foreground sm:text-4xl">{item.value}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {leader ? (
              <Link href={`/players/${leader.slug}`} className="group rounded-[1.4rem] border border-white/10 bg-white/[.035] p-5 transition hover:border-gold/30 hover:bg-white/[.05] sm:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Top rated card</span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate font-display text-2xl font-semibold tracking-[-.04em] text-foreground">{leader.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{leader.position} <span className="px-1 text-foreground/20">/</span> {leader.program}</p>
                  </div>
                  <span className="font-display text-5xl font-semibold leading-none tracking-[-.08em] text-gold">{leader.ovr}</span>
                </div>
                <div className="mt-4 h-px bg-white/10">
                  <div className="h-px w-[86%] bg-gold/80" />
                </div>
              </Link>
            ) : (
              <div className="rounded-[1.4rem] border border-white/10 p-5 text-sm text-muted-foreground">Player index is being prepared.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
