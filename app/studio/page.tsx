import type { Metadata } from 'next'
import Link from 'next/link'
import {
  CalendarClock,
  LayoutGrid,
  Newspaper,
  Settings2,
  Ticket,
  Users,
} from 'lucide-react'
import { StudioChat } from '@/components/studio-chat'
import {
  getActiveLineup,
  getCodes,
  getEvents,
  getNews,
  getPlayers,
  getSiteInfo,
} from '@/lib/cms'
import { formatShortDate } from '@/lib/players'

export const metadata: Metadata = {
  title: 'AI Studio',
  description:
    'The Gaffer runs NINETY+: write news posts, add players, publish redeem codes, update events and set your lineup from one chat.',
}

const CAPABILITIES = [
  {
    icon: Newspaper,
    title: 'News posts',
    detail: 'Drafts and publishes articles with categories, tags and images.',
  },
  {
    icon: Users,
    title: 'Player database',
    detail: 'Adds and updates cards with OVR, face stats, skill moves and price.',
  },
  {
    icon: CalendarClock,
    title: 'Events',
    detail: 'Opens promos and tournaments, sets dates and reward lists.',
  },
  {
    icon: Ticket,
    title: 'Redeem codes',
    detail: 'Publishes codes with rewards and expiry dates, and marks them expired.',
  },
  {
    icon: LayoutGrid,
    title: 'Lineup',
    detail: 'Sets formation, starting XI, bench and tactical notes.',
  },
  {
    icon: Settings2,
    title: 'Site info',
    detail: 'Season label, announcement bar and the pinned code.',
  },
]

export default async function StudioPage() {
  const [site, news, players, events, codes, lineup] = await Promise.all([
    getSiteInfo(),
    getNews(),
    getPlayers(),
    getEvents(),
    getCodes(),
    getActiveLineup(),
  ])

  const canWrite = process.env.NODE_ENV !== 'production'
  const activeCodes = codes.filter((code) => code.data.state === 'active').length
  const recent = news.slice(0, 4)

  const snapshot = [
    ['News posts', news.length],
    ['Players', players.length],
    ['Events', events.length],
    ['Codes', codes.length],
  ] as const

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">AI Studio</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">One desk runs the whole site.</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Tell the Gaffer what to change. It writes through validated tools, so every save is
          checked against the site&apos;s content schema before it goes live — and it never deletes
          anything unless you ask for it.
        </p>
      </header>

      <div
        id="chat"
        className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start"
      >
        <StudioChat />

        <aside id="manage" className="space-y-4">
          {!canWrite && (
            <div className="panel border-gold/30 p-5">
              <p className="eyebrow">Read-only on the deployed site</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                This deployment can answer questions but will not edit content, because content is
                stored as Markdown files in the repository. Open the app in the v0 workspace to make
                changes, then publish.
              </p>
            </div>
          )}

          <section className="panel p-5">
            <p className="eyebrow">Content snapshot</p>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {snapshot.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-line bg-background/50 px-4 py-3"
                >
                  <dd className="font-display text-2xl font-black leading-none text-foreground">
                    {value}
                  </dd>
                  <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
              {site.season} · {activeCodes} codes active ·{' '}
              {lineup ? `${lineup.data.formation} lineup published` : 'no lineup published'}
            </p>
          </section>

          <section className="panel p-5">
            <p className="eyebrow">What it can change</p>
            <ul className="mt-4 space-y-3.5">
              {CAPABILITIES.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                    <Icon className="size-3.5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-[12px] font-bold uppercase tracking-[0.12em] text-foreground/85">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[12px] leading-snug text-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel p-5">
            <p className="eyebrow">Recently published</p>
            <ul className="mt-3 space-y-2.5">
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/news/${post.slug}`}
                    className="group flex items-baseline justify-between gap-3"
                  >
                    <span className="min-w-0 truncate text-[13px] text-foreground/80 transition group-hover:text-gold-bright">
                      {post.title}
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {formatShortDate(post.data.date)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel p-5">
            <p className="eyebrow">Prefer to edit by hand?</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              Every entry lives in{' '}
              <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[12px] text-gold-bright">
                .v0-cms/
              </code>{' '}
              as Markdown. The CMS dashboard in this workspace edits the same files with generated
              forms — changes made here or there show up in the same place.
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
