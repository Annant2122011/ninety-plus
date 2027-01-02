'use client'

import { useState } from 'react'
import { Check, Copy, LoaderCircle } from 'lucide-react'
import { useToast } from '@/components/toast-provider'
import { cn } from '@/lib/utils'

export function CopyCode({ code, expired = false, className }: { code: string; expired?: boolean; className?: string }) {
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const { showToast } = useToast()

  async function copy() {
    if (busy || expired) return
    setBusy(true)
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setFailed(false)
      showToast(`${code} copied to clipboard`)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setFailed(true)
      showToast('Clipboard access failed. Select the code manually.', 'info')
      window.setTimeout(() => setFailed(false), 2400)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      disabled={expired || busy}
      aria-label={expired ? `${code} (expired)` : `Copy redeem code ${code}`}
      className={cn(
        'group inline-flex min-h-11 items-center gap-3 rounded-full border px-4 py-2.5 text-left transition',
        expired ? 'cursor-not-allowed border-line bg-background/40 text-muted-foreground' : 'border-gold/25 bg-gold/[.055] text-foreground hover:border-gold/60 hover:bg-gold/10',
        className,
      )}
    >
      <span className="font-mono text-[13px] font-semibold tracking-[.12em]">{code}</span>
      <span className={cn('grid size-7 place-items-center rounded-full', expired ? 'bg-white/5' : 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-primary-foreground')}>
        {busy ? <LoaderCircle className="size-3.5 animate-spin" /> : copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </span>
      <span className="sr-only" role="status">{copied ? 'Copied' : failed ? 'Copy failed' : ''}</span>
    </button>
  )
}
