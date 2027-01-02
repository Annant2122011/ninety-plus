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
  return { title: event.data.title, description: event.data.summary, openGraph: { title: event.data.title, description: event.data.summary, images: event.data.image ? [event.data.image] : undefined } }
}

export default async function EventPage({ params }: Params) {
  const event = await getEventBySlug((await params).slug)
  if (!event) notFound()
  const { data } = event
  const state = eventState(data.startDate, data.endDate)
  const target = state === 'upcoming' ? data.startDate : (data.endDate ?? data.startDate)

  return (
    <div className="page-shell pb-12 pt-10 sm:pt-14">
      <Link href="/events" className="button-ghost min-h-9 px-3.5 text-xs"><ArrowLeft className="size-3.5" /> Event radar</Link>
      <header className="mx-auto mt-10 max-w-4xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-gold/20 bg-gold/[.06] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.18em] text-gold">{data.kind}</span>
          <StatusPill state={state as PillState} label={state === 'live' ? 'Live now' : state === 'upcoming' ? 'Upcoming' : 'Finished'} />
          <span className="text-[10px] uppercase tracking-[.14em] text-muted-foreground">{formatDate(data.startDate)}{data.endDate ? ` — ${formatDate(data.endDate)}` : ''}</span>
        </div>
        <h1 className="display-title mt-6 text-4xl sm:text-5xl lg:text-7xl">{data.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-foreground/60">{data.summary}</p>
      </header>

      {data.image && <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[1.7rem] border border-white/10"><Image src={data.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" /></div>}

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Content markdown={event.body} className="rich-text" />
        <aside className="space-y-4">
          {state !== 'ended' && <section className="panel p-5"><p className="eyebrow">{state === 'upcoming' ? 'Starts in' : 'Ends in'}</p><p className="mt-2 text-[10px] uppercase tracking-[.15em] text-muted-foreground">{formatDate(target)}</p><div className="mt-4"><Countdown target={target} /></div></section>}
          {data.rewards && <section className="panel p-5"><p className="eyebrow">Rewards</p><Content markdown={data.rewards} className="rich-text mt-3 text-sm" /></section>}
          <Link href="/codes" className="panel flex items-center justify-between gap-3 p-5 transition hover:border-gold/35"><div><p className="eyebrow">Reward terminal</p><p className="mt-1.5 text-sm text-foreground/80">Active redeem codes</p></div><ArrowUpRight className="size-4 text-gold" /></Link>
        </aside>
      </div>
    </div>
  )
}
