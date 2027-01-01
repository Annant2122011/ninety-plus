'use client'

import { useEffect, useState } from 'react'

type Remaining = { days: number; hours: number; minutes: number; seconds: number }

function diffTo(targetIso: string): Remaining | null {
  const end = new Date(`${targetIso}T23:59:59`).getTime()
  if (Number.isNaN(end)) return null
  const diff = Math.max(0, end - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<Remaining | null>(null)

  useEffect(() => {
    setRemaining(diffTo(target))
    const id = window.setInterval(() => setRemaining(diffTo(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  const cells: Array<[string, number | undefined]> = [
    ['Days', remaining?.days],
    ['Hours', remaining?.hours],
    ['Min', remaining?.minutes],
    ['Sec', remaining?.seconds],
  ]

  return (
    <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
      {cells.map(([label, value]) => (
        <div
          key={label}
          className="rounded-xl border border-line bg-background/60 py-2.5 text-center"
        >
          <div className="font-display text-2xl font-black leading-none text-foreground">
            {value === undefined ? '--' : String(value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </div>
        </div>
      ))}
    </div>
  )
}
