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
    ['Days', remaining?.days], ['Hours', remaining?.hours], ['Min', remaining?.minutes], ['Sec', remaining?.seconds],
  ]

  return (
    <div className="grid grid-cols-4 gap-1.5" role="timer" aria-live="off">
      {cells.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-white/[.08] bg-black/15 px-2 py-2.5 text-center">
          <div className="font-mono text-xl font-medium leading-none tracking-[-.05em] text-foreground">{value === undefined ? '--' : String(value).padStart(2, '0')}</div>
          <div className="mt-1.5 text-[8px] font-semibold uppercase tracking-[.16em] text-muted-foreground">{label}</div>
        </div>
      ))}
    </div>
  )
}
