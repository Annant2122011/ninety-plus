import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center px-5 py-20">
      <p className="eyebrow">Off the pitch</p>
      <h1 className="display-title mt-3 text-6xl sm:text-8xl">404</h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
        That page is not on the board. It may have been renamed, or the entry is still a draft.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition hover:brightness-110"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to the board
      </Link>
    </div>
  )
}
