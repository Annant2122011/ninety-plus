'use client'

import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SpotlightSurface({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    event.currentTarget.style.setProperty('--spot-x', `${x}%`)
    event.currentTarget.style.setProperty('--spot-y', `${y}%`)
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty('--spot-x', '50%')
    event.currentTarget.style.setProperty('--spot-y', '50%')
  }

  return (
    <div className={cn('spotlight-card', className)} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  )
}
