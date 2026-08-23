import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-brand-primary text-brand-cream hover:bg-brand-primary-deep',
  secondary: 'border border-hairline text-ink hover:border-hairline-strong',
  ghost: 'text-ink hover:bg-surface-alt',
  link: 'text-brand-primary underline underline-offset-4 hover:text-brand-primary-deep',
}

// Untested by design (Testing Strategy: "pure presentational leaves") — no
// branching logic beyond a static variant→class lookup, nothing to assert
// that isn't a banned CSS-class-coupling assertion.
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm tracking-title transition-colors duration-brand ease-brand disabled:pointer-events-none disabled:opacity-50',
        FOCUS_RING,
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  ),
)
Button.displayName = 'Button'
