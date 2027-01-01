import type { Metadata } from 'next'
import { CopyCode } from '@/components/copy-code'
import { StatusPill } from '@/components/status-pill'
import { getCodes } from '@/lib/cms'
import { formatDate } from '@/lib/players'

export const metadata: Metadata = {
  title: 'Redeem codes',
  description:
    'Working FC Mobile redeem codes with rewards and expiry dates, checked and updated by the desk. Copy a code and redeem it in game.',
}

const STEPS = [
  'Copy a code with the copy button — codes are case-sensitive, so paste them exactly as shown.',
  'Open the redemption screen in FC Mobile and paste the code into the input.',
  'Confirm, then check your in-game inbox. Rewards usually arrive within a few minutes.',
  'If a code is rejected, it has probably expired or already been used on your account.',
]

export default async function CodesPage() {
  const codes = await getCodes()
  const active = codes.filter((code) => code.data.state === 'active')
  const expired = codes.filter((code) => code.data.state !== 'active')

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Redeem codes</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">Free rewards, while they last.</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Every code on the board is checked before it is published. Copy one, redeem it in game,
          and check back — new codes land here first and are marked expired as soon as they stop
          working.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="display-title text-3xl">Active codes</h2>
            <StatusPill state="active" label={`${active.length} live`} />
          </div>

          <ul className="mt-5 space-y-3">
            {active.map((code) => (
              <li
                key={code.slug}
                className="panel flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-foreground">
                    {code.data.reward}
                  </p>
                  {code.data.note && (
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {code.data.note}
                    </p>
                  )}
                  <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-mint">
                    {code.data.expires
                      ? `Expires ${formatDate(code.data.expires)}`
                      : 'No expiry listed'}
                  </p>
                </div>
                <CopyCode code={code.data.code} />
              </li>
            ))}
            {active.length === 0 && (
              <li className="panel px-6 py-14 text-center text-sm text-muted-foreground">
                No active codes right now. New codes are published here as soon as they drop.
              </li>
            )}
          </ul>

          {expired.length > 0 && (
            <section className="mt-14">
              <h2 className="eyebrow">Expired</h2>
              <div className="panel mt-4 divide-y divide-line">
                {expired.map((code) => (
                  <div
                    key={code.slug}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold uppercase tracking-tight text-foreground/70">
                        {code.data.reward}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Added {formatDate(code.data.added)}
                        {code.data.expires ? ` · expired ${formatDate(code.data.expires)}` : ''}
                      </p>
                    </div>
                    <CopyCode code={code.data.code} expired />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="panel p-5 sm:p-6">
            <p className="eyebrow">How to redeem</p>
            <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
              {STEPS.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display text-[10px] font-black text-gold">
                    {STEPS.indexOf(step) + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted-foreground">
              One redeem per account unless the note says otherwise. Codes are added by the desk
              only when they can be verified — if a code stops working, it moves to the expired
              list.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
