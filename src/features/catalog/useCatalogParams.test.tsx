import { act, render, renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import type { Product } from '../../types/product'
import { useCatalogParams } from './useCatalogParams'

const base: Product = {
  id: 'ra-00',
  name: 'Renacer 000',
  inspiredBy: 'Base Fragrance',
  gender: 'Femenino',
  family: 'Amaderado',
  sizes: [{ ml: 30, price: 15000 }],
  intensity: 'Media',
  duration: '6-8 horas',
  description: 'Fixture product for useCatalogParams tests.',
  notes: { top: ['Bergamota'], heart: ['Jazmín'], base: ['Sándalo'] },
  image: 'fixture.jpg',
  stock: true,
}

function makeCatalog(count: number, gender: Product['gender'] = 'Femenino'): readonly Product[] {
  return Array.from({ length: count }, (_, index) => ({
    ...base,
    id: `ra-${gender.slice(0, 1)}-${String(index + 1).padStart(2, '0')}`,
    name: `Renacer ${String(index + 1).padStart(3, '0')}`,
    gender,
  }))
}

function wrapperWithEntries(initialEntries: string[]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
  }
}

describe('useCatalogParams', () => {
  it('parses the current URL search params into typed CatalogParams', () => {
    // 25 items => pageCount 3 at the default 12/page, so page=2 is valid and
    // is not touched by the D4 clamp effect.
    const catalog = makeCatalog(25)
    const { result } = renderHook(() => useCatalogParams(catalog), {
      wrapper: wrapperWithEntries(['/catalogo?genero=Femenino&page=2']),
    })

    expect(result.current.params.gender).toBe('Femenino')
    expect(result.current.params.page).toBe(2)
  })

  it('forces page back to 1 when a non-page key is patched (spec: Reset on filter change)', async () => {
    // 25 Femenino + 25 Masculino = 50 total (pageCount 5, page 3 valid).
    // After filtering to Masculino only (25 items), pageCount is still 3, so
    // page 3 would STILL be a valid page post-filter — isolating this from
    // the D4 clamp effect and proving the reset is `update()`'s own doing.
    const catalog = [...makeCatalog(25, 'Femenino'), ...makeCatalog(25, 'Masculino')]
    const { result } = renderHook(() => useCatalogParams(catalog), {
      wrapper: wrapperWithEntries(['/catalogo?page=3']),
    })

    expect(result.current.params.page).toBe(3)

    act(() => {
      result.current.update({ gender: 'Masculino' })
    })

    await waitFor(() => expect(result.current.params.gender).toBe('Masculino'))
    expect(result.current.params.page).toBe(1)
  })

  it('does NOT reset other filters when only the `page` key is patched', async () => {
    const catalog = makeCatalog(25)
    const { result } = renderHook(() => useCatalogParams(catalog), {
      wrapper: wrapperWithEntries(['/catalogo?genero=Femenino&page=1']),
    })

    act(() => {
      result.current.update({ page: 2 })
    })

    await waitFor(() => expect(result.current.params.page).toBe(2))
    expect(result.current.params.gender).toBe('Femenino')
  })

  it('reset() clears every filter back to defaults', async () => {
    const catalog = makeCatalog(25)
    const { result } = renderHook(() => useCatalogParams(catalog), {
      wrapper: wrapperWithEntries(['/catalogo?genero=Femenino&orden=alfabetico&page=2']),
    })

    act(() => {
      result.current.reset()
    })

    await waitFor(() => expect(result.current.params.gender).toBeNull())
    expect(result.current.params.sort).toBe('destacados')
    expect(result.current.params.page).toBe(1)
  })
})

describe('useCatalogParams — D4 clamp write-back (replace, not push)', () => {
  it('normalizes an out-of-range page down to the last valid page and rewrites the URL via history REPLACE, not PUSH', async () => {
    // Only 3 items => pageCount is 1 at the default 12/page, so a requested
    // page=5 is genuinely out of range and must be clamped by the effect.
    const catalog = makeCatalog(3)

    function TestComponent() {
      const { params } = useCatalogParams(catalog)
      return <div data-testid="page">{params.page}</div>
    }

    const router = createMemoryRouter([{ path: '/catalogo', element: <TestComponent /> }], {
      initialEntries: ['/catalogo?page=5'],
    })

    const { getByTestId } = render(<RouterProvider router={router} />)

    await waitFor(() => expect(getByTestId('page').textContent).toBe('1'))

    // replace:true must not push a new history entry, and page=1 (the
    // default) must be omitted from the rewritten URL (design: "serializes
    // omitting defaults").
    expect(router.state.historyAction).toBe('REPLACE')
    expect(router.state.location.search).toBe('')
  })
})
