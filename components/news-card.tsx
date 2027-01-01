import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/players'
import type { NewsEntry } from '@/lib/cms'

export function NewsCard({
  post,
  size = 'default',
}: {
  post: NewsEntry
  size?: 'default' | 'wide' | 'compact'
}) {
  const { category, date, image, description, author } = post.data
  const wide = size === 'wide'
  const compact = size === 'compact'

  return (
    <Link href={`/news/${post.slug}`} className="group block h-full">
      <article
        className={cn(
          'panel flex h-full overflow-hidden transition duration-300 group-hover:border-gold/40',
          wide ? 'flex-col md:flex-row' : 'flex-col',
        )}
      >
        <div
          className={cn(
            'relative overflow-hidden bg-surface-2',
            wide ? 'aspect-[16/9] md:aspect-auto md:w-[46%] md:shrink-0' : 'aspect-[16/9]',
            compact && 'aspect-[16/9]',
          )}
        >
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              sizes={wide ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-surface-2" />
              <div className="absolute inset-0 bg-[radial-gradient(110%_100%_at_8%_0%,rgba(232,176,59,0.22),transparent_58%)]" />
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center font-display text-6xl font-black uppercase tracking-tight text-foreground/[0.06]"
              >
                {category}
              </span>
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-background/80 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur">
            {category}
          </span>
        </div>

        <div className={cn('flex flex-1 flex-col p-5', wide && 'md:justify-center md:p-8')}>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {date && <time dateTime={date}>{formatDate(date)}</time>}
          </div>
          <h3
            className={cn(
              'mt-2 font-display font-bold uppercase leading-[1.06] tracking-tight text-foreground transition-colors group-hover:text-gold-bright',
              wide ? 'text-2xl sm:text-[32px]' : compact ? 'text-lg' : 'text-xl',
            )}
          >
            {post.title}
          </h3>
          {description && (
            <p
              className={cn(
                'mt-2.5 text-sm leading-relaxed text-muted-foreground',
                wide ? 'line-clamp-3 max-w-lg' : 'line-clamp-3',
              )}
            >
              {description}
            </p>
          )}
          <div className="mt-4 flex items-center justify-between gap-3 pt-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground/80">
              {author}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
              Read
              <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
