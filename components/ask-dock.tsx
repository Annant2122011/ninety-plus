'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai/ui'
import { MessageCircle, Send, Sparkles, Square, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const SUGGESTIONS = [
  'Which redeem codes are still active?',
  'What ends next on the calendar?',
  'Who is the best centre-back here?',
]

export function AskDock({ siteName }: { siteName: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const { messages, sendMessage, status, error, stop } = useChat({
    transport: new DefaultChatTransport({ api: '/api/ai/chat', body: { mode: 'public' } }),
  })

  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  function submit(text: string) {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    sendMessage({ text: trimmed })
    setInput('')
  }

  const lastMessage = messages[messages.length - 1]
  const awaitingFirstToken =
    busy &&
    (!lastMessage ||
      lastMessage.role === 'user' ||
      lastMessage.parts.every((part) => part.type !== 'text' || part.text.length === 0))

  // The studio has its own chat surface, so the floating dock would only be in the way.
  if (pathname === '/studio') return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          id="ask-dock"
          role="dialog"
          aria-label={`Ask the ${siteName} desk`}
          className="flex h-[min(76vh,580px)] w-[min(92vw,384px)] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)]"
        >
          <div className="flex items-center gap-2.5 border-b border-line bg-[#0c0e14] px-4 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Sparkles className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.14em]">
                Ask the desk
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                Answers only from what is published here
              </p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Ask about ratings, redeem codes, ongoing events or the current lineup.
                </p>
                <div className="flex flex-col gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => submit(suggestion)}
                      className="rounded-xl border border-line bg-background/60 px-3 py-2 text-left text-[13px] text-foreground/80 transition hover:border-gold/50 hover:text-foreground"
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
                className={cn(
                  'flex',
                  message.role === 'user' ? 'justify-end' : 'justify-start',
                )}
              >
                <div
                  className={cn(
                    'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed',
                    message.role === 'user'
                      ? 'rounded-br-md bg-gold text-primary-foreground'
                      : 'rounded-bl-md bg-surface-2 text-foreground/90',
                  )}
                >
                  {message.parts.map((part, index) =>
                    part.type === 'text' ? (
                      <p key={index} className="whitespace-pre-wrap">
                        {part.text}
                      </p>
                    ) : null,
                  )}
                </div>
              </div>
            ))}

            {awaitingFirstToken && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-3">
                  <span className="sr-only">The desk is typing</span>
                  <span className="size-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold" />
                </div>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-[12px] leading-relaxed text-foreground/80"
              >
                {error.message && error.message !== 'Failed to fetch the chat response.'
                  ? error.message
                  : 'The desk could not answer that just now. Check your connection and try again.'}
              </p>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              submit(input)
            }}
            className="border-t border-line bg-[#0c0e14] p-3"
          >
            <div className="flex items-end gap-2">
              <label htmlFor="ask-dock-input" className="sr-only">
                Ask a question
              </label>
              <textarea
                id="ask-dock-input"
                ref={inputRef}
                rows={1}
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
                placeholder="Ask about codes, ratings, events..."
                className="max-h-28 min-h-[42px] flex-1 resize-none rounded-xl border border-line bg-background px-3 py-2.5 text-[13px] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:border-gold/60"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  aria-label="Stop answering"
                  className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-xl border border-line text-foreground/70 transition hover:border-gold/50 hover:text-foreground"
                >
                  <Square className="size-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send question"
                  className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
                >
                  <Send className="size-4" aria-hidden />
                </button>
              )}
            </div>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="ask-dock"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-[0_14px_36px_-12px_rgba(232,176,59,0.7)] transition hover:brightness-110"
      >
        {open ? (
          <X className="size-4" aria-hidden />
        ) : (
          <MessageCircle className="size-4" aria-hidden />
        )}
        {open ? 'Close' : 'Ask the desk'}
      </button>
    </div>
  )
}
