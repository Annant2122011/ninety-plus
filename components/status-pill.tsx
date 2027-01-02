import { cn } from '@/lib/utils'

export type PillState = 'live' | 'active' | 'upcoming' | 'ended' | 'expired' | 'draft'

const VARIANT: Record<PillState, string> = {
  live: 'border-mint/25 bg-mint/[.08] text-mint',
  active: 'border-mint/25 bg-mint/[.08] text-mint',
  upcoming: 'border-gold/25 bg-gold/[.07] text-gold',
  ended: 'border-white/10 bg-white/[.035] text-muted-foreground',
  expired: 'border-white/10 bg-white/[.035] text-muted-foreground',
  draft: 'border-white/10 bg-white/[.035] text-muted-foreground',
}

export function StatusPill({ state, label, className }: { state: PillState; label?: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.16em]', VARIANT[state], className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {label ?? state}
    </span>
  )
}
