import { Link } from 'react-router-dom'
import { Price } from '../../components/ui/Price'
import { ProductImage } from '../../components/ui/ProductImage'
import type { Product } from '../../types/product'

export interface ProductCardProps {
  product: Product
}

// Old-money hover micro-interaction (design brief): subtle image zoom + CTA
// reveal on hover, using the brand's own 250ms ease-out token
// (transitionDuration.brand / transitionTimingFunction.brand). Untested by
// design (Testing Strategy: "pure presentational leaves") — no branching
// beyond a Math.min over an always-non-empty `sizes` array (guaranteed by
// the Product type contract and WU3's dataset tests).
export function ProductCard({ product }: ProductCardProps) {
  const fromPrice = Math.min(...product.sizes.map((size) => size.price))

  return (
    <Link to={`/producto/${product.id}`} className="group block">
      <div className="relative overflow-hidden bg-surface-alt">
        <ProductImage
          src={product.image}
          alt={product.name}
          width={600}
          height={800}
          className="transition-transform duration-brand ease-brand group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink/70 py-2 text-center text-xs uppercase tracking-label text-brand-cream opacity-0 transition-all duration-brand ease-brand group-hover:translate-y-0 group-hover:opacity-100">
          Ver detalle
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <p className="font-serif text-base text-ink">{product.name}</p>
        <p className="text-xs text-ink-muted">Inspirado en {product.inspiredBy}</p>
        <p className="text-sm text-ink-muted">
          Desde <Price amount={fromPrice} className="text-sm" />
        </p>
      </div>
    </Link>
  )
}
