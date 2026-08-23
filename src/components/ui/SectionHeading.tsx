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
        <p className="mb-2 text-xs uppercase tracking-label text-brand-accent">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl tracking-title text-ink">{title}</h2>
      {description && <p className="mt-3 text-ink-muted">{description}</p>}
    </div>
  )
}
