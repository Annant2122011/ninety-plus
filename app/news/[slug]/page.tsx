import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { getNews, getNewsBySlug } from '@/lib/cms'
import { formatDate } from '@/lib/players'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = await getNews()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getNewsBySlug((await params).slug)
  if (!post) return { title: 'Story not found' }
  return {
    title: post.title,
    description: post.data.description,
    openGraph: {
      title: post.title,
      description: post.data.description,
      images: post.data.image ? [post.data.image] : undefined,
    },
  }
}

export default async function NewsArticlePage({ params }: Params) {
  const post = await getNewsBySlug((await params).slug)
  if (!post) notFound()

  const all = await getNews()
  const sameCategory = all.filter(
    (item) => item.slug !== post.slug && item.data.category === post.data.category,
  )
  const more = (sameCategory.length > 0 ? sameCategory : all.filter((item) => item.slug !== post.slug)).slice(0, 3)

  return (
    <article className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
      <Link
        href="/news"
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition hover:text-gold"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        All news
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-full bg-gold/10 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
            {post.data.category}
          </span>
          {post.data.date && (
            <time
              dateTime={post.data.date}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
            >
              {formatDate(post.data.date)}
            </time>
          )}
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
            {post.data.author}
          </span>
        </div>

        <h1 className="display-title mt-4 text-4xl sm:text-5xl lg:text-6xl">{post.title}</h1>

        {post.data.description && (
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            {post.data.description}
          </p>
        )}
      </header>

      {post.data.image && (
        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-line sm:aspect-[21/9]">
          <Image
            src={post.data.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,720px)_1fr]">
        <Content markdown={post.body} className="rich-text" />

        <aside className="space-y-6">
          {post.data.tags.length > 0 && (
            <div>
              <p className="eyebrow">Tags</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {post.data.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {more.length > 0 && (
            <div className="panel p-5">
              <p className="eyebrow">Keep reading</p>
              <ul className="mt-4 space-y-4">
                {more.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/news/${item.slug}`} className="group block">
                      <p className="font-display text-sm font-bold uppercase leading-snug tracking-tight text-foreground/85 transition group-hover:text-gold-bright">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {formatDate(item.data.date)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  )
}
