import { describe, expect, it } from 'vitest'
import { cartLineId, type CartItem } from '../../types/cart'
import { CART_KEY, decodeCart, encodeCart } from './cartStorage'

describe('cartStorage', () => {
  it('CART_KEY matches the versioned storage key from the spec', () => {
    expect(CART_KEY).toBe('renacer_cart_v1')
  })

  describe('decodeCart', () => {
    it('returns an empty array when raw is null (nothing stored yet)', () => {
      expect(decodeCart(null)).toEqual([])
    })

    it('returns an empty array on malformed JSON without throwing', () => {
      expect(() => decodeCart('{not-json')).not.toThrow()
      expect(decodeCart('{not-json')).toEqual([])
    })

    it('returns an empty array when the envelope version is not 1', () => {
      const raw = JSON.stringify({
        v: 2,
        items: [{ lineId: 'ra-01__30', productId: 'ra-01', ml: 30, qty: 1 }],
      })

      expect(decodeCart(raw)).toEqual([])
    })

    it('returns an empty array when the shape is not a valid envelope', () => {
      expect(decodeCart(JSON.stringify({ hello: 'world' }))).toEqual([])
      expect(decodeCart(JSON.stringify([1, 2, 3]))).toEqual([])
      expect(decodeCart(JSON.stringify('a plain string'))).toEqual([])
    })

    it('decodes a valid envelope, recomputing lineId from productId + ml', () => {
      const raw = JSON.stringify({
        v: 1,
        items: [{ lineId: 'tampered', productId: 'ra-01', ml: 30, qty: 2 }],
      })

      expect(decodeCart(raw)).toEqual([
        { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
      ])
    })

    it('drops individually malformed items while keeping valid ones (legacy/bad-shape tolerance)', () => {
      const raw = JSON.stringify({
        v: 1,
        items: [
          { productId: 'ra-01', ml: 30, qty: 2 },
          { productId: 'ra-02', ml: -5, qty: 1 }, // invalid ml
          { productId: '', ml: 30, qty: 1 }, // invalid productId
          { productId: 'ra-03', ml: 30, qty: 0 }, // invalid qty
          { productId: 'ra-04', ml: 30.5, qty: 1 }, // non-integer ml
          'not-an-object',
        ],
      })

      expect(decodeCart(raw)).toEqual([
        { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
      ])
    })
  })

  describe('encodeCart', () => {
    it('encodes items into a v1 envelope', () => {
      const items: CartItem[] = [
        { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
      ]

      expect(JSON.parse(encodeCart(items))).toEqual({ v: 1, items })
    })

    it('round-trips through decodeCart', () => {
      const items: CartItem[] = [
        { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 },
        { lineId: cartLineId('ra-02', 50), productId: 'ra-02', ml: 50, qty: 1 },
      ]

      expect(decodeCart(encodeCart(items))).toEqual(items)
    })
  })
})
