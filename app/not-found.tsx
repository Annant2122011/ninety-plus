import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[62vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">NINETY+ / 404</p>
      <h1 className="display-title mt-5 text-7xl sm:text-9xl">Out of<br /><span className="text-gold">bounds.</span></h1>
      <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">That page is not on the board. It may have moved, or the entry is not published yet.</p>
      <Link href="/" className="button-primary mt-8">Back to the index <ArrowUpRight className="size-4" /></Link>
    </div>
  )
}
