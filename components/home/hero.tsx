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
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/hero-stadium.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#08090c_6%,rgba(8,9,12,0.9)_36%,rgba(8,9,12,0.45)_72%,rgba(8,9,12,0.72)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.55)_0%,transparent_32%,rgba(8,9,12,0.9)_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div className="fade-up">
          <p className="eyebrow inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {site.season}
          </p>
          <h1 className="display-title mt-5 text-[42px] leading-[0.9] sm:text-6xl lg:text-[74px]">
            The whole season,
            <br />
            <span className="text-gold">on one board.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-foreground/75">
            {site.tagline} Every entry is edited from one AI studio, so the board stays current
            between matches.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/players"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:brightness-110"
            >
              Browse players
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/codes"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-background/40 px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/85 backdrop-blur transition hover:border-gold/60 hover:text-foreground"
            >
              Active codes
            </Link>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ['Players tracked', stats.players],
              ['Codes live', stats.activeCodes],
              ['Events running', stats.liveEvents],
            ].map(([label, value]) => (
              <div key={String(label)}>
                <dd className="font-display text-3xl font-black leading-none text-foreground">
                  {value}
                </dd>
                <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="fade-up mx-auto w-full max-w-[300px] lg:justify-self-end">
          <div className="mb-4 flex items-center justify-between">
            <p className="eyebrow">OVR leader</p>
            <Link
              href="/players"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition hover:text-gold"
            >
              All players
            </Link>
          </div>
          {topPlayer ? (
            <PlayerCard player={toPlayerCard(topPlayer)} />
          ) : (
            <div className="panel aspect-[3/4.1] w-full" />
          )}
        </div>
      </div>
    </section>
  )
}
