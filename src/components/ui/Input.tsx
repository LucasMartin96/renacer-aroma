import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

// Styled native <input>. Untested standalone by design — its a11y wiring
// (aria-invalid/aria-describedby) is composed by Field and exercised through
// CheckoutForm's behavioral test (WU7), not here.
export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full rounded border border-hairline bg-surface px-3 py-2 text-ink placeholder:text-ink-muted',
      FOCUS_RING,
      className,
    )}
    {...props}
  />
))
Input.displayName = 'Input'
