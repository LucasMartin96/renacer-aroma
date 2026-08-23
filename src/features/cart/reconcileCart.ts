import type { CartItem } from '../../types/cart'
import { cartLineId } from '../../types/cart'
import type { Product } from '../../types/product'
import { MAX_QTY } from './cartReducer'

// Pure catalog validation (design: "reconcileCart.ts"). Called on hydration
// so a stored cart referencing a product/size that no longer exists is
// silently dropped instead of crashing the app (spec: "Stale item
// discarded").
export function reconcileCart(items: readonly CartItem[], catalog: readonly Product[]): CartItem[] {
  const productsById = new Map(catalog.map((product) => [product.id, product]))
  const merged = new Map<string, CartItem>()

  for (const item of items) {
    const product = productsById.get(item.productId)
    if (!product) continue

    const hasSize = product.sizes.some((size) => size.ml === item.ml)
    if (!hasSize) continue

    const lineId = cartLineId(item.productId, item.ml)
    const clampedQty = Math.min(Math.max(item.qty, 1), MAX_QTY)
    const existing = merged.get(lineId)

    if (existing) {
      merged.set(lineId, { ...existing, qty: Math.min(existing.qty + clampedQty, MAX_QTY) })
    } else {
      merged.set(lineId, { lineId, productId: item.productId, ml: item.ml, qty: clampedQty })
    }
  }

  return Array.from(merged.values())
}
