import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'default' | 'outline' | 'accent'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-surface-alt text-ink',
  outline: 'border border-hairline text-ink',
  // WU8 AA contrast fix: this was `text-brand-cream` (cream text on the
  // accent fill measures ~2.6:1, still fails AA even though accent-as-fill
  // is the design's permitted usage — the fill being "allowed" doesn't
  // exempt its own foreground text from contrast requirements). `text-ink`
  // on the same accent fill measures ~4.65:1, which clears AA. Used by the
  // header cart item-count badge (small text, so this matters).
  accent: 'bg-brand-accent text-ink',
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
