import { describe, expect, it } from 'vitest'
import { cartLineId, type CartState } from '../../types/cart'
import { cartReducer, MAX_QTY, type CartAction } from './cartReducer'

const emptyState: CartState = { items: [] }

describe('cartReducer', () => {
  it('ADD appends a new line with default qty 1', () => {
    const next = cartReducer(emptyState, { type: 'ADD', productId: 'ra-01', ml: 30 })

    expect(next.items).toEqual([
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 },
    ])
  })

  it('ADD merges into the existing lineId, summing qty', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 2 }],
    }

    const next = cartReducer(state, { type: 'ADD', productId: 'ra-01', ml: 30, qty: 3 })

    expect(next.items).toEqual([
      { lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 5 },
    ])
  })

  it('ADD clamps merged qty to MAX_QTY', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 97 }],
    }

    const next = cartReducer(state, { type: 'ADD', productId: 'ra-01', ml: 30, qty: 10 })

    expect(next.items[0].qty).toBe(MAX_QTY)
  })

  it('distinct sizes of the same product are independent lines', () => {
    const afterFirst = cartReducer(emptyState, { type: 'ADD', productId: 'ra-01', ml: 30 })
    const afterSecond = cartReducer(afterFirst, { type: 'ADD', productId: 'ra-01', ml: 50 })

    expect(afterSecond.items).toHaveLength(2)
    expect(afterSecond.items.map((item) => item.ml)).toEqual([30, 50])
    expect(afterSecond.items.every((item) => item.qty === 1)).toBe(true)
  })

  it('SET_QTY updates qty when the new value is > 0', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 }],
    }

    const next = cartReducer(state, {
      type: 'SET_QTY',
      lineId: cartLineId('ra-01', 30),
      qty: 4,
    })

    expect(next.items[0].qty).toBe(4)
  })

  it('SET_QTY with qty <= 0 removes the line', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 }],
    }

    const next = cartReducer(state, {
      type: 'SET_QTY',
      lineId: cartLineId('ra-01', 30),
      qty: 0,
    })

    expect(next.items).toHaveLength(0)
  })

  it('SET_QTY clamps large values to MAX_QTY', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 }],
    }

    const next = cartReducer(state, {
      type: 'SET_QTY',
      lineId: cartLineId('ra-01', 30),
      qty: 500,
    })

    expect(next.items[0].qty).toBe(MAX_QTY)
  })

  it('SET_QTY on a missing lineId returns the same state reference (no-op)', () => {
    const next = cartReducer(emptyState, {
      type: 'SET_QTY',
      lineId: cartLineId('ra-99', 30),
      qty: 5,
    })

    expect(next).toBe(emptyState)
  })

  it('REMOVE is idempotent — removing an already-absent line is a same-reference no-op', () => {
    const next = cartReducer(emptyState, { type: 'REMOVE', lineId: cartLineId('ra-01', 30) })

    expect(next).toBe(emptyState)
  })

  it('REMOVE removes the matching line', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 }],
    }

    const next = cartReducer(state, { type: 'REMOVE', lineId: cartLineId('ra-01', 30) })

    expect(next.items).toHaveLength(0)
  })

  it('CLEAR empties all items', () => {
    const state: CartState = {
      items: [{ lineId: cartLineId('ra-01', 30), productId: 'ra-01', ml: 30, qty: 1 }],
    }

    const next = cartReducer(state, { type: 'CLEAR' })

    expect(next.items).toHaveLength(0)
  })

  it('CLEAR on an already-empty cart returns the same state reference', () => {
    const next = cartReducer(emptyState, { type: 'CLEAR' })

    expect(next).toBe(emptyState)
  })

  it('HYDRATE replaces items wholesale', () => {
    const items = [{ lineId: cartLineId('ra-02', 50), productId: 'ra-02', ml: 50, qty: 2 }]

    const next = cartReducer(emptyState, { type: 'HYDRATE', items })

    expect(next.items).toEqual(items)
  })

  it('an unknown action type returns the same state reference', () => {
    const unknownAction = { type: 'UNKNOWN' } as unknown as CartAction

    const next = cartReducer(emptyState, unknownAction)

    expect(next).toBe(emptyState)
  })
})
