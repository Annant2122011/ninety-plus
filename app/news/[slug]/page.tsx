import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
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
    openGraph: { title: post.title, description: post.data.description, images: post.data.image ? [post.data.image] : undefined },
  }
}

export default async function NewsArticlePage({ params }: Params) {
  const post = await getNewsBySlug((await params).slug)
  if (!post) notFound()

  const all = await getNews()
  const sameCategory = all.filter((item) => item.slug !== post.slug && item.data.category === post.data.category)
  const more = (sameCategory.length ? sameCategory : all.filter((item) => item.slug !== post.slug)).slice(0, 3)

  return (
    <article className="page-shell pb-12 pt-10 sm:pt-14">
      <Link href="/news" className="button-ghost min-h-9 px-3.5 text-xs"><ArrowLeft className="size-3.5" /> Back to updates</Link>
      <header className="mx-auto mt-10 max-w-4xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-gold/20 bg-gold/[.06] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.18em] text-gold">{post.data.category}</span>
          {post.data.date && <time dateTime={post.data.date} className="text-[10px] uppercase tracking-[.14em] text-muted-foreground">{formatDate(post.data.date)}</time>}
          <span className="text-[10px] uppercase tracking-[.14em] text-muted-foreground/70">{post.data.author}</span>
        </div>
        <h1 className="display-title mt-6 text-4xl sm:text-5xl lg:text-7xl">{post.title}</h1>
        {post.data.description && <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-foreground/60">{post.data.description}</p>}
      </header>

      {post.data.image && (
        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[1.7rem] border border-white/10">
          <Image src={post.data.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        </div>
      )}

      <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,720px)_260px]">
        <Content markdown={post.body} className="rich-text" />
        <aside className="space-y-7">
          {post.data.tags.length > 0 && <div><p className="eyebrow">Filed under</p><ul className="mt-3 flex flex-wrap gap-2">{post.data.tags.map((tag) => <li key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-muted-foreground">{tag}</li>)}</ul></div>}
          {more.length > 0 && (
            <div className="panel p-5">
              <p className="eyebrow">Continue reading</p>
              <ul className="mt-4 divide-y divide-white/[.07]">
                {more.map((item) => <li key={item.slug} className="py-3 first:pt-0 last:pb-0"><Link href={`/news/${item.slug}`} className="group flex items-start justify-between gap-2"><span><span className="block text-sm font-medium leading-5 text-foreground/80 transition group-hover:text-gold">{item.title}</span><span className="mt-1 block text-[9px] uppercase tracking-[.14em] text-muted-foreground">{formatDate(item.data.date)}</span></span><ArrowUpRight className="mt-1 size-3.5 shrink-0 text-muted-foreground transition group-hover:text-gold" /></Link></li>)}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  )
}
