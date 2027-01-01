import Link from 'next/link'
import type { NewsEntry } from '@/lib/cms'

export function HeadlineTicker({ posts }: { posts: NewsEntry[] }) {
  const items = posts.slice(0, 5)
  if (items.length === 0) return null

  return (
    <div className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-3.5">
        <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Latest
        </p>
        <div className="hide-scrollbar flex min-w-0 items-center gap-6 overflow-x-auto">
          {items.map((post) => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}`}
              className="flex shrink-0 items-center gap-2.5 text-sm text-foreground/75 transition hover:text-foreground"
            >
              <span className="rounded-md bg-surface-2 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-gold">
                {post.data.category}
              </span>
              <span className="max-w-[280px] truncate">{post.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
