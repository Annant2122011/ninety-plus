import type { Metadata } from 'next'
import { Database } from 'lucide-react'
import { PlayerExplorer } from '@/components/player-explorer'
import { getPlayerPage } from '@/lib/cms'
import { toPlayerCard } from '@/lib/players'

export const metadata: Metadata = {
  title: 'FC Mobile player database',
  description: 'Explore the FC Mobile 27 card catalogue. Search every card version, compare 100+ OVR ratings, event programs, face stats, PlayStyles and weak foot.',
}

export default async function PlayersPage() {
  const { players, total } = await getPlayerPage({ page: 1, pageSize: 48 })
  const cards = players.map(toPlayerCard)
  const top = cards[0]

  return (
    <div className="page-shell pb-10 pt-12 sm:pt-16">
      <header className="relative mb-9 overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0e140f] px-6 py-8 sm:px-10 sm:py-10">
        <div aria-hidden className="grid-field absolute inset-0 opacity-55" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow"><Database className="size-3.5" /> FC MOBILE 27 / PLAYER CARDS</p>
            <h1 className="display-title mt-5 text-5xl sm:text-6xl">Know the card.<br /><span className="text-gold">Choose the player.</span></h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Browse individual FC Mobile card versions, including high-OVR event releases. Compare ratings, face stats, skill moves and weak foot before building your next team.</p>
          </div>
          <div className="flex gap-7 border-l border-white/10 pl-6">
            <div><p className="font-display text-4xl font-semibold tracking-[-.06em]">{total.toLocaleString()}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">Cards indexed</p></div>
            {top && <div><p className="font-display text-4xl font-semibold tracking-[-.06em] text-gold">{top.ovr}</p><p className="mt-1 text-[9px] uppercase tracking-[.17em] text-muted-foreground">Top OVR</p></div>}
          </div>
        </div>
      </header>
      <PlayerExplorer players={cards} total={total} />
    </div>
  )
}
