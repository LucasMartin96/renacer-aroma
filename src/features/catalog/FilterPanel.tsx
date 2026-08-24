import type { ChangeEvent } from 'react'
import { Field } from '../../components/ui/Field'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import type { CatalogParams } from '../../types/catalog'
import type { Family, Gender } from '../../types/product'

export interface FilterPanelProps {
  params: CatalogParams
  onChange(patch: Partial<CatalogParams>): void
  className?: string
}

const GENDERS: readonly Gender[] = ['Femenino', 'Masculino', 'Unisex']
const FAMILIES: readonly Family[] = [
  'Amaderado',
  'Floral',
  'Oriental',
  'Cítrico',
  'Fougère',
  'Gourmand',
]
const SIZES_ML: readonly number[] = [30, 50, 100]

// Untrusted-but-local UI input, same "malformed behaves like absent" rule as
// catalogParams.ts's parseNonNegativeNumber — never guesses/clamps.
function parseNonNegativeNumber(value: string): number | null {
  if (value.trim() === '') return null
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

// Shared filter UI (design: "FilterSheet and the desktop sidebar both render
// the same <FilterPanel> — one filter implementation, two shells"). Real
// value-parsing logic here (string -> typed patch) is TDD-covered directly —
// see FilterPanel.test.tsx.
export function FilterPanel({ params, onChange, className }: FilterPanelProps) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-6">
        <Field id="filter-gender" label="Género">
          <Select
            options={[
              { value: '', label: 'Todos' },
              ...GENDERS.map((gender) => ({ value: gender, label: gender })),
            ]}
            value={params.gender ?? ''}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              onChange({
                gender: event.target.value === '' ? null : (event.target.value as Gender),
              })
            }
          />
        </Field>

        <Field id="filter-family" label="Familia olfativa">
          <Select
            options={[
              { value: '', label: 'Todas' },
              ...FAMILIES.map((family) => ({ value: family, label: family })),
            ]}
            value={params.family ?? ''}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              onChange({
                family: event.target.value === '' ? null : (event.target.value as Family),
              })
            }
          />
        </Field>

        <Field id="filter-ml" label="Tamaño">
          <Select
            options={[
              { value: '', label: 'Cualquiera' },
              ...SIZES_ML.map((ml) => ({ value: String(ml), label: `${ml} ml` })),
            ]}
            value={params.ml !== null ? String(params.ml) : ''}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              onChange({ ml: event.target.value === '' ? null : Number(event.target.value) })
            }
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field id="filter-min-price" label="Precio mín.">
            <Input
              type="number"
              min={0}
              inputMode="numeric"
              value={params.minPrice ?? ''}
              onChange={(event) =>
                onChange({ minPrice: parseNonNegativeNumber(event.target.value) })
              }
            />
          </Field>
          <Field id="filter-max-price" label="Precio máx.">
            <Input
              type="number"
              min={0}
              inputMode="numeric"
              value={params.maxPrice ?? ''}
              onChange={(event) =>
                onChange({ maxPrice: parseNonNegativeNumber(event.target.value) })
              }
            />
          </Field>
        </div>
      </div>
    </div>
  )
}
