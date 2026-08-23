import type { CartItem, CartLineView, CartView } from '../../types/cart'
import type { Product } from '../../types/product'

// Pure raw-state → display-ready derivation (design D3): the cart stores
// only identity + qty, so name/image/unit price/subtotal are always resolved
// fresh from the catalog here, never snapshotted into storage.
export function selectCartView(items: readonly CartItem[], catalog: readonly Product[]): CartView {
  const productsById = new Map(catalog.map((product) => [product.id, product]))
  const lines: CartLineView[] = []

  for (const item of items) {
    const product = productsById.get(item.productId)
    if (!product) continue

    const size = product.sizes.find((candidate) => candidate.ml === item.ml)
    if (!size) continue

    const unitPrice = size.price
    const lineTotal = unitPrice * item.qty
    lines.push({ line: item, product, unitPrice, lineTotal })
  }

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const itemCount = lines.reduce((sum, line) => sum + line.line.qty, 0)

  return { lines, subtotal, itemCount }
}
