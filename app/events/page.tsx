import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { EventCard } from '@/components/event-card'
import { StatusPill } from '@/components/status-pill'
import { getEvents } from '@/lib/cms'
import { eventState, formatDate } from '@/lib/players'

export const metadata: Metadata = {
  title: 'Events',
  description: 'FC Mobile events, promos, tournaments and Star Pass cycles.',
}

export default async function EventsPage() {
  const events = await getEvents()
  const open = events
    .filter((event) => eventState(event.data.startDate, event.data.endDate) !== 'ended')
    .sort((a, b) => {
      const stateA = eventState(a.data.startDate, a.data.endDate)
      const stateB = eventState(b.data.startDate, b.data.endDate)
      if (stateA !== stateB) return stateA === 'live' ? -1 : 1
      return a.data.startDate.localeCompare(b.data.startDate)
    })
  const finished = events.filter((event) => eventState(event.data.startDate, event.data.endDate) === 'ended')
    .sort((a, b) => b.data.startDate.localeCompare(a.data.startDate))
  const liveCount = open.filter((event) => eventState(event.data.startDate, event.data.endDate) === 'live').length

  return (
    <div className="page-shell pb-10 pt-12 sm:pt-16">
      <header className="relative mb-9 overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0e140f] px-6 py-8 sm:px-10 sm:py-10">
        <div aria-hidden className="grid-field absolute inset-0 opacity-55" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow"><CalendarDays className="size-3.5" /> Event radar / 04</p>
            <h1 className="display-title mt-5 text-5xl sm:text-6xl">Stay ahead<br /><span className="text-gold">of the cycle.</span></h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Promos, tournaments and Star Pass cycles — key dates and rewards, without the clutter.</p>
          </div>
          <div className="flex gap-6 border-l border-white/10 pl-6">
            <div><p className="font-display text-4xl font-semibold tracking-[-.06em] text-gold">{liveCount}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">Live now</p></div>
            <div><p className="font-display text-4xl font-semibold tracking-[-.06em]">{open.length}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">On radar</p></div>
          </div>
        </div>
      </header>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4"><div><p className="eyebrow">Live and upcoming</p><h2 className="display-title mt-2 text-3xl">The current cycle</h2></div><StatusPill state="live" label={`${liveCount} live`} /></div>
        <div className="grid gap-4 lg:grid-cols-2">
          {open.map((event) => <EventCard key={event.slug} event={event} />)}
          {!open.length && <div className="panel px-6 py-14 text-center text-sm text-muted-foreground lg:col-span-2">Nothing is running at the moment. Check the news feed for what is coming next.</div>}
        </div>
      </section>

      {finished.length > 0 && (
        <section className="mt-14">
          <div className="mb-4"><p className="eyebrow">Archive</p><h2 className="display-title mt-2 text-2xl">Finished events</h2></div>
          <div className="panel divide-y divide-white/[.07]">
            {finished.map((event) => (
              <Link key={event.slug} href={`/events/${event.slug}`} className="group flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-white/[.025]">
                <div className="min-w-0"><p className="truncate text-sm font-medium text-foreground/80 transition group-hover:text-gold">{event.data.title}</p><p className="mt-1 text-[10px] text-muted-foreground">{event.data.kind} <span className="px-1 text-foreground/20">/</span> {formatDate(event.data.startDate)}{event.data.endDate ? ` — ${formatDate(event.data.endDate)}` : ''}</p></div>
                <span className="inline-flex items-center gap-2"><StatusPill state="ended" label="Finished" /><ArrowUpRight className="size-3.5 text-muted-foreground transition group-hover:text-gold" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
