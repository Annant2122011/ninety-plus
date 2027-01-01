import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function AskStrip() {
  return (
    <section className="panel relative overflow-hidden p-6 sm:p-8">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(90%_120%_at_0%_0%,rgba(232,176,59,0.14),transparent_55%)]"
      />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow">The desk</p>
          <h2 className="display-title mt-2 text-3xl sm:text-4xl">
            Ask anything. It only answers from this board.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The assistant behind the &ldquo;Ask the desk&rdquo; button reads the same ratings, events,
            codes and lineup you see here, so its answers match the site. The Gaffer in the AI Studio
            is the one that writes — news, players, events, codes and your lineup.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href="/studio"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:brightness-110"
          >
            <Sparkles className="size-4" aria-hidden />
            Open AI Studio
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
