import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PlayerCard } from '@/components/player-card'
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
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src="/images/hero-stadium.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,13,9,0.97)_0%,rgba(8,13,9,0.86)_43%,rgba(8,13,9,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0d100e_0%,transparent_42%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:py-18 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden />
            {site.season}
          </p>
          <h1 className="display-title mt-5 max-w-2xl text-[42px] leading-[1.02] sm:text-6xl lg:text-[68px]">
            Your FC Mobile season,
            <br />
            <span className="text-gold-bright">all in one place.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-foreground/75 sm:text-base">
            {site.tagline} Explore player cards, follow current events, check redeem codes and keep your squad in view.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/players"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:brightness-105"
            >
              Explore players
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/lineup"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-black/15 px-5 text-sm font-semibold text-foreground/90 backdrop-blur transition hover:border-gold/60 hover:bg-black/25"
            >
              View my squad
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-5">
            {[
              ['Players', stats.players],
              ['Active codes', stats.activeCodes],
              ['Live events', stats.liveEvents],
            ].map(([label, value]) => (
              <div key={String(label)}>
                <dd className="font-display text-3xl font-bold leading-none text-foreground sm:text-4xl">{value}</dd>
                <dt className="mt-2 text-xs text-foreground/60">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto w-full max-w-[285px] lg:justify-self-end">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/75">Top-rated card</p>
            <Link href="/players" className="text-xs text-foreground/60 transition hover:text-gold-bright">View database</Link>
          </div>
          {topPlayer ? <PlayerCard player={toPlayerCard(topPlayer)} /> : <div className="panel aspect-[3/4.1] w-full" />}
        </div>
      </div>
    </section>
  )
}
