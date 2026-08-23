import { cloneElement, type ReactElement } from 'react'
import { cn } from '../../lib/cn'

export interface FieldChildProps {
  id?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

export interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactElement<FieldChildProps>
  className?: string
}

// The a11y contract behind the spec's checkout-form requirement: an invalid
// field gets `aria-invalid` + `aria-describedby` pointing at its error text;
// a valid field gets neither. This wiring is real conditional logic (not a
// presentational leaf), so it is TDD-covered directly — see Field.test.tsx.
export function Field({ id, label, error, hint, required, children, className }: FieldProps) {
  const describedById = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  const control = cloneElement(children, {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedById,
  })

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-brand-accent">
            *
          </span>
        )}
      </label>
      {control}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-brand-accent">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
