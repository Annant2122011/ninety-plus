import Link from 'next/link'
import type { SiteInfo } from '@/lib/cms'

const READ_LINKS = [
  { href: '/news', label: 'News' },
  { href: '/players', label: 'Player database' },
  { href: '/events', label: 'Ongoing events' },
  { href: '/codes', label: 'Redeem codes' },
  { href: '/lineup', label: 'Current lineup' },
]

const DESK_LINKS = [
  { href: '/studio', label: 'AI Studio' },
  { href: '/studio#manage', label: 'Manage content' },
  { href: '/studio#chat', label: 'Ask the desk' },
]

export function SiteFooter({ site }: { site: SiteInfo }) {
  const [base, ...rest] = site.name.split('+')

  return (
    <footer className="mt-24 border-t border-line bg-[#0a0c11]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block">
            <span className="font-display text-2xl font-black uppercase leading-none tracking-tight">
              {base}
              {rest.length > 0 && <span className="text-gold">+</span>}
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.tagline}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/70">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {site.season}
          </p>
        </div>

        <nav aria-label="Site sections">
          <h2 className="eyebrow">Read</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {READ_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/70 transition hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="The desk">
          <h2 className="eyebrow">The desk</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {DESK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/70 transition hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            {new Date().getFullYear()} {site.name} · Independent fan project
          </p>
          <p>Not affiliated with or endorsed by EA SPORTS</p>
        </div>
      </div>
    </footer>
  )
}
