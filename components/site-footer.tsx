import Link from 'next/link'
import type { SiteInfo } from '@/lib/cms'

const EXPLORE_LINKS = [
  { href: '/players', label: 'Player database' },
  { href: '/events', label: 'Events and promos' },
  { href: '/codes', label: 'Redeem codes' },
]

const GAME_LINKS = [
  { href: '/lineup', label: 'Current lineup' },
  { href: '/news', label: 'News and guides' },
  { href: '/', label: 'Overview' },
]

export function SiteFooter({ site }: { site: SiteInfo }) {
  const [base, ...rest] = site.name.split('+')
  return (
    <footer className="mt-24 border-t border-line bg-[#0b100c]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr] sm:py-14">
        <div>
          <Link href="/" className="inline-block">
            <span className="font-display text-2xl font-extrabold tracking-[-0.04em]">
              {base}{rest.length > 0 && <span className="text-gold">+</span>}
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{site.tagline}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-foreground/70">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden />
            {site.season}
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}><Link href={link.href} className="text-foreground/75 transition hover:text-gold">{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Your game">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Your game</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {GAME_LINKS.map((link) => (
              <li key={link.href}><Link href={link.href} className="text-foreground/75 transition hover:text-gold">{link.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · Independent fan project</p>
          <p>Not affiliated with or endorsed by EA SPORTS.</p>
        </div>
      </div>
    </footer>
  )
}
