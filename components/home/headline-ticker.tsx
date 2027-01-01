import Link from 'next/link'
import type { NewsEntry } from '@/lib/cms'

function TickerRow({ posts }: { posts: NewsEntry[] }) {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/news/${post.slug}`}
          className="flex items-center gap-3 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.14em] text-foreground/70 transition hover:text-foreground"
        >
          <span className="size-1.5 rotate-45 bg-gold" aria-hidden />
          <span className="font-display font-bold text-gold">{post.data.category}</span>
          <span>{post.title}</span>
        </Link>
      ))}
    </div>
  )
}

export function HeadlineTicker({ posts }: { posts: NewsEntry[] }) {
  const items = posts.slice(0, 5)
  if (items.length === 0) return null

  return (
    <div className="border-b border-line bg-[#0b0d12] py-3.5">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          <TickerRow posts={items} />
          <div aria-hidden>
            <TickerRow posts={items} />
          </div>
        </div>
      </div>
    </div>
  )
}
