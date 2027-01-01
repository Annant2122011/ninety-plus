'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Overview' },
  { href: '/news', label: 'News' },
  { href: '/players', label: 'Players' },
  { href: '/events', label: 'Events' },
  { href: '/codes', label: 'Codes' },
  { href: '/lineup', label: 'My squad' },
]

function Wordmark({ name }: { name: string }) {
  const [base, ...rest] = name.split('+')
  return (
    <span className="font-display text-[21px] font-extrabold leading-none tracking-[-0.04em] text-foreground">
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
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50">
      {announcement && (
        <div className="border-b border-line bg-[#111710]">
          <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-5 py-2 text-xs text-foreground/75">
            <span className="size-1.5 shrink-0 rounded-full bg-mint" aria-hidden />
            <span className="truncate">{announcement}</span>
          </div>
        </div>
      )}
      <div className="border-b border-line bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-5 px-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
            aria-label={`${siteName} home`}
          >
            <Wordmark name={siteName} />
            <span className="hidden border-l border-line pl-3 text-[10px] font-medium tracking-[0.12em] text-muted-foreground sm:inline">
              FC MOBILE DATABASE
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-3 py-2 text-[13px] font-medium transition-colors',
                  isActive(item.href)
                    ? 'bg-surface-2 text-foreground'
                    : 'text-muted-foreground hover:bg-surface hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-foreground/80 transition hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-background px-5 pb-4 pt-2 lg:hidden">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-xl px-3 py-3 text-sm font-medium transition-colors',
                    isActive(item.href) ? 'bg-surface-2 text-gold' : 'text-foreground/75 hover:bg-surface',
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
