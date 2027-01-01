import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
  PROGRAM_STYLES,
  STAT_KEYS,
  statLabels,
  type PlayerCardData,
  type Program,
} from '@/lib/players'

export function PlayerCard({
  player,
  className,
}: {
  player: PlayerCardData
  className?: string
}) {
  const styles = PROGRAM_STYLES[player.program as Program] ?? PROGRAM_STYLES.Gold
  const labels = statLabels(player.position)

  return (
    <Link
      href={`/players/${player.slug}`}
      className={cn('group block', className)}
      aria-label={`${player.name}, ${player.ovr} rated ${player.position}`}
    >
      <article
        className={cn(
          'relative overflow-hidden rounded-[22px] bg-gradient-to-br p-[2px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_28px_50px_-24px_rgba(232,176,59,0.35)]',
          styles.frame,
        )}
      >
        <div className="relative flex aspect-[3/3.8] flex-col overflow-hidden rounded-[20px] bg-[#090b10] p-4">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_75%_at_12%_0%,rgba(232,176,59,0.3),transparent_58%)]"
          />
          <div
            aria-hidden
            className="noise pointer-events-none absolute inset-0 opacity-40"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[62%] select-none text-center font-display text-[88px] font-black uppercase leading-none tracking-tighter text-foreground/[0.05]"
          >
            {player.position}
          </span>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(4,5,8,0.9))]"
          />
          <div aria-hidden className="card-sheen pointer-events-none absolute inset-0" />

          <div className="relative flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-[46px] font-black leading-[0.85] tracking-tight text-gold-bright">
                {player.ovr}
              </p>
              <p className="mt-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/75">
                {player.position}
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/45">
                SM {player.skillMoves} · WF {player.weakFoot}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 text-right">
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.16em]',
                  styles.badge,
                )}
              >
                {player.program}
              </span>
              <span className="max-w-[92px] text-[10px] font-medium uppercase leading-tight tracking-[0.1em] text-foreground/55">
                {player.nation}
              </span>
              <span className="max-w-[92px] text-[10px] font-medium uppercase leading-tight tracking-[0.1em] text-foreground/40">
                {player.club}
              </span>
            </div>
          </div>

          <div className="relative mt-auto">
            <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <h3 className="mt-3 text-center font-display text-[17px] font-extrabold uppercase leading-tight tracking-tight text-foreground">
              {player.name}
            </h3>
            <dl className="mt-3 grid grid-cols-3 gap-x-2 gap-y-1.5">
              {STAT_KEYS.map((key) => (
                <div key={key} className="flex items-baseline gap-1.5">
                  <dd className="font-display text-[15px] font-bold leading-none text-foreground">
                    {player[key]}
                  </dd>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground/45">
                    {labels[key]}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>
    </Link>
  )
}
