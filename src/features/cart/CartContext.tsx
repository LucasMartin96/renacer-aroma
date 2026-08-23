import { createContext, useContext, useState, type ReactNode } from 'react'
import { PRODUCTS } from '../../data/products'
import { type CartApi, useCartState } from './useCart'

// Small addition beyond the state+persistence CartApi shape from useCart.ts:
// drawer open/close orchestration. Design leaves ownership of this UI-only
// flag unspecified; kept here (not inside useCartState) since it is React
// Context/UI state, not part of the pure reducer+persistence contract, and
// there is no other shared store for it (deviation, noted in apply-progress).
export interface CartContextValue extends CartApi {
  isOpen: boolean
  openDrawer(): void
  closeDrawer(): void
  toggleDrawer(): void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCartState(PRODUCTS)
  const [isOpen, setIsOpen] = useState(false)

  const value: CartContextValue = {
    ...cart,
    isOpen,
    openDrawer: () => setIsOpen(true),
    closeDrawer: () => setIsOpen(false),
    toggleDrawer: () => setIsOpen((current) => !current),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// Public consumer hook (design: "useCart() ... throws a named error outside
// the provider").
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return ctx
}
