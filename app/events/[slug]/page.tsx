import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Countdown } from '@/components/countdown'
import { StatusPill, type PillState } from '@/components/status-pill'
import { getEventBySlug, getEvents } from '@/lib/cms'
import { eventState, formatDate } from '@/lib/players'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const events = await getEvents()
  return events.map((event) => ({ slug: event.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const event = await getEventBySlug((await params).slug)
  if (!event) return { title: 'Event not found' }
  return {
    title: event.data.title,
    description: event.data.summary,
    openGraph: {
      title: event.data.title,
      description: event.data.summary,
      images: event.data.image ? [event.data.image] : undefined,
    },
  }
}

export default async function EventPage({ params }: Params) {
  const event = await getEventBySlug((await params).slug)
  if (!event) notFound()

  const { data } = event
  const state = eventState(data.startDate, data.endDate)
  const target = state === 'upcoming' ? data.startDate : (data.endDate ?? data.startDate)

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
      <Link
        href="/events"
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition hover:text-gold"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        All events
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-gold/10 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
            {data.kind}
          </span>
          <StatusPill
            state={state as PillState}
            label={state === 'live' ? 'Live now' : state === 'upcoming' ? 'Upcoming' : 'Finished'}
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {formatDate(data.startDate)}
            {data.endDate ? ` — ${formatDate(data.endDate)}` : ''}
          </span>
        </div>
        <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl">{data.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/70">{data.summary}</p>
      </header>

      {data.image && (
        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-line sm:aspect-[21/9]">
          <Image
            src={data.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <Content markdown={event.body} className="rich-text" />

        <aside className="space-y-4">
          {state !== 'ended' && (
            <div className="panel p-5">
              <p className="eyebrow">{state === 'upcoming' ? 'Starts in' : 'Ends in'}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {formatDate(target)}
              </p>
              <div className="mt-3">
                <Countdown target={target} />
              </div>
            </div>
          )}

          {data.rewards && (
            <div className="panel p-5">
              <p className="eyebrow">Rewards</p>
              <Content markdown={data.rewards} className="rich-text mt-3 text-sm" />
            </div>
          )}

          <Link
            href="/codes"
            className="panel flex items-center justify-between gap-3 p-5 transition hover:border-gold/40"
          >
            <div>
              <p className="eyebrow">Free rewards</p>
              <p className="mt-1.5 text-sm text-foreground/80">Active redeem codes</p>
            </div>
            <ArrowUpRight className="size-4 text-gold" aria-hidden />
          </Link>
        </aside>
      </div>
    </div>
  )
}
