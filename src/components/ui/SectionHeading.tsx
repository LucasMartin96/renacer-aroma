import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

// Untested by design (Testing Strategy: "pure presentational leaves").
//
// WU8 AA contrast fix: the eyebrow used `text-brand-accent` (~2.6:1 on
// cream, fails AA at this text-xs size — see Field.tsx for the full
// computation). Recolored to `text-brand-primary` (~9.9:1).
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <p className="mb-2 text-xs uppercase tracking-label text-brand-primary">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl tracking-title text-ink">{title}</h2>
      {description && <p className="mt-3 text-ink-muted">{description}</p>}
    </div>
  )
}
