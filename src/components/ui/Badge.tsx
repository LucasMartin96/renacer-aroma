import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'default' | 'outline' | 'accent'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-surface-alt text-ink',
  outline: 'border border-hairline text-ink',
  accent: 'bg-brand-accent text-brand-cream',
}

// Untested by design (Testing Strategy: "pure presentational leaves").
export function Badge({ variant = 'default', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2 py-0.5 text-xs uppercase tracking-label',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  )
}
