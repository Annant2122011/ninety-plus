'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { STAT_KEYS, statLabels, type PlayerCardData } from '@/lib/players'
import { cn } from '@/lib/utils'

const PROGRAM_FRAMES: Record<string, string> = {
  Base: 'border-[#d6fb70]/20',
  TOTY: 'border-[#f6d27a]/35',
  TOTS: 'border-[#f6d27a]/35',
  Icon: 'border-[#ead8b2]/35',
  Hero: 'border-[#e9bd75]/35',
  Rare: 'border-[#e9bc5c]/35',
  Gold: 'border-[#d9c08a]/35',
  Event: 'border-[#79dfc2]/35',
}

export function PlayerCard({ player, className }: { player: PlayerCardData; className?: string }) {
  const labels = statLabels(player.position)
  const [cardImageFailed, setCardImageFailed] = useState(false)
  const [portraitFailed, setPortraitFailed] = useState(false)
  const hasCardArt = Boolean(player.cardImageUrl && !cardImageFailed)
  const frameClass = PROGRAM_FRAMES[player.program] ?? 'border-white/10'

  return (
    <Link href={`/players/${player.slug}`} className="group block h-full" aria-label={`${player.name}, ${player.ovr} rated ${player.position}`}>
      <SpotlightSurface className={cn('relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[1.55rem] border bg-[#101711] p-3 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#d6fb70]/55 group-hover:shadow-[0_18px_55px_rgba(0,0,0,.38)] sm:p-4', frameClass, className)}>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(214,251,112,.14),transparent_54%),linear-gradient(145deg,rgba(255,255,255,.055),transparent_43%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[.06] to-transparent" />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[8px] font-black uppercase tracking-[.2em] text-white/45">NINETY+ / FC 27</span>
          <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[.15em] text-[#e4ff9a]">{player.program || 'Base'}</span>
        </div>

        <div className="relative mx-auto mt-2 flex h-[238px] w-full max-w-[235px] items-center justify-center">
          <div aria-hidden className="absolute bottom-2 h-28 w-4/5 rounded-full bg-[#d6fb70]/10 blur-2xl transition group-hover:bg-[#d6fb70]/20" />
          {hasCardArt ? (
            <img
              src={player.cardImageUrl}
              alt={`${player.name} EA SPORTS FC 27 player card`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setCardImageFailed(true)}
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_16px_18px_rgba(0,0,0,.4)] transition duration-500 group-hover:scale-[1.035]"
            />
          ) : !portraitFailed && player.portraitUrl ? (
            <>
              <div className="absolute left-1 top-2 z-20 rounded-xl border border-white/10 bg-black/55 px-2.5 py-2 backdrop-blur-md">
                <p className="font-display text-3xl font-bold leading-none tracking-[-.08em] text-[#e4ff9a]">{player.ovr}</p>
                <p className="mt-1 text-[9px] font-black uppercase tracking-[.18em] text-white/75">{player.position}</p>
              </div>
              <img
                src={player.portraitUrl}
                alt={`${player.name} player portrait`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="relative z-10 h-full max-w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgba(0,0,0,.45)] transition duration-500 group-hover:scale-[1.035]"
              />
            </>
          ) : (
            <div className="relative z-10 mb-3 flex size-32 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#28362a] to-[#111a12] font-display text-4xl font-bold tracking-[-.08em] text-[#d6fb70]">
              {player.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
            </div>
          )}
        </div>

        <div className="relative z-10 mt-2 min-w-0 text-center">
          <h3 className="truncate font-display text-[1.05rem] font-bold leading-tight tracking-[-.04em] text-white transition group-hover:text-[#e4ff9a]">{player.name}</h3>
          <p className="mt-1 truncate text-[10px] text-white/50">{player.club} <span className="px-1 text-white/20">·</span> {player.nation}</p>
          <div className="mt-2 flex items-center justify-center gap-2 text-[9px] text-white/45">
            <span className="inline-flex items-center gap-1"><Sparkles className="size-3" /> {player.skillMoves}★ skills</span>
            <span aria-hidden className="text-white/20">/</span>
            <span>{player.weakFoot}★ weak foot</span>
          </div>
          {player.alternatePositions.length > 0 && (
            <p className="mt-1 truncate text-[8px] font-semibold uppercase tracking-[.12em] text-white/35">Also {player.alternatePositions.join(' · ')}</p>
          )}
        </div>

        <dl className="relative z-10 mt-auto grid grid-cols-3 gap-x-2 gap-y-2 border-t border-white/[.09] pt-3">
          {STAT_KEYS.map((key) => (
            <div key={key} className="text-center">
              <dd className="font-display text-lg font-bold leading-none tracking-[-.04em] text-white">{player[key]}</dd>
              <dt className="mt-1 text-[8px] font-semibold uppercase tracking-[.15em] text-white/38">{labels[key]}</dt>
            </div>
          ))}
        </dl>
        <ArrowUpRight className="absolute bottom-3 right-3 z-20 size-3.5 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d6fb70]" />
      </SpotlightSurface>
    </Link>
  )
}
