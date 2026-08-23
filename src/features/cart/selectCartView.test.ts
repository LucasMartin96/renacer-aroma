import { describe, expect, it } from 'vitest'
import { cartLineId, type CartItem } from '../../types/cart'
import type { Product } from '../../types/product'
import { selectCartView } from './selectCartView'

const productA: Product = {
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
  description: 'Fixture product for selectCartView tests.',
  notes: { top: ['Bergamota'], heart: ['Jazmín'], base: ['Sándalo'] },
  image: 'fixture-a.jpg',
  stock: true,
}

const productB: Product = {
  ...productA,
  id: 'ra-02',
  name: 'Renacer 002',
  sizes: [{ ml: 100, price: 29900 }],
}

const catalog: readonly Product[] = [productA, productB]

describe('selectCartView', () => {
  it('returns an empty view for an empty cart', () => {
    expect(selectCartView([], catalog)).toEqual({ lines: [], subtotal: 0, itemCount: 0 })
  })

  it('joins a single line against the catalog to resolve unitPrice/lineTotal', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
    ]

    const view = selectCartView(items, catalog)

    expect(view.lines).toHaveLength(1)
    expect(view.lines[0].product).toBe(productA)
    expect(view.lines[0].unitPrice).toBe(14500)
    expect(view.lines[0].lineTotal).toBe(29000)
    expect(view.subtotal).toBe(29000)
    expect(view.itemCount).toBe(2)
  })

  it('sums subtotal and itemCount across multiple distinct lines', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 },
      { lineId: cartLineId('ra-01', 50), productId: 'ra-01', ml: 50, qty: 1 },
      { lineId: cartLineId('ra-02', 100), productId: 'ra-02', ml: 100, qty: 3 },
    ]

    const view = selectCartView(items, catalog)

    expect(view.subtotal).toBe(14500 + 21500 + 29900 * 3)
    expect(view.itemCount).toBe(1 + 1 + 3)
  })

  it('skips a line whose product or size vanished, without crashing', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-99', 30), productId: 'ra-99', ml: 30, qty: 1 },
      { lineId: cartLineId('ra-02', 30), productId: 'ra-02', ml: 30, qty: 1 }, // ra-02 has no 30ml
    ]

    expect(() => selectCartView(items, catalog)).not.toThrow()
    expect(selectCartView(items, catalog)).toEqual({ lines: [], subtotal: 0, itemCount: 0 })
  })
})
