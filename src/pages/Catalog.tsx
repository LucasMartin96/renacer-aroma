import { useEffect, useRef } from 'react'
import { Seo } from '../components/seo/Seo'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Pagination } from '../components/ui/Pagination'
import { PRODUCTS } from '../data/products'
import { applyCatalog } from '../features/catalog/applyCatalog'
import { serializeCatalogParams } from '../features/catalog/catalogParams'
import { FilterPanel } from '../features/catalog/FilterPanel'
import { FilterSheet } from '../features/catalog/FilterSheet'
import { ProductGrid } from '../features/catalog/ProductGrid'
import { SortSelect } from '../features/catalog/SortSelect'
import { useCatalogParams } from '../features/catalog/useCatalogParams'
import type { CatalogParams } from '../types/catalog'

// Small pure derivation, not a shared cross-cutting contract (unlike
// applyCatalog) — kept local and untested, mirroring the design's own
// framing of the related-products derivation in ProductDetail.tsx.
function buildCatalogTitle(params: CatalogParams): string {
  const parts: string[] = []
  if (params.gender) parts.push(params.gender)
  if (params.family) parts.push(params.family)
  if (params.q) parts.push(`"${params.q}"`)
  const suffix = parts.length > 0 ? ` — ${parts.join(', ')}` : ''
  return `Catálogo${suffix} — Renacer Aroma Perfumería`
}

export default function Catalog() {
  const { params, update } = useCatalogParams(PRODUCTS)
  const result = applyCatalog(PRODUCTS, params)

  // Design a11y spec: "on page change moves focus to the grid heading
  // (tabIndex={-1})". Skips the very first render so the page doesn't steal
  // focus from the URL bar / initial load.
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [result.page])

  function buildHref(page: number): string {
    const query = serializeCatalogParams({ ...params, page }).toString()
    return query ? `/catalogo?${query}` : '/catalogo'
  }

  return (
    <>
      <Seo
        title={buildCatalogTitle(params)}
        description="Catálogo de perfumes inspirados — Renacer Aroma Perfumería."
        path="/catalogo"
      />
      <div className="mx-auto max-w-7xl px-6 py-section">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-serif text-3xl text-ink focus:outline-none"
        >
          Catálogo
        </h1>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <FilterSheet params={params} onChange={update} />
          <div className="flex flex-1 items-end justify-end gap-4">
            <div className="w-full max-w-xs">
              <label htmlFor="catalog-search" className="text-sm font-medium text-ink">
                Buscar
              </label>
              <Input
                id="catalog-search"
                type="search"
                placeholder="Nombre o inspirado en…"
                value={params.q}
                onChange={(event) => update({ q: event.target.value })}
                className="mt-1.5"
              />
            </div>
            <SortSelect value={params.sort} onChange={(sort) => update({ sort })} />
          </div>
        </div>

        <div className="mt-8 flex gap-10">
          <aside className="hidden w-64 flex-shrink-0 lg:block">
            <FilterPanel params={params} onChange={update} />
          </aside>

          <div className="flex-1">
            {result.isEmpty ? (
              <EmptyState
                title="No encontramos productos"
                description="Probá ajustando los filtros, el tamaño o la búsqueda."
              />
            ) : (
              <>
                <ProductGrid products={result.items} />
                <Pagination
                  className="mt-12"
                  currentPage={result.page}
                  pageCount={result.pageCount}
                  buildHref={buildHref}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
