import type { Product } from '../../types/product'
import { ProductCard } from './ProductCard'

export interface ProductGridProps {
  products: readonly Product[]
  className?: string
}

// Responsive grid (spec: "Responsive columns" — 2 cols <768px, 3 cols
// 768–1023px, 4 cols >=1024px, matching Tailwind's default md=768/lg=1024
// breakpoints). Untested by design — pure layout wrapper, no branching.
export function ProductGrid({ products, className }: ProductGridProps) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4 ${className ?? ''}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
