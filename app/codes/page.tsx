import type { Metadata } from 'next'
import { ChevronDown, Gift, ShieldCheck, TicketCheck } from 'lucide-react'
import { CopyCode } from '@/components/copy-code'
import { StatusPill } from '@/components/status-pill'
import { getCodes } from '@/lib/cms'
import { formatDate } from '@/lib/players'

export const metadata: Metadata = {
  title: 'Redeem codes',
  description: 'Working FC Mobile redeem codes with rewards and expiry dates.',
}

const STEPS = [
  ['Copy exactly', 'Codes are case-sensitive. Use the copy control so you do not lose a character.'],
  ['Open redemption', 'Visit the FC Mobile redemption page and sign in with the account linked to your game.'],
  ['Claim the reward', 'Submit the code, then check your in-game inbox for the reward.'],
]

export default async function CodesPage() {
  const codes = await getCodes()
  const active = codes.filter((code) => code.data.state === 'active')
  const expired = codes.filter((code) => code.data.state !== 'active')

  return (
    <div className="page-shell pb-10 pt-12 sm:pt-16">
      <header className="relative mb-9 overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0e140f] px-6 py-8 sm:px-10 sm:py-10">
        <div aria-hidden className="grid-field absolute inset-0 opacity-55" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow"><Gift className="size-3.5" /> Reward terminal / 05</p>
            <h1 className="display-title mt-5 text-5xl sm:text-6xl">Claim your<br /><span className="text-gold">next reward.</span></h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">A clean list of redeem codes, what they unlock and when they expire. Check back when new drops land.</p>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-gold/[.06] px-5 py-4">
            <p className="font-display text-4xl font-semibold tracking-[-.07em] text-gold">{active.length.toString().padStart(2, '0')}</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground">Active codes</p>
          </div>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div><p className="eyebrow">Available now</p><h2 className="display-title mt-2 text-3xl">Active rewards</h2></div>
            <StatusPill state="active" label={`${active.length} ready`} />
          </div>
          <ul className="space-y-3">
            {active.map((code, index) => (
              <li key={code.slug} className="spotlight-card panel flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="relative z-10 min-w-0">
                  <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground"><span className="text-gold">N+ / {String(index + 1).padStart(2, '0')}</span><span className="text-foreground/20">/</span><span>{code.data.expires ? `Expires ${formatDate(code.data.expires)}` : 'No expiry listed'}</span></div>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-.035em]">{code.data.reward}</h3>
                  {code.data.note && <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted-foreground">{code.data.note}</p>}
                </div>
                <div className="relative z-10 shrink-0"><CopyCode code={code.data.code} /></div>
              </li>
            ))}
            {!active.length && <li className="panel px-6 py-14 text-center text-sm text-muted-foreground">No active codes are listed right now.</li>}
          </ul>

          {expired.length > 0 && (
            <section className="mt-12">
              <div className="mb-4 flex items-center justify-between"><div><p className="eyebrow">Archive</p><h2 className="display-title mt-2 text-2xl">Expired codes</h2></div><span className="text-xs text-muted-foreground">{expired.length} archived</span></div>
              <div className="panel divide-y divide-white/[.07]">
                {expired.map((code) => (
                  <div key={code.slug} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div><p className="font-medium text-foreground/70">{code.data.reward}</p><p className="mt-1 text-[10px] text-muted-foreground">Added {formatDate(code.data.added)}{code.data.expires ? ` · expired ${formatDate(code.data.expires)}` : ''}</p></div>
                    <CopyCode code={code.data.code} expired />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4 xl:sticky xl:top-28 xl:self-start">
          <section className="panel p-5 sm:p-6">
            <p className="eyebrow"><TicketCheck className="size-3.5" /> Redemption guide</p>
            <div className="mt-5 space-y-4">
              {STEPS.map(([title, detail], index) => (
                <div key={title} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/[.07] font-mono text-[10px] text-gold">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-white/[.08] pt-4 text-[11px] leading-5 text-muted-foreground">Some codes are region-limited or account-specific. A code can also stop working before its listed expiry if its redemption limit is reached.</p>
          </section>
          <section className="panel p-5">
            <p className="eyebrow"><ShieldCheck className="size-3.5" /> Keep in mind</p>
            <details className="group mt-3 border-b border-white/[.08] py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm text-foreground/85">Why did a code fail?<ChevronDown className="size-4 text-muted-foreground transition group-open:rotate-180" /></summary>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">It may have expired, reached its claim limit, or already been redeemed on your account.</p>
            </details>
            <details className="group py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm text-foreground/85">Are codes guaranteed? <ChevronDown className="size-4 text-muted-foreground transition group-open:rotate-180" /></summary>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">NINETY+ tracks published code details, but redemption is ultimately controlled by EA and can vary by account or region.</p>
            </details>
          </section>
        </aside>
      </div>
    </div>
  )
}
