import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, ShieldCheck, Users } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Pitch } from '@/components/pitch'
import { getActiveLineup } from '@/lib/cms'
import { formationSlots } from '@/lib/formations'

export const metadata: Metadata = {
  title: 'Current lineup',
  description: 'The current FC Mobile lineup: formation, starting XI, bench and tactical notes.',
}

export default async function LineupPage() {
  const lineup = await getActiveLineup()

  if (!lineup) {
    return (
      <div className="page-shell py-16">
        <div className="panel grid-field max-w-3xl p-8 sm:p-12">
          <p className="eyebrow"><ShieldCheck className="size-3.5" /> Squad room / 06</p>
          <h1 className="display-title mt-5 text-5xl sm:text-6xl">No squad<br /><span className="text-gold">on the board.</span></h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">The current lineup has not been published yet. Check the player index while the next XI is being prepared.</p>
          <Link href="/players" className="button-primary mt-7 w-fit">Explore players <ArrowUpRight className="size-4" /></Link>
        </div>
      </div>
    )
  }

  const { data } = lineup
  const coords = formationSlots(data.formation)
  const average = data.slots.length
    ? Math.round(data.slots.reduce((total, slot) => total + slot.ovr, 0) / data.slots.length)
    : null

  return (
    <div className="page-shell pb-10 pt-12 sm:pt-16">
      <header className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="eyebrow"><Users className="size-3.5" /> Squad room / 06</p>
          <h1 className="display-title mt-5 text-5xl sm:text-6xl">{data.title}</h1>
          {data.notes && <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{data.notes}</p>}
        </div>
        <div className="flex gap-6 border-l border-white/10 pl-6">
          <div><p className="font-display text-4xl font-semibold tracking-[-.06em] text-gold">{average ?? '—'}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">Average OVR</p></div>
          <div><p className="font-display text-4xl font-semibold tracking-[-.06em]">{data.formation}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">Formation</p></div>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,490px)_minmax(0,1fr)]">
        <div className="rounded-[1.6rem] border border-white/10 bg-[#0d1710] p-3 sm:p-4 xl:sticky xl:top-28 xl:self-start">
          <Pitch formation={data.formation} slots={data.slots} />
        </div>

        <div className="space-y-4">
          <section className="panel p-5 sm:p-6">
            <div className="flex items-center justify-between"><p className="eyebrow"><ShieldCheck className="size-3.5" /> Starting XI</p><span className="text-[10px] text-muted-foreground">11 players</span></div>
            <ul className="mt-4 grid gap-x-7 sm:grid-cols-2">
              {data.slots.map((slot, index) => (
                <li key={`${slot.player}-${index}`} className="flex items-center justify-between gap-3 border-b border-white/[.07] py-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-white/[.08] bg-white/[.025] font-mono text-[9px] text-gold">{coords[index]?.code ?? `#${index + 1}`}</span>
                    <span className="truncate text-sm text-foreground/80">{slot.player}</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-gold">{slot.ovr}</span>
                </li>
              ))}
            </ul>
          </section>

          {data.bench.length > 0 && (
            <section className="panel p-5 sm:p-6">
              <p className="eyebrow">Bench / {data.bench.length}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {data.bench.map((name) => <li key={name} className="rounded-full border border-white/10 bg-white/[.025] px-3.5 py-2 text-xs text-foreground/75">{name}</li>)}
              </ul>
            </section>
          )}

          {lineup.body && <section className="panel p-5 sm:p-6"><p className="eyebrow">Tactical notes</p><Content markdown={lineup.body} className="rich-text mt-4" /></section>}
        </div>
      </div>
    </div>
  )
}
