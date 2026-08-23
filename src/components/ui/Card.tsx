import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type CardProps = HTMLAttributes<HTMLDivElement>

// D2: hairlines, not shadows. Untested by design (pure presentational leaf).
export function Card({ className, ...props }: CardProps) {
  return (
    <div className={cn('rounded-md border border-hairline bg-surface p-6', className)} {...props} />
  )
}
