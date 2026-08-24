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
//
// WU8 AA contrast fix: the required-marker and error text used to be
// `text-brand-accent` (the orange token on cream measures ~2.6:1, failing AA
// at any text size — the design's own accent-restraint rule is right that
// this color must never be a small-text foreground). Recolored to
// `text-brand-primary` (the teal token on cream measures ~9.9:1), which the
// brief itself names for "tipografía de titulares sobre claro" — a
// compliant, on-brand substitute with no visual regression risk to existing
// tests (none assert on color/class).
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
          <span aria-hidden="true" className="ml-1 text-brand-primary">
            *
          </span>
        )}
      </label>
      {control}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-brand-primary">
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
