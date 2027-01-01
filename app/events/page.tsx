import type { Metadata } from 'next'
import Link from 'next/link'
import { EventCard } from '@/components/event-card'
import { StatusPill } from '@/components/status-pill'
import { getEvents } from '@/lib/cms'
import { eventState, formatDate } from '@/lib/players'

export const metadata: Metadata = {
  title: 'Events',
  description:
    'FC Mobile events, promos, tournaments and Star Pass cycles — what is live now, what starts next and what has finished.',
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
  const finished = events
    .filter((event) => eventState(event.data.startDate, event.data.endDate) === 'ended')
    .sort((a, b) => b.data.startDate.localeCompare(a.data.startDate))

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Calendar</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">What is running right now.</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Every promo, tournament and Star Pass cycle tracked by the desk, with rewards and key
          dates. Live events sit at the top; finished ones stay on the board for reference.
        </p>
      </header>

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        {open.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
        {open.length === 0 && (
          <p className="panel px-6 py-14 text-center text-sm text-muted-foreground lg:col-span-2">
            Nothing is running at the moment. Check the news feed for what is coming next.
          </p>
        )}
      </section>

      {finished.length > 0 && (
        <section className="mt-16">
          <h2 className="eyebrow">Finished</h2>
          <div className="panel mt-4 divide-y divide-line">
            {finished.map((event) => (
              <Link
                key={event.slug}
                href={`/events/${event.slug}`}
                className="group flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-surface-2/60"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-bold uppercase tracking-tight text-foreground/85 transition group-hover:text-gold-bright">
                    {event.data.title}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {event.data.kind} · {formatDate(event.data.startDate)}
                    {event.data.endDate ? ` — ${formatDate(event.data.endDate)}` : ''}
                  </p>
                </div>
                <StatusPill state="ended" label="Finished" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
