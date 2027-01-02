import type { Metadata } from 'next'
import Link from 'next/link'
import { Newspaper } from 'lucide-react'
import { NewsCard } from '@/components/news-card'
import { NEWS_CATEGORIES } from '@/v0-cms.config'
import { getNews } from '@/lib/cms'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'News and updates',
  description: 'FC Mobile patch notes, market reads, event breakdowns and guides.',
}

const FILTERS = ['All', ...NEWS_CATEGORIES] as const

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const active = FILTERS.find((filter) => filter === category) ?? 'All'
  const all = await getNews()
  const posts = active === 'All' ? all : all.filter((post) => post.data.category === active)
  const [lead, ...rest] = posts

  return (
    <div className="page-shell pb-10 pt-12 sm:pt-16">
      <header className="mb-8">
        <p className="eyebrow"><Newspaper className="size-3.5" /> The feed / 03</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h1 className="display-title text-5xl sm:text-6xl">Signal over noise.</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Updates, market notes and guides that help you make better decisions in FC Mobile.</p>
          </div>
          <p className="text-xs text-muted-foreground">{posts.length} stories filed</p>
        </div>
      </header>

      <nav aria-label="Filter news by category" className="hide-scrollbar mb-7 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white/[.08] bg-white/[.02] p-1">
        {FILTERS.map((filter) => {
          const activeFilter = filter === active
          return <Link key={filter} href={filter === 'All' ? '/news' : `/news?category=${filter}`} aria-current={activeFilter ? 'page' : undefined} className={cn('shrink-0 rounded-full px-4 py-2 text-xs font-medium transition', activeFilter ? 'bg-primary text-primary-foreground' : 'text-foreground/55 hover:text-foreground')}>{filter}</Link>
        })}
      </nav>

      {posts.length === 0 ? (
        <div className="panel px-6 py-16 text-center"><p className="font-display text-2xl font-semibold">Nothing filed here yet.</p><p className="mt-2 text-sm text-muted-foreground">Try another category.</p></div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {lead && <div className="lg:row-span-2"><NewsCard post={lead} size="wide" /></div>}
          {rest.map((post) => <NewsCard key={post.slug} post={post} />)}
        </div>
      )}
    </div>
  )
}
