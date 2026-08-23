import type { Product } from './product'

// Cart identity = productId + ml (D3): the cart stores identity + qty only,
// never a price/name snapshot, so it can never hold a stale price.
export type CartLineId = `${string}__${number}`

export const cartLineId = (productId: string, ml: number): CartLineId => `${productId}__${ml}`

export interface CartItem {
  readonly lineId: CartLineId
  readonly productId: string
  readonly ml: number
  readonly qty: number
}

export interface CartState {
  readonly items: readonly CartItem[]
}

export interface CartLineView {
  line: CartItem
  product: Product
  unitPrice: number
  lineTotal: number
}

export interface CartView {
  lines: CartLineView[]
  subtotal: number
  itemCount: number
}
