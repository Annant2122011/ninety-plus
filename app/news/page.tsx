import type { Metadata } from 'next'
import Link from 'next/link'
import { NewsCard } from '@/components/news-card'
import { NEWS_CATEGORIES } from '@/v0-cms.config'
import { getNews } from '@/lib/cms'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'News',
  description:
    'FC Mobile patch notes, market reads, event breakdowns and guides — written from the same data as the player database.',
}

const FILTERS = ['All', ...NEWS_CATEGORIES] as const

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const active = FILTERS.find((filter) => filter === category) ?? 'All'

  const all = await getNews()
  const posts = active === 'All' ? all : all.filter((post) => post.data.category === active)
  const [lead, ...rest] = posts

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">The feed</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">
          News, patches and market moves.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Everything published from the desk, newest first. Filter by what you need — updates,
          events, market reads, esports or guides.
        </p>
      </header>

      <nav aria-label="Filter news by category" className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const isActive = filter === active
          return (
            <Link
              key={filter}
              href={filter === 'All' ? '/news' : `/news?category=${filter}`}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'rounded-full border px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] transition',
                isActive
                  ? 'border-gold bg-gold text-primary-foreground'
                  : 'border-line text-foreground/70 hover:border-gold/50 hover:text-foreground',
              )}
            >
              {filter}
            </Link>
          )
        })}
      </nav>

      {posts.length === 0 ? (
        <p className="panel mt-10 px-6 py-14 text-center text-sm text-muted-foreground">
          Nothing filed under {active} yet. Try another category.
        </p>
      ) : (
        <div className="mt-10 space-y-4">
          {lead && <NewsCard post={lead} size="wide" />}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
