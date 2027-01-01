import type { Metadata } from 'next'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Pitch } from '@/components/pitch'
import { getActiveLineup } from '@/lib/cms'
import { formationSlots } from '@/lib/formations'

export const metadata: Metadata = {
  title: 'Current lineup',
  description:
    'The lineup the desk is running right now in FC Mobile: formation, starting XI, bench and the tactics behind it.',
}

export default async function LineupPage() {
  const lineup = await getActiveLineup()

  if (!lineup) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-16">
        <header className="max-w-3xl">
          <p className="eyebrow">Current lineup</p>
          <h1 className="display-title mt-3 text-5xl sm:text-6xl">No lineup on the board yet.</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Publish one in the AI Studio — tell the Gaffer your formation and eleven, and it will
            draw the pitch here.
          </p>
        </header>
        <Link
          href="/studio"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:brightness-110"
        >
          <Sparkles className="size-4" aria-hidden />
          Open AI Studio
        </Link>
      </div>
    )
  }

  const { data } = lineup
  const coords = formationSlots(data.formation)
  const average =
    data.slots.length > 0
      ? Math.round(data.slots.reduce((total, slot) => total + slot.ovr, 0) / data.slots.length)
      : null

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Current lineup</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">{data.title}</h1>
        {data.notes && (
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{data.notes}</p>
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <Pitch formation={data.formation} slots={data.slots} />
        </div>

        <div className="space-y-5">
          <dl className="grid grid-cols-3 gap-3">
            {[
              ['Formation', data.formation],
              ['Average OVR', average ?? '—'],
              ['Bench', data.bench.length],
            ].map(([label, value]) => (
              <div key={String(label)} className="panel px-4 py-4">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-black leading-none text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <section className="panel p-5 sm:p-6">
            <p className="eyebrow">Starting XI</p>
            <ul className="mt-4 divide-y divide-line">
              {data.slots.map((slot, index) => (
                <li
                  key={`${slot.player}-${index}`}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-6 w-10 shrink-0 items-center justify-center rounded-md bg-surface-2 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-gold">
                      {coords[index]?.code ?? `#${index + 1}`}
                    </span>
                    <span className="truncate text-sm text-foreground/90">{slot.player}</span>
                  </div>
                  <span className="font-display text-base font-black text-gold-bright">
                    {slot.ovr}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {data.bench.length > 0 && (
            <section className="panel p-5 sm:p-6">
              <p className="eyebrow">Bench</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {data.bench.map((name) => (
                  <li
                    key={name}
                    className="rounded-full border border-line px-3 py-1.5 text-[12px] font-medium text-foreground/80"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {lineup.body && (
            <section className="panel p-5 sm:p-6">
              <p className="eyebrow">How it plays</p>
              <Content markdown={lineup.body} className="rich-text mt-3" />
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
