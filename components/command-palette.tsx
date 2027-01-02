'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Command, Search, X } from 'lucide-react'

const COMMANDS = [
  { href: '/', label: 'Overview', detail: 'The NINETY+ dashboard', keys: 'home dashboard' },
  { href: '/players', label: 'Player database', detail: 'Ratings, positions and face stats', keys: 'players cards search' },
  { href: '/news', label: 'News and updates', detail: 'Patch notes, guides and market reads', keys: 'articles updates' },
  { href: '/events', label: 'Events', detail: 'Live promos and upcoming events', keys: 'promos calendar' },
  { href: '/codes', label: 'Redeem codes', detail: 'Working rewards and expiry dates', keys: 'rewards promo' },
  { href: '/lineup', label: 'My squad', detail: 'Formation and starting XI', keys: 'team formation squad' },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      document.body.style.overflow = previous
      window.cancelAnimationFrame(frame)
    }
  }, [open])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return COMMANDS
    return COMMANDS.filter((item) =>
      `${item.label} ${item.detail} ${item.keys}`.toLowerCase().includes(needle),
    )
  }, [query])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Open search and quick navigation"
        className="group inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-3.5 text-xs text-foreground/60 transition hover:border-gold/35 hover:bg-white/[.06] hover:text-foreground"
      >
        <Search className="size-3.5" aria-hidden />
        <span className="hidden sm:inline">Jump to</span>
        <kbd className="ml-1 hidden items-center gap-1 rounded-md border border-white/10 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-foreground/55 sm:inline-flex">
          <Command className="size-2.5" /> K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            className="w-full max-w-xl overflow-hidden rounded-[1.4rem] border border-white/12 bg-[#101510] shadow-[0_32px_120px_rgba(0,0,0,.72)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5">
              <Search className="size-4 shrink-0 text-gold" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && filtered[0]) window.location.assign(filtered[0].href)
                }}
                placeholder="Search pages and sections..."
                className="h-16 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-muted-foreground transition hover:bg-white/5 hover:text-foreground" aria-label="Close search">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex items-center justify-between px-5 pb-2 pt-4 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">
              <span>Quick navigation</span>
              <span>{filtered.length} destinations</span>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length ? filtered.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition hover:bg-white/[.055] ${index === 0 ? 'bg-white/[.025]' : ''}`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground">{item.label}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">{item.detail}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </Link>
              )) : (
                <p className="px-4 py-10 text-center text-sm text-muted-foreground">No destination matches “{query}”.</p>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[10px] text-muted-foreground">
              <span>Navigate with search</span>
              <span>ESC to close · ENTER to open first result</span>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
