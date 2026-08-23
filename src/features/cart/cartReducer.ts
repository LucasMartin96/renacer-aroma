import type { CartItem, CartLineId, CartState } from '../../types/cart'
import { cartLineId } from '../../types/cart'

// Pure, DOM-free reducer (design: "Cart Architecture"). No localStorage,
// Date, Math.random or any other side effect belongs here — persistence and
// hydration live in cartStorage.ts / useCart.ts instead.
export type CartAction =
  | { type: 'HYDRATE'; items: readonly CartItem[] }
  | { type: 'ADD'; productId: string; ml: number; qty?: number }
  | { type: 'SET_QTY'; lineId: CartLineId; qty: number }
  | { type: 'REMOVE'; lineId: CartLineId }
  | { type: 'CLEAR' }

export const MAX_QTY = 99

function clampQty(qty: number): number {
  return Math.min(Math.max(qty, 1), MAX_QTY)
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE': {
      return { items: action.items }
    }

    case 'ADD': {
      const lineId = cartLineId(action.productId, action.ml)
      const addQty = action.qty ?? 1
      const existingIndex = state.items.findIndex((item) => item.lineId === lineId)

      if (existingIndex === -1) {
        const newItem: CartItem = {
          lineId,
          productId: action.productId,
          ml: action.ml,
          qty: clampQty(addQty),
        }
        return { items: [...state.items, newItem] }
      }

      const existing = state.items[existingIndex]
      const nextQty = clampQty(existing.qty + addQty)
      if (nextQty === existing.qty) return state

      const items = state.items.slice()
      items[existingIndex] = { ...existing, qty: nextQty }
      return { items }
    }

    case 'SET_QTY': {
      const existingIndex = state.items.findIndex((item) => item.lineId === action.lineId)
      if (existingIndex === -1) return state

      if (action.qty <= 0) {
        return { items: state.items.filter((item) => item.lineId !== action.lineId) }
      }

      const clamped = clampQty(action.qty)
      const existing = state.items[existingIndex]
      if (existing.qty === clamped) return state

      const items = state.items.slice()
      items[existingIndex] = { ...existing, qty: clamped }
      return { items }
    }

    case 'REMOVE': {
      const exists = state.items.some((item) => item.lineId === action.lineId)
      if (!exists) return state
      return { items: state.items.filter((item) => item.lineId !== action.lineId) }
    }

    case 'CLEAR': {
      return state.items.length === 0 ? state : { items: [] }
    }

    default: {
      // Runtime safety net for a malformed/unknown action shape reaching this
      // reducer despite the closed CartAction type (e.g. via `as unknown`) —
      // no-op, matching the "unknown action" invariant from design.
      return state
    }
  }
}
