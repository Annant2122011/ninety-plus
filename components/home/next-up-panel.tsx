import Link from 'next/link'
import { ArrowUpRight, CalendarClock } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Countdown } from '@/components/countdown'
import { StatusPill } from '@/components/status-pill'
import { eventState, formatDate } from '@/lib/players'
import type { EventEntry } from '@/lib/cms'

const LABEL: Record<string, { eyebrow: string; pill: string }> = {
  live: { eyebrow: 'Happening now', pill: 'Live' },
  upcoming: { eyebrow: 'Next on the calendar', pill: 'Upcoming' },
  ended: { eyebrow: 'Recently finished', pill: 'Finished' },
}

export function NextUpPanel({ event }: { event: EventEntry }) {
  const state = eventState(event.data.startDate, event.data.endDate)
  const target = state === 'upcoming' ? event.data.startDate : (event.data.endDate ?? event.data.startDate)
  const copy = LABEL[state]

  return (
    <section className="spotlight-card panel relative flex min-h-[320px] flex-col overflow-hidden p-6 sm:p-8">
      <div aria-hidden className="absolute -right-16 -top-20 size-72 rounded-full bg-gold/[.07] blur-[90px]" />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <p className="eyebrow"><CalendarClock className="size-3.5" /> {copy.eyebrow}</p>
        <StatusPill state={state} label={copy.pill} />
      </div>
      <div className="relative z-10 mt-8">
        <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground">{event.data.kind} / {formatDate(event.data.startDate)}</p>
        <h2 className="display-title mt-3 max-w-xl text-4xl sm:text-5xl">{event.data.title}</h2>
        <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">{event.data.summary}</p>
        {event.data.rewards && <Content markdown={event.data.rewards} className="rich-text mt-5 text-sm" />}
      </div>
      <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-5 border-t border-white/[.08] pt-6">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground">{state === 'upcoming' ? 'Begins' : 'Ends'} {formatDate(target)}</p>
          <div className="mt-2 max-w-[260px]"><Countdown target={target} /></div>
        </div>
        <Link href={`/events/${event.slug}`} className="button-ghost min-h-10 px-4 text-xs">Event details <ArrowUpRight className="size-3.5" /></Link>
      </div>
    </section>
  )
}
