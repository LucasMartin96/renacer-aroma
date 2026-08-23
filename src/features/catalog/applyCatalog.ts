import { PRODUCTS_PER_PAGE } from '../../config/site'
import type { CatalogParams, CatalogResult } from '../../types/catalog'
import type { Product } from '../../types/product'

function priceInRange(price: number, min: number | null, max: number | null): boolean {
  if (min !== null && price < min) return false
  if (max !== null && price > max) return false
  return true
}

// The subtlest rule in the whole scaffold (design: "Catalog Filter/Sort/
// Pagination Module" — "This coupling is the subtle rule and is unit-tested
// directly"). When an `ml` filter is active, price-range filtering tests
// ONLY that specific size's price. When no `ml` filter is active, it matches
// if ANY of the product's sizes falls in range.
function passesPriceRange(product: Product, params: CatalogParams): boolean {
  if (params.minPrice === null && params.maxPrice === null) return true

  if (params.ml !== null) {
    const matchingSize = product.sizes.find((size) => size.ml === params.ml)
    if (!matchingSize) return false
    return priceInRange(matchingSize.price, params.minPrice, params.maxPrice)
  }

  return product.sizes.some((size) => priceInRange(size.price, params.minPrice, params.maxPrice))
}

function passesFilters(product: Product, params: CatalogParams): boolean {
  if (params.gender !== null && product.gender !== params.gender) return false
  if (params.family !== null && product.family !== params.family) return false
  if (params.ml !== null && !product.sizes.some((size) => size.ml === params.ml)) return false
  if (!passesPriceRange(product, params)) return false
  return true
}

// Trim + lowercase + strip diacritics, so "gio" matches "Giò" (design:
// "Search q: trimmed, lowercased, diacritics stripped").
function normalizeSearchText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

function matchesSearch(product: Product, q: string): boolean {
  const normalizedQuery = normalizeSearchText(q)
  if (normalizedQuery === '') return true

  return (
    normalizeSearchText(product.name).includes(normalizedQuery) ||
    normalizeSearchText(product.inspiredBy).includes(normalizedQuery)
  )
}

// The product's "effective price" for both the price-range filter and the
// price sorts: the ml-filtered size's price when ml is active, otherwise the
// minimum size price (design: "Sort" section).
function effectivePrice(product: Product, params: CatalogParams): number {
  if (params.ml !== null) {
    const matchingSize = product.sizes.find((size) => size.ml === params.ml)
    if (matchingSize) return matchingSize.price
  }
  return Math.min(...product.sizes.map((size) => size.price))
}

// Every comparator ends with a tiebreak on `id` so results stay deterministic
// under test (design).
function compareByFeaturedThenAlpha(a: Product, b: Product): number {
  const featuredDiff = Number(b.featured ?? false) - Number(a.featured ?? false)
  if (featuredDiff !== 0) return featuredDiff
  const alphaDiff = a.name.localeCompare(b.name, 'es-AR')
  if (alphaDiff !== 0) return alphaDiff
  return a.id.localeCompare(b.id)
}

function compareByAlpha(a: Product, b: Product): number {
  const alphaDiff = a.name.localeCompare(b.name, 'es-AR')
  if (alphaDiff !== 0) return alphaDiff
  return a.id.localeCompare(b.id)
}

function compareByPrice(direction: 1 | -1, params: CatalogParams) {
  return (a: Product, b: Product): number => {
    const priceDiff = (effectivePrice(a, params) - effectivePrice(b, params)) * direction
    if (priceDiff !== 0) return priceDiff
    return a.id.localeCompare(b.id)
  }
}

function sortProducts(products: readonly Product[], params: CatalogParams): Product[] {
  const sorted = products.slice()

  switch (params.sort) {
    case 'precio-asc':
      return sorted.sort(compareByPrice(1, params))
    case 'precio-desc':
      return sorted.sort(compareByPrice(-1, params))
    case 'alfabetico':
      return sorted.sort(compareByAlpha)
    case 'destacados':
    default:
      return sorted.sort(compareByFeaturedThenAlpha)
  }
}

// Composes filter -> search -> sort -> paginate as ONE unit (design: "Fixed
// pipeline precedence"), so page/filter state can never desync — the
// proposal's explicitly flagged risk.
export function applyCatalog(
  catalog: readonly Product[],
  params: CatalogParams,
  perPage: number = PRODUCTS_PER_PAGE,
): CatalogResult {
  const filtered = catalog.filter((product) => passesFilters(product, params))
  const searched = filtered.filter((product) => matchesSearch(product, params.q))
  const sorted = sortProducts(searched, params)

  const total = sorted.length
  const pageCount = Math.max(1, Math.ceil(total / perPage))
  const page = Math.min(Math.max(params.page, 1), pageCount)
  const start = (page - 1) * perPage
  const items = sorted.slice(start, start + perPage)

  return { items, total, page, pageCount, isEmpty: total === 0 }
}
