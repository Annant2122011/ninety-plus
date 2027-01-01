import { cn } from '@/lib/utils'

export type PillState = 'live' | 'active' | 'upcoming' | 'ended' | 'expired' | 'draft'

const VARIANT: Record<PillState, string> = {
  live: 'bg-mint/10 text-mint ring-mint/25',
  active: 'bg-mint/10 text-mint ring-mint/25',
  upcoming: 'bg-gold/10 text-gold ring-gold/25',
  ended: 'bg-foreground/5 text-muted-foreground ring-foreground/10',
  expired: 'bg-foreground/5 text-muted-foreground ring-foreground/10',
  draft: 'bg-foreground/5 text-muted-foreground ring-foreground/10',
}

export function StatusPill({
  state,
  label,
  className,
}: {
  state: PillState
  label?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] ring-1 ring-inset',
        VARIANT[state],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {label ?? state}
    </span>
  )
}
