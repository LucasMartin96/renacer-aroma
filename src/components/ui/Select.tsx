import { type SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[]
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

// Styled native <select>. Untested standalone by design — the option-mapping
// behavior is trivial (each option renders 1:1) and gets exercised
// end-to-end via FilterPanel/SortSelect (WU5/WU6) once real option data
// exists.
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'w-full rounded border border-hairline bg-surface px-3 py-2 text-ink',
        FOCUS_RING,
        className,
      )}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
)
Select.displayName = 'Select'
