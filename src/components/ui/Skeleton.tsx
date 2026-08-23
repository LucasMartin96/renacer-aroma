import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type SkeletonProps = HTMLAttributes<HTMLDivElement>

// Untested by design (pure presentational leaf — static pulse placeholder).
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded bg-surface-alt', className)}
      aria-hidden="true"
      {...props}
    />
  )
}
