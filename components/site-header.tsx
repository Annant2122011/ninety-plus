'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { CommandPalette } from '@/components/command-palette'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Home', index: '01' },
  { href: '/players', label: 'Players', index: '02' },
  { href: '/news', label: 'Updates', index: '03' },
  { href: '/events', label: 'Events', index: '04' },
  { href: '/codes', label: 'Codes', index: '05' },
  { href: '/lineup', label: 'Squad', index: '06' },
]

export function SiteHeader({ siteName, announcement }: { siteName: string; announcement?: string }) {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    if (!drawerOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  const [base, ...rest] = siteName.split('+')

  return (
    <>
      <header className="relative z-50 px-4 pt-4 sm:px-6">
        {announcement && (
          <div className="page-shell mb-3 flex items-center justify-center gap-2 text-center text-[10px] text-foreground/55 sm:text-xs">
            <span className="size-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_12px_rgba(214,251,112,.65)]" />
            <span className="truncate">{announcement}</span>
          </div>
        )}
        <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0e130f]/85 px-4 shadow-[0_16px_50px_rgba(0,0,0,.28)] backdrop-blur-2xl sm:px-5">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${siteName} home`}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-sm font-black tracking-[-.08em] text-primary-foreground">
              9+
            </span>
            <span className="leading-none">
              <span className="block font-display text-[18px] font-bold tracking-[-.065em] text-foreground">
                {base}{rest.length > 0 && <span className="text-gold">+</span>}
              </span>
              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[.2em] text-muted-foreground">FC Mobile index</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-[12px] font-medium transition duration-200',
                  isActive(item.href) ? 'bg-white/[.075] text-foreground' : 'text-foreground/55 hover:bg-white/[.045] hover:text-foreground',
                )}
              >
                {isActive(item.href) && <span className="absolute inset-x-3 bottom-0 h-px bg-gold/80" />}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <CommandPalette />
            <Link href="/codes" className="button-primary hidden h-10 min-h-10 px-4 text-xs sm:inline-flex">
              Get rewards <ArrowUpRight className="size-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[.035] text-foreground transition hover:border-gold/40 xl:hidden"
              aria-label="Open navigation"
              aria-expanded={drawerOpen}
            >
              <Menu className="size-4.5" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm xl:hidden" onMouseDown={(event) => event.target === event.currentTarget && setDrawerOpen(false)}>
          <aside className="drawer-in absolute right-0 top-0 flex h-full w-[min(88vw,420px)] flex-col border-l border-white/10 bg-[#0d120e] p-6 shadow-[-30px_0_100px_rgba(0,0,0,.5)]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Navigate NINETY+</span>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close navigation" className="grid size-10 place-items-center rounded-full border border-white/10 text-foreground/70 hover:bg-white/5">
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-12">
              <p className="display-title text-4xl">The game,<br /><span className="text-gold">in focus.</span></p>
              <nav aria-label="Mobile navigation" className="mt-8 divide-y divide-white/[.08]">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-muted-foreground">{item.index}</span>
                      <span className={cn('font-display text-2xl font-medium tracking-tight', isActive(item.href) ? 'text-gold' : 'text-foreground/80 group-hover:text-foreground')}>{item.label}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                ))}
              </nav>
            </div>
            <div className="mt-auto border-t border-white/10 pt-5 text-xs leading-relaxed text-muted-foreground">
              Independent FC Mobile reference. Not affiliated with EA SPORTS.
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
