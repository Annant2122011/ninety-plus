'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PlayerCard } from '@/components/player-card'
import { cn } from '@/lib/utils'
import type { PlayerCardData } from '@/lib/players'

const GROUPS: Array<{ label: string; test: (player: PlayerCardData) => boolean }> = [
  { label: 'All', test: () => true },
  { label: 'Attack', test: (p) => ['ST', 'LW', 'RW', 'CAM'].includes(p.position) },
  { label: 'Midfield', test: (p) => ['CM', 'CDM', 'LM', 'RM'].includes(p.position) },
  { label: 'Defence', test: (p) => ['CB', 'LB', 'RB'].includes(p.position) },
  { label: 'Keeper', test: (p) => p.position === 'GK' },
]

const SORTS = [
  { label: 'Highest OVR', key: 'ovr' },
  { label: 'Pace', key: 'pace' },
  { label: 'Shooting', key: 'shooting' },
  { label: 'Passing', key: 'passing' },
  { label: 'Defending', key: 'defending' },
] as const

type SortKey = (typeof SORTS)[number]['key']
const SELECT_CLASS = 'h-10 rounded-full border border-white/10 bg-[#0c110d] px-3.5 text-xs text-foreground outline-none transition focus:border-gold/50'

export function PlayerExplorer({ players }: { players: PlayerCardData[] }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const [program, setProgram] = useState('All')
  const [sort, setSort] = useState<SortKey>('ovr')

  const programs = useMemo(() => ['All', ...Array.from(new Set(players.map((player) => player.program)))], [players])
  const results = useMemo(() => {
    const activeGroup = GROUPS.find((item) => item.label === group) ?? GROUPS[0]
    const needle = query.trim().toLowerCase()
    return players
      .filter(activeGroup.test)
      .filter((player) => program === 'All' || player.program === program)
      .filter((player) => !needle || `${player.name} ${player.club} ${player.nation} ${player.position}`.toLowerCase().includes(needle))
      .sort((a, b) => b[sort] - a[sort] || b.ovr - a.ovr)
  }, [players, query, group, program, sort])

  const hasFilters = query.length > 0 || group !== 'All' || program !== 'All'

  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-sm">
            <label htmlFor="player-search" className="sr-only">Search players</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="player-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search player, club or nation..."
              className="h-12 w-full rounded-full border border-white/10 bg-black/20 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/65 focus:border-gold/45"
            />
          </div>
          <div className="hide-scrollbar flex min-w-0 gap-1 overflow-x-auto rounded-full border border-white/[.07] bg-black/15 p-1" role="group" aria-label="Filter by position">
            {GROUPS.map((item) => (
              <button key={item.label} type="button" onClick={() => setGroup(item.label)} aria-pressed={group === item.label} className={cn(
                'shrink-0 rounded-full px-4 py-2 text-xs font-medium transition duration-200',
                group === item.label ? 'bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(214,251,112,.13)]' : 'text-foreground/55 hover:text-foreground',
              )}>{item.label}</button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/[.08] pt-4">
          <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground"><SlidersHorizontal className="size-3.5" /> Refine</span>
          <div className="flex items-center gap-2">
            <label htmlFor="program-filter" className="sr-only">Program</label>
            <select id="program-filter" value={program} onChange={(event) => setProgram(event.target.value)} className={SELECT_CLASS}>
              {programs.map((item) => <option key={item} value={item}>{item === 'All' ? 'All programs' : item}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort-by" className="sr-only">Sort by</label>
            <select id="sort-by" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className={SELECT_CLASS}>
              {SORTS.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
            </select>
          </div>
          {hasFilters && (
            <button type="button" onClick={() => { setQuery(''); setGroup('All'); setProgram('All') }} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs text-muted-foreground transition hover:text-gold">
              <X className="size-3.5" /> Clear filters
            </button>
          )}
          <p role="status" className="ml-auto text-[10px] font-medium uppercase tracking-[.16em] text-muted-foreground">{results.length} <span className="text-foreground/25">/</span> {players.length} players</p>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="panel mt-5 px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold">No players found.</p>
          <p className="mt-2 text-sm text-muted-foreground">Try another name or loosen the filters.</p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {results.map((player) => <PlayerCard key={player.slug} player={player} />)}
        </div>
      )}
    </div>
  )
}
