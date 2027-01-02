import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { StatusPill, type PillState } from '@/components/status-pill'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { eventState, formatDate } from '@/lib/players'
import type { EventEntry } from '@/lib/cms'

const STATE_LABEL: Record<string, string> = { live: 'Live now', upcoming: 'Upcoming', ended: 'Finished' }

export function EventCard({ event }: { event: EventEntry }) {
  const state = eventState(event.data.startDate, event.data.endDate)
  const { title, kind, summary, rewards, image, startDate, endDate } = event.data

  return (
    <SpotlightSurface className="h-full">
      <article className="panel flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold/25 sm:flex-row">
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#151d16] sm:aspect-auto sm:w-[38%] sm:min-h-[230px]">
          {image ? (
            <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 38vw" className="object-cover transition duration-700 hover:scale-[1.035]" />
          ) : (
            <div className="grid-field absolute inset-0">
              <div className="absolute -left-10 top-1/4 size-48 rounded-full bg-gold/[.07] blur-[65px]" />
              <span className="absolute bottom-4 left-4 font-display text-4xl font-semibold tracking-[-.07em] text-foreground/[.08]">{kind}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent sm:bg-gradient-to-r" />
          <span className="absolute left-4 top-4"><StatusPill state={state as PillState} label={STATE_LABEL[state]} /></span>
        </div>

        <div className="relative z-10 flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">
            <span className="text-gold">{kind}</span><span className="text-foreground/20">/</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3" />{formatDate(startDate)}{endDate ? ` — ${formatDate(endDate)}` : ''}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-[-.045em] text-foreground">
            <Link href={`/events/${event.slug}`} className="transition hover:text-gold-bright">{title}</Link>
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{summary}</p>
          {rewards && <Content markdown={rewards} className="rich-text mt-4 text-sm" />}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[.08] pt-5 mt-6">
            <span className="text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Event file</span>
            <Link href={`/events/${event.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold transition hover:text-gold-bright">Explore event <ArrowUpRight className="size-3.5" /></Link>
          </div>
        </div>
      </article>
    </SpotlightSurface>
  )
}
