import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: { href: string; label: string }
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="display-title mt-3 text-[2rem] sm:text-[2.7rem]">{title}</h2>
        {description && <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="button-ghost min-h-10 px-4 text-xs">
          {action.label}<ArrowUpRight className="size-3.5" />
        </Link>
      )}
    </div>
  )
}
