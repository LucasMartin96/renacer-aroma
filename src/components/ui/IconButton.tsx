import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

// `label` is required (non-optional) — a compile-time guarantee that every
// icon-only control has an accessible name (seo-accessibility-performance
// spec, "Icon-only controls" scenario). See IconButton.test.tsx for the
// runtime proof that `label` is actually wired to `aria-label`.
export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> {
  label: string
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded text-ink transition-colors duration-brand ease-brand hover:bg-surface-alt disabled:pointer-events-none disabled:opacity-50',
        FOCUS_RING,
        className,
      )}
      {...props}
    />
  ),
)
IconButton.displayName = 'IconButton'
