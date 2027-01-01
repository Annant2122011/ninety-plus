import type { Metadata } from 'next'
import { PlayerExplorer } from '@/components/player-explorer'
import { getPlayers } from '@/lib/cms'
import { toPlayerCard } from '@/lib/players'

export const metadata: Metadata = {
  title: 'Player database',
  description:
    'FC Mobile player ratings, face stats, skill moves, weak foot and market prices — searchable and sortable.',
}

export default async function PlayersPage() {
  const players = await getPlayers()
  const cards = players.map(toPlayerCard)

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Player database</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">Every card that matters.</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          OVR, six face stats, skill moves, weak foot and current market price. Search by name,
          club or nation, filter by position, then sort by the stat you actually care about.
        </p>
      </header>

      <div className="mt-10">
        <PlayerExplorer players={cards} />
      </div>
    </div>
  )
}
