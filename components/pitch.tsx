import { cn } from '@/lib/utils'
import { formationSlots } from '@/lib/formations'

export type PitchPlayer = {
  player: string
  ovr: number
  note?: string
}

const PARTICLES = new Set(['van', 'de', 'der', 'den', 'dos', 'da', 'di', 'ten', 'al'])

function shortName(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0]
  for (let i = parts.length - 2; i >= 0; i -= 1) {
    if (PARTICLES.has(parts[i].toLowerCase())) return parts.slice(i).join(' ')
  }
  return parts[parts.length - 1]
}

function PitchLines() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 420"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
    >
      <g fill="none" stroke="rgba(242,239,230,0.2)" strokeWidth="1.2">
        <rect x="10" y="10" width="280" height="400" rx="2" />
        <line x1="10" y1="210" x2="290" y2="210" />
        <circle cx="150" cy="210" r="38" />
        <rect x="94" y="10" width="112" height="54" />
        <rect x="94" y="356" width="112" height="54" />
        <rect x="124" y="10" width="52" height="20" />
        <rect x="124" y="390" width="52" height="20" />
      </g>
      <circle cx="150" cy="210" r="2.5" fill="rgba(242,239,230,0.35)" />
    </svg>
  )
}

export function Pitch({
  formation,
  slots,
  className,
}: {
  formation: string
  slots: PitchPlayer[]
  className?: string
}) {
  const coords = formationSlots(formation)

  return (
    <div
      className={cn(
        'pitch-turf relative aspect-[3/4.2] w-full overflow-hidden rounded-2xl border border-line',
        className,
      )}
      role="img"
      aria-label={`${formation} lineup on a pitch`}
    >
      <PitchLines />
      {coords.map((slot, index) => {
        const player = slots[index]
        if (!player) return null
        return (
          <div
            key={`${slot.code}-${index}`}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
            style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
          >
            <div className="flex items-center gap-1.5 rounded-lg border border-gold/45 bg-[#07090d]/95 px-2 py-1 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.95)]">
              <span className="font-display text-[13px] font-black leading-none text-gold-bright">
                {player.ovr}
              </span>
              <span className="max-w-[78px] truncate font-display text-[10px] font-bold uppercase tracking-wide text-foreground">
                {shortName(player.player)}
              </span>
            </div>
            <span className="rounded-full bg-black/55 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-foreground/70">
              {slot.code}
            </span>
          </div>
        )
      })}
    </div>
  )
}
