import { describe, expect, it } from 'vitest'
import { cartLineId, type CartItem } from '../../types/cart'
import type { Product } from '../../types/product'
import { reconcileCart } from './reconcileCart'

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
  description: 'Fixture product for reconcileCart tests.',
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

describe('reconcileCart', () => {
  it('keeps a line whose product and size both exist in the catalog', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
    ]

    expect(reconcileCart(items, catalog)).toEqual(items)
  })

  it('drops a line whose productId no longer exists in the catalog', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-99', 30), productId: 'ra-99', ml: 30, qty: 1 },
    ]

    expect(reconcileCart(items, catalog)).toEqual([])
  })

  it('drops a line whose ml size is no longer offered by that product', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-02', 30), productId: 'ra-02', ml: 30, qty: 1 }, // ra-02 only has 100ml
    ]

    expect(reconcileCart(items, catalog)).toEqual([])
  })

  it('never throws on a mix of valid and stale lines, keeping only the valid ones', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 },
      { lineId: cartLineId('ra-99', 30), productId: 'ra-99', ml: 30, qty: 1 },
      { lineId: cartLineId('ra-02', 100), productId: 'ra-02', ml: 100, qty: 3 },
    ]

    expect(() => reconcileCart(items, catalog)).not.toThrow()
    expect(reconcileCart(items, catalog)).toEqual([
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 },
      { lineId: cartLineId('ra-02', 100), productId: 'ra-02', ml: 100, qty: 3 },
    ])
  })

  it('dedupes duplicate lineId entries by summing their qty, clamped to MAX_QTY', () => {
    const items: CartItem[] = [
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 40 },
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 70 },
    ]

    const result = reconcileCart(items, catalog)

    expect(result).toHaveLength(1)
    expect(result[0].qty).toBe(99)
  })
})
