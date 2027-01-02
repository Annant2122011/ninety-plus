'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SpotlightSurface } from '@/components/spotlight-surface'
import { STAT_KEYS, statLabels, type PlayerCardData } from '@/lib/players'
import { cn } from '@/lib/utils'

export function PlayerCard({ player, className }: { player: PlayerCardData; className?: string }) {
  const labels = statLabels(player.position)
  const [imageFailed, setImageFailed] = useState(false)
  const portrait = player.portraitUrl

  return (
    <Link href={`/players/${player.slug}`} className="group block h-full" aria-label={`${player.name}, ${player.ovr} rated ${player.position}`}>
      <SpotlightSurface className={cn('relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[1.55rem] border border-white/10 bg-[#101711] p-3 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#d6fb70]/40 group-hover:shadow-[0_18px_55px_rgba(0,0,0,.35)] sm:p-4', className)}>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(214,251,112,.15),transparent_58%),linear-gradient(145deg,rgba(255,255,255,.055),transparent_40%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[.045] to-transparent" />

        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="rounded-xl border border-white/10 bg-black/35 px-2.5 py-2 backdrop-blur-md">
            <p className="font-display text-[2.65rem] font-bold leading-[.82] tracking-[-.09em] text-[#e4ff9a]">{player.ovr}</p>
            <p className="mt-2 text-[10px] font-black uppercase tracking-[.2em] text-white/75">{player.position}</p>
          </div>
          <div className="flex max-w-[58%] flex-col items-end gap-1.5">
            <span className="rounded-full border border-[#d6fb70]/25 bg-[#d6fb70]/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[.16em] text-[#d6fb70]">FC 27 · {player.gender.startsWith('Women') ? 'W' : 'M'}</span>
            <span className="max-w-full truncate rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[9px] text-white/65">{player.league || player.program}</span>
            <span className="inline-flex items-center gap-1 text-[9px] text-white/45"><Sparkles className="size-3" /> {player.skillMoves}★ skill</span>
          </div>
        </div>

        <div className="relative mx-auto mt-1 flex h-[188px] w-full max-w-[230px] items-end justify-center">
          <div aria-hidden className="absolute bottom-1 h-28 w-4/5 rounded-full bg-[#d6fb70]/10 blur-2xl transition group-hover:bg-[#d6fb70]/20" />
          {!imageFailed && portrait ? (
            <img
              src={portrait}
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="relative z-10 h-full max-w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgba(0,0,0,.45)] transition duration-500 group-hover:scale-[1.035]"
            />
          ) : (
            <div className="relative z-10 mb-3 flex size-32 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#28362a] to-[#111a12] font-display text-4xl font-bold tracking-[-.08em] text-[#d6fb70]">
              {player.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
            </div>
          )}
          <div aria-hidden className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        <div className="relative z-10 mt-3 min-w-0 text-center">
          <h3 className="truncate font-display text-[1.08rem] font-bold leading-tight tracking-[-.04em] text-white transition group-hover:text-[#e4ff9a]">{player.name}</h3>
          <p className="mt-1 truncate text-[10px] text-white/48">{player.club} <span className="px-1 text-white/20">·</span> {player.nation}</p>
          {player.alternatePositions.length > 0 && (
            <p className="mt-1 truncate text-[8px] font-semibold uppercase tracking-[.12em] text-white/35">Also {player.alternatePositions.join(' · ')}</p>
          )}
        </div>

        <dl className="relative z-10 mt-auto grid grid-cols-3 gap-x-2 gap-y-2.5 border-t border-white/[.09] pt-3">
          {STAT_KEYS.map((key) => (
            <div key={key} className="text-center">
              <dd className="font-display text-lg font-bold leading-none tracking-[-.04em] text-white">{player[key]}</dd>
              <dt className="mt-1 text-[8px] font-semibold uppercase tracking-[.15em] text-white/38">{labels[key]}</dt>
            </div>
          ))}
        </dl>
        <ArrowUpRight className="absolute bottom-3 right-3 z-10 size-3.5 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d6fb70]" />
      </SpotlightSurface>
    </Link>
  )
}
