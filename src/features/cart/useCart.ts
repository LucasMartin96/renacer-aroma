import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import { readStorage, writeStorage } from '../../lib/storage'
import type { CartLineId, CartItem, CartView } from '../../types/cart'
import type { Product } from '../../types/product'
import { cartReducer } from './cartReducer'
import { CART_KEY, decodeCart, encodeCart } from './cartStorage'
import { reconcileCart } from './reconcileCart'
import { selectCartView } from './selectCartView'

export interface CartApi {
  items: readonly CartItem[]
  view: CartView
  add(productId: string, ml: number, qty?: number): void
  setQty(lineId: CartLineId, qty: number): void
  remove(lineId: CartLineId): void
  clear(): void
}

// The state+persistence hook (design: "Provider flow"), kept free of React
// Context so it is directly unit-testable via renderHook without a
// CartProvider wrapper. CartContext.tsx wraps this in the public useCart()
// consumer that throws outside a provider.
export function useCartState(catalog: readonly Product[]): CartApi {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  // Guards the persist effect against the pre-hydration mount pass. On
  // mount, BOTH effects below run in the same commit using the render's
  // (still-empty) `state.items` closure — only the hydrate effect's
  // dispatch schedules an update. Skipping exactly the first persist-effect
  // run (before hydration's dispatched state has actually landed) is what
  // structurally prevents clobbering a stored non-empty cart with the
  // pre-hydration empty state (explicit named bug class, design D3/Provider
  // flow — see useCart.test.ts "hydratedRef clobber guard").
  const hasPersistedOnceRef = useRef(false)

  useEffect(() => {
    const stored = decodeCart(readStorage(CART_KEY))
    const reconciled = reconcileCart(stored, catalog)
    dispatch({ type: 'HYDRATE', items: reconciled })
    // Runs once on mount only — hydration is a one-time read, not something
    // that should re-run if `catalog` changes identity across renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!hasPersistedOnceRef.current) {
      hasPersistedOnceRef.current = true
      return
    }
    writeStorage(CART_KEY, encodeCart(state.items))
  }, [state.items])

  const view = useMemo(() => selectCartView(state.items, catalog), [state.items, catalog])

  const add = useCallback((productId: string, ml: number, qty?: number) => {
    dispatch({ type: 'ADD', productId, ml, qty })
  }, [])

  const setQty = useCallback((lineId: CartLineId, qty: number) => {
    dispatch({ type: 'SET_QTY', lineId, qty })
  }, [])

  const remove = useCallback((lineId: CartLineId) => {
    dispatch({ type: 'REMOVE', lineId })
  }, [])

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  return { items: state.items, view, add, setQty, remove, clear }
}
