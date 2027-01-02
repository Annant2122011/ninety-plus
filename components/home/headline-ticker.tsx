import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { NewsEntry } from '@/lib/cms'

function TickerItems({ posts }: { posts: NewsEntry[] }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {posts.map((post) => (
        <Link key={post.slug} href={`/news/${post.slug}`} className="group inline-flex shrink-0 items-center gap-3 text-xs text-foreground/60 transition hover:text-foreground">
          <span className="size-1.5 rounded-full bg-gold/80" />
          <span className="text-[9px] font-semibold uppercase tracking-[.17em] text-gold">{post.data.category}</span>
          <span className="max-w-[260px] truncate">{post.title}</span>
          <ArrowUpRight className="size-3 text-muted-foreground transition group-hover:text-gold" />
        </Link>
      ))}
    </div>
  )
}

export function HeadlineTicker({ posts }: { posts: NewsEntry[] }) {
  const items = posts.slice(0, 6)
  if (!items.length) return null

  return (
    <div className="page-shell mt-5">
      <div className="flex items-center gap-4 overflow-hidden rounded-full border border-white/[.07] bg-white/[.018] py-3">
        <span className="z-10 ml-4 shrink-0 text-[9px] font-bold uppercase tracking-[.2em] text-muted-foreground">On the radar</span>
        <div className="hide-scrollbar min-w-0 overflow-hidden">
          <div className="marquee-track flex w-max">
            <TickerItems posts={items} />
            <div aria-hidden><TickerItems posts={items} /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
