import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/players'
import type { NewsEntry } from '@/lib/cms'

export function NewsCard({ post, size = 'default' }: { post: NewsEntry; size?: 'default' | 'wide' | 'compact' }) {
  const { category, date, image, description, author } = post.data
  const wide = size === 'wide'

  return (
    <Link href={`/news/${post.slug}`} className="group block h-full">
      <SpotlightSurface className={cn('panel flex h-full overflow-hidden transition duration-300 group-hover:-translate-y-1 group-hover:border-gold/25', wide ? 'flex-col md:flex-row' : 'flex-col')}>
        <div className={cn('relative shrink-0 overflow-hidden bg-[#151d16]', wide ? 'aspect-[16/9] md:aspect-auto md:min-h-[270px] md:w-[43%]' : 'aspect-[16/9]')}>
          {image ? (
            <Image src={image} alt="" fill sizes={wide ? '(max-width: 768px) 100vw, 45vw' : '(max-width: 768px) 100vw, 33vw'} className="object-cover transition duration-700 group-hover:scale-[1.035]" />
          ) : (
            <div className="grid-field absolute inset-0 opacity-70">
              <div className="absolute -right-10 -top-10 size-56 rounded-full bg-gold/[.06] blur-[70px]" />
              <span className="absolute bottom-4 left-5 font-display text-5xl font-semibold tracking-[-.08em] text-foreground/[.06]">{category}</span>
              <span className="absolute right-5 top-5 font-mono text-[9px] tracking-[.18em] text-foreground/30">N+ / EDITION</span>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em] text-gold backdrop-blur-md">{category}</span>
        </div>
        <div className={cn('relative z-10 flex flex-1 flex-col p-5 sm:p-6', wide && 'md:justify-center md:p-8')}>
          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.13em] text-muted-foreground">
            {date && <time dateTime={date}>{formatDate(date)}</time>}
            {author && <><span className="text-foreground/20">/</span><span>{author}</span></>}
          </div>
          <h3 className={cn('mt-3 font-display font-semibold leading-[1.08] tracking-[-.045em] text-foreground transition group-hover:text-gold-bright', wide ? 'text-2xl sm:text-[2.2rem]' : 'text-xl')}>
            {post.title}
          </h3>
          {description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{description}</p>}
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <span className="text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground/75">Read story</span>
            <span className="grid size-9 place-items-center rounded-full border border-white/10 text-foreground/65 transition group-hover:border-gold/30 group-hover:bg-gold group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span>
          </div>
        </div>
      </SpotlightSurface>
    </Link>
  )
}
