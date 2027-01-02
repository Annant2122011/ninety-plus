'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { STAT_KEYS, statLabels, type PlayerCardData } from '@/lib/players'
import { cn } from '@/lib/utils'

const PROGRAM_FRAMES: Record<string, string> = {
  Base: 'border-white/20',
  TOTY: 'border-[#f6d27a]/45',
  TOTS: 'border-[#7de2d1]/45',
  Icon: 'border-[#ead8b2]/55',
  Hero: 'border-[#e9bd75]/45',
  Rare: 'border-[#e9bc5c]/45',
  Gold: 'border-[#d9c08a]/45',
  Event: 'border-[#91a8ff]/40',
}

export function PlayerCard({ player, className }: { player: PlayerCardData; className?: string }) {
  const labels = statLabels(player.position)
  const [cardImageFailed, setCardImageFailed] = useState(false)
  const [backgroundFailed, setBackgroundFailed] = useState(false)
  const [portraitFailed, setPortraitFailed] = useState(false)
  const hasCardArt = Boolean(player.cardImageUrl && !cardImageFailed && !portraitFailed)
  const frameClass = PROGRAM_FRAMES[player.program] ?? 'border-white/10'

  return (
    <Link href={`/players/${player.slug}`} className="group block h-full" aria-label={`${player.name}, ${player.ovr} rated ${player.position}, ${player.programName ?? player.program}`}>
      <SpotlightSurface className={cn('relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-[1.45rem] border bg-[#101711] p-3 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#d6fb70]/55 group-hover:shadow-[0_18px_55px_rgba(0,0,0,.38)] sm:p-4', frameClass, className)}>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(214,251,112,.10),transparent_54%),linear-gradient(145deg,rgba(255,255,255,.055),transparent_43%)]" />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[8px] font-black uppercase tracking-[.2em] text-white/45">NINETY+ / FC MOBILE 27</span>
          <span className="max-w-[58%] truncate rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[.12em] text-[#e4ff9a]">{player.programName ?? player.program}</span>
        </div>

        <div className="relative mx-auto mt-3 flex aspect-[.72] w-full max-w-[238px] items-center justify-center overflow-hidden rounded-[1.15rem] border border-white/10 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,.12),transparent_42%),linear-gradient(155deg,#26312b,#0b100d_72%)] shadow-[0_16px_35px_rgba(0,0,0,.3)]">
          {player.cardBackgroundUrl && !backgroundFailed && (
            <img
              src={player.cardBackgroundUrl}
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setBackgroundFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {hasCardArt ? (
            <>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
              <div className="absolute left-3 top-3 z-20">
                <p className="font-display text-[2.15rem] font-black leading-[.85] tracking-[-.09em] text-white drop-shadow-[0_2px_5px_rgba(0,0,0,.65)]">{player.ovr}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[.15em] text-white drop-shadow">{player.position}</p>
              </div>
              <img
                src={player.cardImageUrl}
                alt={`${player.name} FC Mobile card render`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setCardImageFailed(true)}
                className="absolute inset-x-0 top-[5%] z-10 h-[78%] w-full object-contain object-bottom drop-shadow-[0_12px_14px_rgba(0,0,0,.35)] transition duration-500 group-hover:scale-[1.035]"
              />
              <div className="absolute inset-x-2 bottom-2 z-20 text-center">
                <p className="truncate font-display text-[1.05rem] font-black uppercase tracking-[-.04em] text-white drop-shadow-[0_2px_5px_rgba(0,0,0,.85)]">{player.name}</p>
                <p className="mt-0.5 truncate text-[8px] font-bold uppercase tracking-[.18em] text-white/80">{player.position} · {player.programName ?? player.program}</p>
              </div>
            </>
          ) : !portraitFailed && player.portraitUrl ? (
            <>
              <div className="absolute left-3 top-3 z-20">
                <p className="font-display text-4xl font-black leading-none tracking-[-.08em] text-[#e4ff9a]">{player.ovr}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[.16em] text-white/80">{player.position}</p>
              </div>
              <img
                src={player.portraitUrl}
                alt={`${player.name} player render`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="relative z-10 h-[82%] max-w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgba(0,0,0,.45)]"
              />
              <p className="absolute inset-x-2 bottom-3 z-20 truncate text-center font-display text-sm font-black uppercase text-white">{player.name}</p>
            </>
          ) : (
            <div className="relative z-10 flex size-32 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#28362a] to-[#111a12] font-display text-4xl font-bold tracking-[-.08em] text-[#d6fb70]">
              {player.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
            </div>
          )}
        </div>

        <div className="relative z-10 mt-3 min-w-0 text-center">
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
        <div className="relative z-10 mt-2 flex items-center justify-between gap-2">
          {player.renderzUrl ? <span className="truncate text-[8px] font-semibold uppercase tracking-[.13em] text-white/30">RenderZ card #{player.cardId}</span> : <span />}
          <ArrowUpRight className="size-3.5 shrink-0 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d6fb70]" />
        </div>
      </SpotlightSurface>
    </Link>
  )
}
