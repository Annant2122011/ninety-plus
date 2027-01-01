import Link from 'next/link'
import { cn } from '@/lib/utils'
import { STAT_KEYS, statLabels, type PlayerCardData } from '@/lib/players'

export function PlayerCard({
  player,
  className,
}: {
  player: PlayerCardData
  className?: string
}) {
  const labels = statLabels(player.position)

  return (
    <Link
      href={`/players/${player.slug}`}
      className={cn('group block h-full', className)}
      aria-label={`${player.name}, ${player.ovr} rated ${player.position}`}
    >
      <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4 transition-colors group-hover:border-gold/50 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-[42px] font-bold leading-none tracking-tight text-gold-bright">
              {player.ovr}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {player.position}
            </p>
          </div>
          <div className="flex min-w-0 flex-col items-end gap-1.5 text-right">
            <span className="rounded-md bg-surface-2 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground/80">
              {player.program}
            </span>
            <span className="max-w-[110px] truncate text-[11px] text-muted-foreground">
              {player.nation}
            </span>
            <span className="max-w-[110px] truncate text-[11px] text-muted-foreground">
              {player.club}
            </span>
          </div>
        </div>

        <div className="mt-5 border-t border-line pt-4">
          <h3 className="font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-gold-bright sm:text-lg">
            {player.name}
          </h3>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Skill moves {player.skillMoves}★ <span className="px-1 text-foreground/30">·</span> Weak foot {player.weakFoot}★
          </p>
        </div>

        <dl className="mt-auto grid grid-cols-3 gap-x-2 gap-y-3 border-t border-line pt-4">
          {STAT_KEYS.map((key) => (
            <div key={key} className="min-w-0">
              <dd className="font-display text-[17px] font-bold leading-none text-foreground">
                {player[key]}
              </dd>
              <dt className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {labels[key]}
              </dt>
            </div>
          ))}
        </dl>
      </article>
    </Link>
  )
}
