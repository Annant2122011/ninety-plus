import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Countdown } from '@/components/countdown'
import { StatusPill } from '@/components/status-pill'
import { eventState, formatDate } from '@/lib/players'
import type { EventEntry } from '@/lib/cms'

const LABEL: Record<string, { eyebrow: string; pill: string }> = {
  live: { eyebrow: 'Happening now', pill: 'Live' },
  upcoming: { eyebrow: 'Next up', pill: 'Upcoming' },
  ended: { eyebrow: 'Just finished', pill: 'Finished' },
}

export function NextUpPanel({ event }: { event: EventEntry }) {
  const state = eventState(event.data.startDate, event.data.endDate)
  const target =
    state === 'upcoming' ? event.data.startDate : (event.data.endDate ?? event.data.startDate)
  const copy = LABEL[state]

  return (
    <section className="panel relative overflow-hidden p-6 sm:p-7">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_100%_0%,rgba(232,176,59,0.16),transparent_60%)]"
      />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">{copy.eyebrow}</p>
          <StatusPill state={state} label={copy.pill} />
        </div>

        <h3 className="display-title mt-3 text-3xl sm:text-4xl">{event.data.title}</h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
          {event.data.summary}
        </p>

        {event.data.rewards && (
          <div className="mt-6 border-t border-line pt-5">
            <p className="eyebrow">Rewards</p>
            <Content markdown={event.data.rewards} className="rich-text mt-3 text-sm" />
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {state === 'upcoming' ? 'Starts' : 'Ends'} {formatDate(target)}
            </p>
            <div className="mt-2 w-[260px] max-w-full">
              <Countdown target={target} />
            </div>
          </div>
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/85 transition hover:border-gold/60 hover:text-foreground"
          >
            Event details
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
