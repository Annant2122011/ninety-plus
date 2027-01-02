'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, SlidersHorizontal, X, LoaderCircle, ArrowDown } from 'lucide-react'
import { PlayerCard } from '@/components/player-card'
import { cn } from '@/lib/utils'
import type { PlayerCardData } from '@/lib/players'

const GROUPS = ['All', 'Attack', 'Midfield', 'Defence', 'Keeper'] as const
const MIN_OVR_OPTIONS = [
  { label: 'Any OVR', value: 0 },
  { label: '100+', value: 100 },
  { label: '105+', value: 105 },
  { label: '110+', value: 110 },
  { label: '115+', value: 115 },
  { label: '120+', value: 120 },
  { label: '122+', value: 122 },
  { label: '124', value: 124 },
] as const
const SORTS = [
  { label: 'Highest OVR', key: 'ovr' },
  { label: 'Pace', key: 'pace' },
  { label: 'Shooting', key: 'shooting' },
  { label: 'Passing', key: 'passing' },
  { label: 'Dribbling', key: 'dribbling' },
  { label: 'Defending', key: 'defending' },
  { label: 'Physical', key: 'physical' },
] as const
type SortKey = (typeof SORTS)[number]['key']
const SELECT_CLASS = 'h-10 rounded-full border border-white/10 bg-[#0c110d] px-3.5 text-xs text-foreground outline-none transition focus:border-gold/50'

export function PlayerExplorer({ players: initialPlayers, total: initialTotal }: { players: PlayerCardData[]; total: number }) {
  const [players, setPlayers] = useState(initialPlayers)
  const [total, setTotal] = useState(initialTotal)
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All')
  const [minOvr, setMinOvr] = useState<number>(0)
  const [sort, setSort] = useState<SortKey>('ovr')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const initialRender = useRef(true)

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setError('')
      const params = new URLSearchParams({
        page: '1',
        pageSize: '48',
        search: query,
        positionGroup: group,
        minOvr: String(minOvr),
        sort,
      })
      try {
        const response = await fetch(`/api/players?${params.toString()}`, { signal: controller.signal })
        if (!response.ok) throw new Error('Player search is unavailable. Try again.')
        const result = await response.json() as { players: PlayerCardData[]; total: number }
        setPlayers(result.players)
        setTotal(result.total)
        setPage(1)
      } catch (err) {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Could not load players.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 220)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, group, minOvr, sort])

  async function loadMore() {
    if (loadingMore || loading || players.length >= total) return
    setLoadingMore(true)
    setError('')
    const nextPage = page + 1
    const params = new URLSearchParams({
      page: String(nextPage),
      pageSize: '48',
      search: query,
      positionGroup: group,
      minOvr: String(minOvr),
      sort,
    })
    try {
      const response = await fetch(`/api/players?${params.toString()}`)
      if (!response.ok) throw new Error('Could not load the next page.')
      const result = await response.json() as { players: PlayerCardData[]; total: number }
      setPlayers((current) => [...current, ...result.players])
      setTotal(result.total)
      setPage(nextPage)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load more players.')
    } finally {
      setLoadingMore(false)
    }
  }

  const hasFilters = query.length > 0 || group !== 'All' || minOvr > 0 || sort !== 'ovr'

  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-sm">
            <label htmlFor="player-search" className="sr-only">Search FC Mobile cards</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="player-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${initialTotal.toLocaleString()} FC Mobile cards, players or events…`}
              className="h-12 w-full rounded-full border border-white/10 bg-black/20 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/65 focus:border-gold/45"
            />
          </div>
          <div className="hide-scrollbar flex min-w-0 gap-1 overflow-x-auto rounded-full border border-white/[.07] bg-black/15 p-1" role="group" aria-label="Filter by position group">
            {GROUPS.map((item) => <button key={item} type="button" onClick={() => setGroup(item)} aria-pressed={group === item} className={cn(
              'shrink-0 rounded-full px-4 py-2 text-xs font-medium transition duration-200',
              group === item ? 'bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(214,251,112,.13)]' : 'text-foreground/55 hover:text-foreground',
            )}>{item}</button>)}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[.08] pt-4">
          <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground"><SlidersHorizontal className="size-3.5" /> Refine</span>
          <label htmlFor="min-ovr" className="sr-only">Minimum OVR</label>
          <select id="min-ovr" value={minOvr} onChange={(event) => setMinOvr(Number(event.target.value))} className={SELECT_CLASS}>
            {MIN_OVR_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <label htmlFor="sort-by" className="sr-only">Sort by</label>
          <select id="sort-by" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className={SELECT_CLASS}>
            {SORTS.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
          </select>
          {hasFilters && (
            <button type="button" onClick={() => { setQuery(''); setGroup('All'); setMinOvr(0); setSort('ovr') }} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs text-muted-foreground transition hover:text-gold">
              <X className="size-3.5" /> Clear filters
            </button>
          )}
          <p role="status" className="ml-auto text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">
            {loading ? 'Updating…' : `${players.length.toLocaleString()} shown / ${total.toLocaleString()} cards`}
          </p>
        </div>
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-xs text-red-200">{error}</p>}

      {players.length === 0 && !loading ? (
        <div className="panel mt-5 px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold">No cards found.</p>
          <p className="mt-2 text-sm text-muted-foreground">Try another name, program or OVR range.</p>
        </div>
      ) : (
        <div className={cn('mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4', loading && 'opacity-60 transition-opacity')}>
          {players.map((player) => <PlayerCard key={player.slug} player={player} />)}
        </div>
      )}

      {players.length < total && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={loadMore} disabled={loadingMore || loading} className="button-ghost min-w-44 justify-center disabled:cursor-wait disabled:opacity-50">
            {loadingMore ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowDown className="size-4" />}
            {loadingMore ? 'Loading cards…' : `Load more · ${Math.min(48, total - players.length)}`}
          </button>
        </div>
      )}
    </div>
  )
}
