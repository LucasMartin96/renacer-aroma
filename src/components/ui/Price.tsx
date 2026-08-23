import { type HTMLAttributes } from 'react'
import { formatPrice } from '../../lib/formatPrice'
import { cn } from '../../lib/cn'

export interface PriceProps extends HTMLAttributes<HTMLSpanElement> {
  amount: number
}

// Presentational pass-through: all formatting logic lives in and is unit
// tested by src/lib/formatPrice.ts. Untested here by design (no independent
// branching in this component).
export function Price({ amount, className, ...props }: PriceProps) {
  return (
    <span className={cn('font-medium text-ink', className)} {...props}>
      {formatPrice(amount)}
    </span>
  )
}
