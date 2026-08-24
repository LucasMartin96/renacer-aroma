import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { JsonLd } from '../components/seo/JsonLd'
import { productJsonLd } from '../components/seo/jsonLdBuilders'
import { Seo } from '../components/seo/Seo'
import { Button } from '../components/ui/Button'
import { Price } from '../components/ui/Price'
import { ProductImage } from '../components/ui/ProductImage'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PRODUCTS } from '../data/products'
import { useCart } from '../features/cart/CartContext'
import { ProductGrid } from '../features/catalog/ProductGrid'
import { cn } from '../lib/cn'
import type { Product } from '../types/product'
import NotFound from './NotFound'

const RELATED_LIMIT = 4
const ADD_FEEDBACK_DURATION_MS = 2000

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = PRODUCTS.find((item) => item.id === id)

  if (!product) {
    return (
      <>
        {/* Design D9: unknown/invalid :id renders NotFound at the SAME url
            (no redirect) + noindex, instead of a route-level catch-all. */}
        <Seo
          title="Producto no encontrado — Renacer Aroma Perfumería"
          description="El producto que buscás no existe o ya no está disponible."
          path={`/producto/${id ?? ''}`}
          noindex
        />
        <NotFound />
      </>
    )
  }

  return <ProductDetailView product={product} />
}

function ProductDetailView({ product }: { product: Product }) {
  const { add } = useCart()
  const [selectedMl, setSelectedMl] = useState(product.sizes[0].ml)
  const [justAdded, setJustAdded] = useState(false)

  const selectedSize = product.sizes.find((size) => size.ml === selectedMl) ?? product.sizes[0]

  // Trivial in-component derivation, not a shared pure-function contract
  // (prompt: "not a new pure-function contract per the design, just a
  // filter+slice in the component").
  const related = PRODUCTS.filter(
    (item) => item.family === product.family && item.id !== product.id,
  ).slice(0, RELATED_LIMIT)

  function handleAddToCart() {
    add(product.id, selectedSize.ml)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), ADD_FEEDBACK_DURATION_MS)
  }

  return (
    <>
      <Seo
        title={`${product.name} — Renacer Aroma Perfumería`}
        description={`Inspirado en ${product.inspiredBy}. ${product.description}`}
        path={`/producto/${product.id}`}
        image={product.image}
      />
      {/* seo-accessibility-performance spec: "Route metadata — GIVEN
          /producto/:id, THEN JSON-LD Product reflects that product." D7:
          rendered in place, not hoisted. */}
      <JsonLd data={productJsonLd(product)} />
      <div className="mx-auto max-w-6xl px-6 py-section">
        <div className="grid gap-10 lg:grid-cols-2">
          <ProductImage
            src={product.image}
            alt={product.name}
            width={600}
            height={800}
            priority
            className="w-full"
          />

          <div>
            {/* WU8 AA contrast fix: recolored from `text-brand-accent`
                (~2.6:1 on cream, fails AA — see components/ui/Field.tsx) to
                `text-brand-primary` (~9.9:1). */}
            <p className="text-xs uppercase tracking-label text-brand-primary">
              Inspirado en {product.inspiredBy}
            </p>
            <h1 className="mt-2 font-serif text-3xl text-ink">{product.name}</h1>
            <Price
              amount={selectedSize.price}
              data-testid="selected-price"
              className="mt-4 text-2xl"
            />

            <fieldset className="mt-6">
              <legend className="text-sm font-medium text-ink">Tamaño</legend>
              <div className="mt-2 flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.ml}
                    type="button"
                    onClick={() => setSelectedMl(size.ml)}
                    aria-pressed={size.ml === selectedMl}
                    className={cn(
                      'rounded border px-4 py-2 text-sm transition-colors duration-brand ease-brand',
                      size.ml === selectedMl
                        ? 'border-brand-primary bg-brand-primary text-brand-cream'
                        : 'border-hairline text-ink hover:border-hairline-strong',
                    )}
                  >
                    {size.ml} ml
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="mt-6 text-ink-muted">{product.description}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-ink-muted">Intensidad</dt>
                <dd className="text-ink">{product.intensity}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Duración</dt>
                <dd className="text-ink">{product.duration}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2 text-sm">
              <p>
                <span className="font-medium text-ink">Salida:</span> {product.notes.top.join(', ')}
              </p>
              <p>
                <span className="font-medium text-ink">Corazón:</span>{' '}
                {product.notes.heart.join(', ')}
              </p>
              <p>
                <span className="font-medium text-ink">Fondo:</span> {product.notes.base.join(', ')}
              </p>
            </div>

            <Button onClick={handleAddToCart} className="mt-8" disabled={!product.stock}>
              {justAdded
                ? '¡Agregado al carrito!'
                : product.stock
                  ? 'Agregar al carrito'
                  : 'Sin stock'}
            </Button>
            <p aria-live="polite" className="sr-only">
              {justAdded ? `${product.name} agregado al carrito` : ''}
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <SectionHeading title="También te puede gustar" />
            <div className="mt-6">
              <ProductGrid products={related} />
            </div>
          </div>
        )}
      </div>
    </>
  )
}
