import type { ChangeEvent } from 'react'
import { Field } from '../../components/ui/Field'
import { Select } from '../../components/ui/Select'
import type { SortKey } from '../../types/catalog'

export interface SortSelectProps {
  value: SortKey
  onChange(value: SortKey): void
  className?: string
}

const SORT_OPTIONS: readonly { value: SortKey; label: string }[] = [
  { value: 'destacados', label: 'Destacados' },
  { value: 'precio-asc', label: 'Precio: menor a mayor' },
  { value: 'precio-desc', label: 'Precio: mayor a menor' },
  { value: 'alfabetico', label: 'Alfabético' },
]

// Thin, direct-passthrough wrapper around Select with no independent
// branching (the value is already a valid SortKey by construction — see
// catalogParams.ts's enum fallback). Untested by design, same class as
// Select.tsx itself: "exercised end-to-end via FilterPanel/SortSelect once
// real option data exists" (Select.tsx's own comment) — covered indirectly
// through pages/Catalog.tsx.
export function SortSelect({ value, onChange, className }: SortSelectProps) {
  return (
    <Field id="catalog-sort" label="Ordenar por" className={className}>
      <Select
        options={SORT_OPTIONS}
        value={value}
        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
          onChange(event.target.value as SortKey)
        }
      />
    </Field>
  )
}
