'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/news', label: 'News' },
  { href: '/players', label: 'Players' },
  { href: '/events', label: 'Events' },
  { href: '/codes', label: 'Codes' },
  { href: '/lineup', label: 'Lineup' },
]

function Wordmark({ name }: { name: string }) {
  const [base, ...rest] = name.split('+')
  return (
    <span className="font-display text-[22px] font-black uppercase leading-none tracking-tight text-foreground">
      {base}
      {rest.length > 0 && <span className="text-gold">+</span>}
    </span>
  )
}

export function SiteHeader({
  siteName,
  announcement,
}: {
  siteName: string
  announcement?: string
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50">
      {announcement && (
        <div className="border-b border-line bg-[#0b0d12]">
          <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/70">
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-mint" />
            </span>
            <span className="truncate">{announcement}</span>
          </div>
        </div>
      )}

      <div className="border-b border-line bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
          <Link
            href="/"
            className="flex items-baseline gap-2.5"
            onClick={() => setOpen(false)}
            aria-label={`${siteName} home`}
          >
            <Wordmark name={siteName} />
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.28em] text-muted-foreground lg:inline">
              FC Mobile desk
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'relative px-3.5 py-2 font-display text-[12px] font-bold uppercase tracking-[0.14em] transition-colors',
                  isActive(item.href)
                    ? 'text-gold'
                    : 'text-foreground/65 hover:text-foreground',
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-3.5 -bottom-px h-0.5 bg-gold" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/studio"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:brightness-110"
            >
              <Sparkles className="size-3.5" aria-hidden />
              AI Studio
            </Link>
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-line text-foreground/80 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-line px-5 pb-4 pt-2 md:hidden"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'block rounded-lg px-3 py-2.5 font-display text-sm font-bold uppercase tracking-[0.12em]',
                  isActive(item.href) ? 'bg-surface-2 text-gold' : 'text-foreground/75',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
