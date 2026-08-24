import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import type { CatalogParams } from '../../types/catalog'
import { DEFAULT_CATALOG_PARAMS } from './catalogParams'
import { FilterPanel } from './FilterPanel'

// Mirrors how a real consumer (Catalog.tsx / useCatalogParams.update) keeps
// the panel controlled across renders — needed so the second assertion
// (clearing back to null) reflects the FIRST change actually landing.
function ControlledFilterPanel({ onPatch }: { onPatch: (patch: Partial<CatalogParams>) => void }) {
  const [params, setParams] = useState(DEFAULT_CATALOG_PARAMS)
  return (
    <FilterPanel
      params={params}
      onChange={(patch) => {
        setParams((current) => ({ ...current, ...patch }))
        onPatch(patch)
      }}
    />
  )
}

// FilterPanel converts raw <select>/<input> string values into typed
// CatalogParams patches (empty string -> null, numeric string -> number).
// That conversion is real data-transformation logic, so it is TDD-covered
// directly rather than left untested-by-design like the pure presentational
// primitives it composes (Select/Input/Field).
describe('FilterPanel', () => {
  it('calls onChange with the selected gender, and null when cleared back to "Todos"', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterPanel params={DEFAULT_CATALOG_PARAMS} onChange={onChange} />)

    await user.selectOptions(screen.getByLabelText('Género'), 'Femenino')
    expect(onChange).toHaveBeenLastCalledWith({ gender: 'Femenino' })

    await user.selectOptions(screen.getByLabelText('Género'), 'Todos')
    expect(onChange).toHaveBeenLastCalledWith({ gender: null })
  })

  it('parses the min price input into a number, and empty back to null', () => {
    const onPatch = vi.fn()
    render(<ControlledFilterPanel onPatch={onPatch} />)

    fireEvent.change(screen.getByLabelText('Precio mín.'), { target: { value: '15000' } })
    expect(onPatch).toHaveBeenLastCalledWith({ minPrice: 15000 })

    fireEvent.change(screen.getByLabelText('Precio mín.'), { target: { value: '' } })
    expect(onPatch).toHaveBeenLastCalledWith({ minPrice: null })
  })

  it('converts the selected size option into a numeric ml patch', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterPanel params={DEFAULT_CATALOG_PARAMS} onChange={onChange} />)

    await user.selectOptions(screen.getByLabelText('Tamaño'), '50 ml')
    expect(onChange).toHaveBeenLastCalledWith({ ml: 50 })
  })

  it('reflects the current params as the selected option values (controlled)', () => {
    const onChange = vi.fn()
    render(
      <FilterPanel
        params={{ ...DEFAULT_CATALOG_PARAMS, gender: 'Masculino', family: 'Oriental' }}
        onChange={onChange}
      />,
    )

    expect(screen.getByLabelText('Género')).toHaveValue('Masculino')
    expect(screen.getByLabelText('Familia olfativa')).toHaveValue('Oriental')
  })
})
