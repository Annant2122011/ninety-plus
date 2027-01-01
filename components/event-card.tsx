import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { StatusPill, type PillState } from '@/components/status-pill'
import { eventState, formatDate } from '@/lib/players'
import type { EventEntry } from '@/lib/cms'
import { cn } from '@/lib/utils'

const STATE_LABEL: Record<string, string> = {
  live: 'Live',
  upcoming: 'Upcoming',
  ended: 'Finished',
}

export function EventCard({ event }: { event: EventEntry }) {
  const state = eventState(event.data.startDate, event.data.endDate)
  const { title, kind, summary, rewards, image, startDate, endDate } = event.data

  return (
    <article className="panel grid gap-5 p-5 sm:p-6 md:grid-cols-[210px_minmax(0,1fr)]">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-2 md:aspect-auto md:min-h-[170px]">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 210px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_20%_0%,rgba(232,176,59,0.25),transparent_60%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
        <span className="absolute left-3 top-3">
          <StatusPill state={state as PillState} label={STATE_LABEL[state]} />
        </span>
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <span className="font-display font-bold text-gold">{kind}</span>
          <span aria-hidden>·</span>
          <span>
            {formatDate(startDate)}
            {endDate ? ` — ${formatDate(endDate)}` : ''}
          </span>
        </p>

        <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-foreground">
          <Link href={`/events/${event.slug}`} className="transition hover:text-gold-bright">
            {title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{summary}</p>

        {rewards && (
          <Content markdown={rewards} className={cn('rich-text mt-4 text-sm')} />
        )}

        <Link
          href={`/events/${event.slug}`}
          className="group mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-gold transition hover:text-gold-bright"
        >
          Event details
          <ArrowUpRight
            className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>
    </article>
  )
}
