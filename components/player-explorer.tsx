'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PlayerCard } from '@/components/player-card'
import { cn } from '@/lib/utils'
import type { PlayerCardData } from '@/lib/players'

const GROUPS: Array<{ label: string; test: (player: PlayerCardData) => boolean }> = [
  { label: 'All', test: () => true },
  {
    label: 'Forwards',
    test: (player) => ['ST', 'LW', 'RW', 'CAM'].includes(player.position),
  },
  {
    label: 'Midfield',
    test: (player) => ['CM', 'CDM', 'LM', 'RM'].includes(player.position),
  },
  {
    label: 'Defence',
    test: (player) => ['CB', 'LB', 'RB'].includes(player.position),
  },
  { label: 'Keeper', test: (player) => player.position === 'GK' },
]

const SORTS = [
  { label: 'OVR', key: 'ovr' },
  { label: 'Pace', key: 'pace' },
  { label: 'Shooting', key: 'shooting' },
  { label: 'Passing', key: 'passing' },
  { label: 'Defending', key: 'defending' },
] as const

type SortKey = (typeof SORTS)[number]['key']

const SELECT_CLASS =
  'h-9 rounded-lg border border-line bg-background px-2.5 text-[13px] text-foreground outline-none focus-visible:border-gold/60'

export function PlayerExplorer({ players }: { players: PlayerCardData[] }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const [program, setProgram] = useState('All')
  const [sort, setSort] = useState<SortKey>('ovr')

  const programs = useMemo(
    () => ['All', ...Array.from(new Set(players.map((player) => player.program)))],
    [players],
  )

  const results = useMemo(() => {
    const activeGroup = GROUPS.find((item) => item.label === group) ?? GROUPS[0]
    const needle = query.trim().toLowerCase()

    return players
      .filter((player) => activeGroup.test(player))
      .filter((player) => program === 'All' || player.program === program)
      .filter(
        (player) =>
          !needle ||
          `${player.name} ${player.club} ${player.nation} ${player.position}`
            .toLowerCase()
            .includes(needle),
      )
      .sort((a, b) => b[sort] - a[sort] || b.ovr - a.ovr)
  }, [players, query, group, program, sort])

  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="player-search" className="sr-only">
              Search players
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              id="player-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, club, nation..."
              className="h-11 w-full rounded-full border border-line bg-background pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:border-gold/60"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by position">
            {GROUPS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setGroup(item.label)}
                aria-pressed={group === item.label}
                className={cn(
                  'rounded-full border px-3.5 py-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] transition',
                  group === item.label
                    ? 'border-gold bg-gold text-primary-foreground'
                    : 'border-line text-foreground/70 hover:border-gold/50 hover:text-foreground',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
          <div className="flex items-center gap-2">
            <label
              htmlFor="program-filter"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
            >
              Program
            </label>
            <select
              id="program-filter"
              value={program}
              onChange={(event) => setProgram(event.target.value)}
              className={SELECT_CLASS}
            >
              {programs.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-by"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
            >
              Sort by
            </label>
            <select
              id="sort-by"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className={SELECT_CLASS}
            >
              {SORTS.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <p
            role="status"
            className="ml-auto text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            {results.length} of {players.length} cards
          </p>
        </div>
      </div>

      {results.length === 0 ? (
        <p className="panel mt-6 px-6 py-14 text-center text-sm text-muted-foreground">
          No cards match those filters. Try clearing the search or switching position group.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {results.map((player) => (
            <PlayerCard key={player.slug} player={player} />
          ))}
        </div>
      )}
    </div>
  )
}
