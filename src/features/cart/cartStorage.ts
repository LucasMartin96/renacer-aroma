import type { CartItem } from '../../types/cart'
import { cartLineId } from '../../types/cart'

// Versioned envelope (design: "cartStorage.ts"). A future v2 bumps this key
// and decodeCart returns [] for any unrecognized version — no migration code
// is ever needed (design: "Migration / Rollout").
export const CART_KEY = 'renacer_cart_v1'

interface CartEnvelope {
  v: 1
  items: CartItem[]
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toCartItem(value: unknown): CartItem | null {
  if (!isPlainObject(value)) return null

  const { productId, ml, qty } = value

  if (typeof productId !== 'string' || productId.length === 0) return null
  if (typeof ml !== 'number' || !Number.isInteger(ml) || ml <= 0) return null
  if (typeof qty !== 'number' || !Number.isInteger(qty) || qty <= 0) return null

  // lineId is always recomputed from productId+ml rather than trusted from
  // storage, so a tampered/stale lineId can never desync from its identity.
  return { lineId: cartLineId(productId, ml), productId, ml, qty }
}

// Never throws: malformed JSON, wrong envelope version, wrong shape, or
// individually malformed items all degrade to [] (or are dropped one by
// one) instead of crashing the app on hydration (design: "decodeCart never
// throws").
export function decodeCart(raw: string | null): CartItem[] {
  if (raw === null) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return []
  }

  if (!isPlainObject(parsed)) return []
  if (parsed.v !== 1) return []
  if (!Array.isArray(parsed.items)) return []

  const items: CartItem[] = []
  for (const entry of parsed.items) {
    const item = toCartItem(entry)
    if (item) items.push(item)
  }
  return items
}

export function encodeCart(items: readonly CartItem[]): string {
  const envelope: CartEnvelope = { v: 1, items: items as CartItem[] }
  return JSON.stringify(envelope)
}
