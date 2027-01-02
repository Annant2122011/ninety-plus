import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { STAT_KEYS, statLabels, type PlayerCardData } from '@/lib/players'
import { cn } from '@/lib/utils'

export function PlayerCard({ player, className }: { player: PlayerCardData; className?: string }) {
  const labels = statLabels(player.position)

  return (
    <Link href={`/players/${player.slug}`} className="group block h-full" aria-label={`${player.name}, ${player.ovr} rated ${player.position}`}>
      <SpotlightSurface className={cn('panel flex h-full min-h-[280px] flex-col p-4 transition duration-300 group-hover:-translate-y-1 group-hover:border-gold/30 sm:p-5', className)}>
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[3.35rem] font-semibold leading-[.85] tracking-[-.09em] text-gold">{player.ovr}</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">{player.position}</p>
          </div>
          <div className="flex max-w-[58%] flex-col items-end gap-1.5 text-right">
            <span className="rounded-full border border-white/10 bg-white/[.035] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.15em] text-foreground/70">{player.program}</span>
            <span className="truncate text-[10px] text-muted-foreground">{player.nation}</span>
            <span className="truncate text-[10px] text-muted-foreground">{player.club}</span>
          </div>
        </div>

        <div className="relative z-10 mt-5 border-t border-white/[.08] pt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold leading-tight tracking-[-.035em] text-foreground transition group-hover:text-gold-bright">{player.name}</h3>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
          </div>
          <p className="mt-1.5 text-[10px] text-muted-foreground">Skill moves {player.skillMoves}★ <span className="px-1 text-foreground/20">·</span> Weak foot {player.weakFoot}★</p>
        </div>

        <dl className="relative z-10 mt-auto grid grid-cols-3 gap-x-3 gap-y-3 border-t border-white/[.08] pt-4">
          {STAT_KEYS.map((key) => (
            <div key={key}>
              <dd className="font-display text-xl font-semibold leading-none tracking-[-.04em] text-foreground">{player[key]}</dd>
              <dt className="mt-1 text-[8px] font-semibold uppercase tracking-[.16em] text-muted-foreground">{labels[key]}</dt>
            </div>
          ))}
        </dl>
      </SpotlightSurface>
    </Link>
  )
}
