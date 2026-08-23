import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Product } from '../../types/product'
import { CART_KEY } from './cartStorage'
import { useCartState } from './useCart'
import * as storage from '../../lib/storage'

const fixtureProduct: Product = {
  id: 'ra-01',
  name: 'Renacer 001',
  inspiredBy: 'Fixture Fragrance A',
  gender: 'Femenino',
  family: 'Amaderado',
  sizes: [
    { ml: 30, price: 14500 },
    { ml: 50, price: 21500 },
  ],
  intensity: 'Media',
  duration: '6-8 horas',
  description: 'Fixture product for useCartState tests.',
  notes: { top: ['Bergamota'], heart: ['Jazmín'], base: ['Sándalo'] },
  image: 'fixture-a.jpg',
  stock: true,
}

const fixtureCatalog: readonly Product[] = [fixtureProduct]

function seedStoredCart(items: unknown[]) {
  localStorage.setItem(CART_KEY, JSON.stringify({ v: 1, items }))
}

describe('useCartState', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts empty and stays empty when nothing was stored', async () => {
    const { result } = renderHook(() => useCartState(fixtureCatalog))

    await waitFor(() => expect(result.current.items).toEqual([]))
  })

  it('hydrates from localStorage, reconciled against the catalog', async () => {
    seedStoredCart([{ productId: 'ra-01', ml: 30, qty: 2 }])

    const { result } = renderHook(() => useCartState(fixtureCatalog))

    await waitFor(() => expect(result.current.items).toHaveLength(1))
    expect(result.current.items[0]).toMatchObject({ productId: 'ra-01', ml: 30, qty: 2 })
  })

  it('drops a stale stored item whose product no longer exists in the catalog', async () => {
    seedStoredCart([{ productId: 'ra-99', ml: 30, qty: 1 }])

    const { result } = renderHook(() => useCartState(fixtureCatalog))

    // Give hydration a chance to run; the stale item must never surface.
    await waitFor(() => expect(result.current.items).toEqual([]))
  })

  it('never persists an empty cart before hydration completes (hydratedRef clobber guard)', async () => {
    seedStoredCart([{ productId: 'ra-01', ml: 30, qty: 2 }])
    const writeSpy = vi.spyOn(storage, 'writeStorage')

    const { result } = renderHook(() => useCartState(fixtureCatalog))

    await waitFor(() => expect(result.current.items).toHaveLength(1))

    // The named bug class: a persist effect that fires before hydration
    // finishes would clobber the stored cart with the pre-hydration empty
    // state. Assert that NO write ever carried an empty payload while a
    // non-empty stored cart existed to hydrate.
    const cartWrites = writeSpy.mock.calls.filter(([key]) => key === CART_KEY)
    expect(cartWrites.length).toBeGreaterThan(0)
    for (const [, value] of cartWrites) {
      const written = JSON.parse(value) as { items: unknown[] }
      expect(written.items.length).toBeGreaterThan(0)
    }

    writeSpy.mockRestore()
  })

  it('persists a new item added after hydration completes', async () => {
    const { result } = renderHook(() => useCartState(fixtureCatalog))

    await waitFor(() => expect(result.current.items).toEqual([]))

    act(() => {
      result.current.add('ra-01', 30)
    })

    await waitFor(() => expect(result.current.items).toHaveLength(1))

    const stored = JSON.parse(localStorage.getItem(CART_KEY) ?? '{}') as { items: unknown[] }
    expect(stored.items).toHaveLength(1)
  })
})
