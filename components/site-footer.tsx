import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { SiteInfo } from '@/lib/cms'

const LINKS = [
  { href: '/players', label: 'Players' },
  { href: '/news', label: 'Updates' },
  { href: '/events', label: 'Events' },
  { href: '/codes', label: 'Codes' },
  { href: '/lineup', label: 'Squad' },
]

export function SiteFooter({ site }: { site: SiteInfo }) {
  const [base, ...rest] = site.name.split('+')
  return (
    <footer className="page-shell pb-8 pt-24">
      <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0e130f]">
        <div className="grid gap-10 px-6 py-9 sm:px-10 sm:py-12 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-sm font-black text-primary-foreground">9+</span>
              <span className="font-display text-2xl font-bold tracking-[-.06em]">{base}{rest.length > 0 && <span className="text-gold">+</span>}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">{site.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[.14em] text-foreground/65">
              <span className="size-1.5 rounded-full bg-gold" /> {site.season}
            </div>
          </div>
          <div className="md:justify-self-end">
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Explore the index</p>
            <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="group inline-flex items-center gap-1.5 text-sm text-foreground/70 transition hover:text-gold">
                  {link.label}<ArrowUpRight className="size-3 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/[.08] px-6 py-4 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© {new Date().getFullYear()} {site.name} · Independent fan project</p>
          <p>Not affiliated with or endorsed by EA SPORTS.</p>
        </div>
      </div>
    </footer>
  )
}
