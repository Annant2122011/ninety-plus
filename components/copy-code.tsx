'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyCode({
  code,
  expired = false,
  className,
}: {
  code: string
  expired?: boolean
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setFailed(false)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setFailed(true)
      window.setTimeout(() => setFailed(false), 2400)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      disabled={expired}
      aria-label={expired ? `${code} (expired)` : `Copy redeem code ${code}`}
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition',
        expired
          ? 'cursor-not-allowed border-line bg-background/40 text-muted-foreground'
          : 'border-gold/35 bg-background/60 text-foreground hover:border-gold hover:bg-gold/10',
        className,
      )}
    >
      <span className="font-display text-[17px] font-black uppercase tracking-[0.16em]">
        {code}
      </span>
      <span
        className={cn(
          'inline-flex size-7 items-center justify-center rounded-lg',
          expired ? 'bg-foreground/5' : 'bg-gold/15 text-gold group-hover:bg-gold group-hover:text-primary-foreground',
        )}
      >
        {copied ? (
          <Check className="size-3.5" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
      </span>
      <span className="sr-only" role="status">
        {copied ? 'Copied' : failed ? 'Copy failed — select the code manually' : ''}
      </span>
    </button>
  )
}
