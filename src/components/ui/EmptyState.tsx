import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface EmptyStateProps {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

// Untested by design (Testing Strategy: "pure presentational leaves") — the
// catalog-browsing "Empty state" scenario is covered where this component is
// consumed (pages/Catalog.tsx, WU6), not standalone.
export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3 py-16 text-center', className)}>
      <p className="font-serif text-xl text-ink">{title}</p>
      {description && <p className="text-ink-muted">{description}</p>}
      {action}
    </div>
  )
}
