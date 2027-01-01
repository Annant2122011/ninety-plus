'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, getToolName, isToolUIPart } from 'ai/ui'
import { AlertTriangle, Check, Loader2, Send, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

const SUGGESTIONS = [
  'Publish a news post about the January patch: keepers got a reach buff and through balls were nerfed.',
  'Add redeem code NINETYFEB for 750 gems, expires 14 February.',
  'Set my lineup to a 4-2-3-1 built around Rodri and Bellingham.',
  'Which codes expire first? Then mark the expired ones.',
]

const TOOL_LABELS: Record<string, string> = {
  list_entries: 'Reading content',
  read_entry: 'Reading entry',
  save_news_post: 'Saving news post',
  save_player: 'Saving player',
  save_event: 'Saving event',
  save_redeem_code: 'Saving redeem code',
  set_lineup: 'Updating lineup',
  update_site_info: 'Updating site info',
  delete_entry: 'Deleting entry',
}

type ToolOutput = {
  ok?: boolean
  message?: string
  error?: string
  count?: number
  entries?: Array<{ slug: string }>
}

function describeOutput(output: ToolOutput | undefined): string {
  if (!output) return ''
  if (output.message) return output.message
  if (output.error) return output.error
  if (typeof output.count === 'number') {
    return output.entries?.length
      ? `${output.count} entries: ${output.entries.map((entry) => entry.slug).join(', ')}`
      : `${output.count} entries`
  }
  return ''
}

function ToolRow({
  name,
  pending,
  failed,
  detail,
}: {
  name: string
  pending: boolean
  failed: boolean
  detail?: string
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-xl border px-3 py-2',
        failed ? 'border-destructive/40 bg-destructive/5' : 'border-line bg-background/60',
      )}
    >
      <span
        className={cn(
          'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full',
          failed ? 'bg-destructive/15 text-destructive' : 'bg-gold/10 text-gold',
        )}
      >
        {pending ? (
          <Loader2 className="size-3 animate-spin" aria-hidden />
        ) : failed ? (
          <AlertTriangle className="size-3" aria-hidden />
        ) : (
          <Check className="size-3" aria-hidden />
        )}
      </span>
      <div className="min-w-0">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/80">
          {TOOL_LABELS[name] ?? name}
        </p>
        {detail && (
          <p
            className={cn(
              'mt-0.5 break-words text-[12px] leading-snug',
              failed ? 'text-destructive' : 'text-muted-foreground',
            )}
          >
            {detail}
          </p>
        )}
      </div>
    </div>
  )
}

export function StudioChat() {
  const router = useRouter()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const { messages, sendMessage, status, error, stop } = useChat({
    transport: new DefaultChatTransport({ api: '/api/ai/chat', body: { mode: 'studio' } }),
    onFinish: () => router.refresh(),
  })

  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  function submit(text: string) {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    sendMessage({ text: trimmed })
    setInput('')
  }

  return (
    <div className="flex h-[min(76vh,720px)] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#0c0e14] px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-gold/15 font-display text-[13px] font-black text-gold">
            G
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.14em]">
              The Gaffer
            </p>
            <p className="text-[11px] text-muted-foreground">
              Editor in chief · writes directly to the site
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <span
            className={cn(
              'size-1.5 rounded-full',
              busy ? 'animate-pulse bg-gold' : 'bg-mint',
            )}
            aria-hidden
          />
          {busy ? 'Working' : 'Ready'}
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5">
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="max-w-xl space-y-2">
              <p className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-foreground">
                Tell the Gaffer what to change.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                It can write news posts, add players, publish redeem codes, update events, set your
                lineup and edit site info. Every save is validated against the content schema before
                it goes live, and nothing is deleted unless you ask for it.
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => submit(suggestion)}
                  className="rounded-xl border border-line bg-background/60 px-3.5 py-3 text-left text-[13px] leading-snug text-foreground/80 transition hover:border-gold/50 hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div
              className={cn(
                'flex max-w-[92%] flex-col gap-2 sm:max-w-[85%]',
                message.role === 'user' && 'items-end',
              )}
            >
              {message.parts.map((part, index) => {
                if (part.type === 'text') {
                  if (!part.text) return null
                  return (
                    <div
                      key={index}
                      className={cn(
                        'whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        message.role === 'user'
                          ? 'rounded-br-md bg-gold text-primary-foreground'
                          : 'rounded-bl-md bg-surface-2 text-foreground/90',
                      )}
                    >
                      {part.text}
                    </div>
                  )
                }

                if (isToolUIPart(part)) {
                  const name = getToolName(part)
                  const output =
                    'output' in part ? (part.output as ToolOutput | undefined) : undefined
                  const failed =
                    part.state === 'output-error' ||
                    (part.state === 'output-available' && output?.ok === false)
                  const pending =
                    part.state === 'input-streaming' ||
                    part.state === 'input-available' ||
                    part.state === 'approval-requested'
                  const detail =
                    part.state === 'output-error'
                      ? part.errorText
                      : failed
                        ? (output?.error ?? 'The change was not saved.')
                        : describeOutput(output)

                  return (
                    <ToolRow
                      key={part.toolCallId}
                      name={name}
                      pending={pending}
                      failed={failed}
                      detail={detail}
                    />
                  )
                }

                return null
              })}
            </div>
          </div>
        ))}

        {busy && (
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <Loader2 className="size-3.5 animate-spin text-gold" aria-hidden />
            <span>Thinking it through...</span>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-foreground/80"
          >
            {error.message && error.message !== 'Failed to fetch the chat response.'
              ? error.message
              : 'The Gaffer could not respond. Wait a moment and send the message again.'}
          </p>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          submit(input)
        }}
        className="border-t border-line bg-[#0c0e14] p-3 sm:p-4"
      >
        <div className="flex items-end gap-2">
          <label htmlFor="studio-input" className="sr-only">
            Message the Gaffer
          </label>
          <textarea
            id="studio-input"
            ref={inputRef}
            rows={2}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing &&
                event.keyCode !== 229
              ) {
                event.preventDefault()
                submit(input)
              }
            }}
            placeholder="e.g. Publish a news post on the new TOTS voting deadline..."
            className="max-h-40 min-h-[52px] flex-1 resize-none rounded-xl border border-line bg-background px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:border-gold/60"
          />
          {busy ? (
            <button
              type="button"
              onClick={() => stop()}
              aria-label="Stop the Gaffer"
              className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-xl border border-line text-foreground/70 transition hover:border-gold/50 hover:text-foreground"
            >
              <Square className="size-4" aria-hidden />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send instruction"
              className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
            >
              <Send className="size-4" aria-hidden />
            </button>
          )}
        </div>
        <p className="mt-2 px-1 text-[11px] text-muted-foreground">
          Enter to send · Shift + Enter for a new line
        </p>
      </form>
    </div>
  )
}
