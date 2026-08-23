import { describe, expect, it } from 'vitest'
import { DEFAULT_CATALOG_PARAMS } from './catalogParams'
import { applyCatalog } from './applyCatalog'
import type { CatalogParams } from '../../types/catalog'
import type { Product } from '../../types/product'

const base: Product = {
  id: 'ra-00',
  name: 'Renacer 000',
  inspiredBy: 'Base Fragrance',
  gender: 'Unisex',
  family: 'Amaderado',
  sizes: [{ ml: 30, price: 15000 }],
  intensity: 'Media',
  duration: '6-8 horas',
  description: 'Fixture product for applyCatalog tests.',
  notes: { top: ['Bergamota'], heart: ['Jazmín'], base: ['Sándalo'] },
  image: 'fixture.jpg',
  stock: true,
}

const productA: Product = {
  ...base,
  id: 'ra-01',
  name: 'Renacer 001',
  inspiredBy: 'Coco Mademoiselle',
  gender: 'Femenino',
  family: 'Amaderado',
  sizes: [
    { ml: 30, price: 14000 },
    { ml: 50, price: 21000 },
  ],
  featured: true,
}

const productB: Product = {
  ...base,
  id: 'ra-02',
  name: 'Renacer 002',
  inspiredBy: 'Sauvage',
  gender: 'Masculino',
  family: 'Cítrico',
  sizes: [
    { ml: 30, price: 12000 },
    { ml: 100, price: 32000 },
  ],
}

const productC: Product = {
  ...base,
  id: 'ra-03',
  name: 'Aroma 003',
  inspiredBy: 'Good Girl',
  gender: 'Femenino',
  family: 'Floral',
  sizes: [{ ml: 50, price: 18000 }],
  featured: true,
}

const productD: Product = {
  ...base,
  id: 'ra-04',
  name: 'Bruma 004',
  inspiredBy: 'Acqua di Giò',
  gender: 'Unisex',
  family: 'Cítrico',
  sizes: [
    { ml: 30, price: 10000 },
    { ml: 100, price: 25000 },
  ],
}

const catalog: readonly Product[] = [productA, productB, productC, productD]

describe('applyCatalog — filtering', () => {
  it('returns every product, unfiltered, when params are all defaults', () => {
    const result = applyCatalog(catalog, DEFAULT_CATALOG_PARAMS)

    expect(result.total).toBe(4)
    expect(result.isEmpty).toBe(false)
    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-01', 'ra-02', 'ra-03', 'ra-04'])
  })

  it('filters by gender', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, gender: 'Femenino' })

    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-01', 'ra-03'])
  })

  it('filters by family', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, family: 'Cítrico' })

    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-02', 'ra-04'])
  })

  it('filters by ml (product must offer a size with that exact ml)', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, ml: 100 })

    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-02', 'ra-04'])
  })

  it('filters by price range using ANY size price when no ml filter is active', () => {
    const result = applyCatalog(catalog, {
      ...DEFAULT_CATALOG_PARAMS,
      minPrice: 9000,
      maxPrice: 13000,
    })

    // ra-02 (12000@30ml) and ra-04 (10000@30ml) each have SOME size in range.
    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-02', 'ra-04'])
  })

  it('combines gender + family filters with AND logic', () => {
    const result = applyCatalog(catalog, {
      ...DEFAULT_CATALOG_PARAMS,
      gender: 'Unisex',
      family: 'Cítrico',
    })

    expect(result.items.map((p) => p.id)).toEqual(['ra-04'])
  })

  it('empty result when a filter combination matches nothing (spec: Empty state)', () => {
    const result = applyCatalog(catalog, {
      ...DEFAULT_CATALOG_PARAMS,
      gender: 'Masculino',
      family: 'Floral',
    })

    expect(result.items).toEqual([])
    expect(result.total).toBe(0)
    expect(result.isEmpty).toBe(true)
  })
})

// The subtlest rule in the whole scaffold (design + proposal, explicitly
// flagged): when the ml filter is active, price-range filtering tests ONLY
// that specific size's price. When no ml filter is active, price-range
// filtering matches if ANY of the product's sizes falls in range. A single
// product with one size in-range and another out-of-range must yield a
// DIFFERENT inclusion result depending on whether ml is active.
describe('applyCatalog — ml + price-range coupling (subtlest rule)', () => {
  const couplingProduct: Product = {
    ...base,
    id: 'ra-cp',
    name: 'Coupling Product',
    sizes: [
      { ml: 30, price: 10000 }, // inside [8000, 15000]
      { ml: 100, price: 50000 }, // outside [8000, 15000]
    ],
  }
  const couplingCatalog: readonly Product[] = [couplingProduct]
  const priceRange = { minPrice: 8000, maxPrice: 15000 }

  it('WITHOUT an ml filter: included, because the 30ml size falls in range', () => {
    const params: CatalogParams = { ...DEFAULT_CATALOG_PARAMS, ...priceRange }

    const result = applyCatalog(couplingCatalog, params)

    expect(result.items.map((p) => p.id)).toEqual(['ra-cp'])
  })

  it('WITH ml=100 active: excluded, even though the OTHER size (30ml) is in range — only the 100ml price is tested', () => {
    const params: CatalogParams = { ...DEFAULT_CATALOG_PARAMS, ml: 100, ...priceRange }

    const result = applyCatalog(couplingCatalog, params)

    expect(result.items).toEqual([])
  })

  it('WITH ml=30 active: included, because the ml-filtered size price (10000) is itself in range', () => {
    const params: CatalogParams = { ...DEFAULT_CATALOG_PARAMS, ml: 30, ...priceRange }

    const result = applyCatalog(couplingCatalog, params)

    expect(result.items.map((p) => p.id)).toEqual(['ra-cp'])
  })
})

describe('applyCatalog — search', () => {
  it('matches by name, case-insensitive, partial', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, q: 'renacer' })

    expect(result.items.map((p) => p.id).sort()).toEqual(['ra-01', 'ra-02'])
  })

  it('matches by "inspirado en" (inspiredBy), case-insensitive, partial', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, q: 'SAUVAGE' })

    expect(result.items.map((p) => p.id)).toEqual(['ra-02'])
  })

  it('is diacritic-insensitive', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, q: 'gio' })

    // inspiredBy "Acqua di Giò" must match the unaccented query.
    expect(result.items.map((p) => p.id)).toEqual(['ra-04'])
  })

  it('an empty query is a no-op (matches everything)', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, q: '' })

    expect(result.total).toBe(4)
  })

  it('combines with a filter (AND logic)', () => {
    const result = applyCatalog(catalog, {
      ...DEFAULT_CATALOG_PARAMS,
      gender: 'Femenino',
      q: 'good',
    })

    expect(result.items.map((p) => p.id)).toEqual(['ra-03'])
  })
})

describe('applyCatalog — sort', () => {
  it('destacados: featured products first, then alphabetical', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, sort: 'destacados' })

    // Featured: ra-01, ra-03 ("Aroma 003" < "Renacer 001" alphabetically).
    // Non-featured: ra-04, ra-02 ("Bruma 004" < "Renacer 002" alphabetically).
    expect(result.items.map((p) => p.id)).toEqual(['ra-03', 'ra-01', 'ra-04', 'ra-02'])
  })

  it('precio-asc: ascending by effective price (minimum size price, no ml filter)', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, sort: 'precio-asc' })

    // Effective (min) prices: ra-04=10000, ra-02=12000, ra-01=14000, ra-03=18000.
    expect(result.items.map((p) => p.id)).toEqual(['ra-04', 'ra-02', 'ra-01', 'ra-03'])
  })

  it('precio-desc: descending by effective price', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, sort: 'precio-desc' })

    expect(result.items.map((p) => p.id)).toEqual(['ra-03', 'ra-01', 'ra-02', 'ra-04'])
  })

  it('precio-asc with an ml filter active sorts by THAT size price, not the minimum', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, ml: 100, sort: 'precio-asc' })

    // Only ra-02 (32000@100ml) and ra-04 (25000@100ml) offer 100ml.
    expect(result.items.map((p) => p.id)).toEqual(['ra-04', 'ra-02'])
  })

  it('alfabetico: localeCompare by name', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, sort: 'alfabetico' })

    expect(result.items.map((p) => p.id)).toEqual(['ra-03', 'ra-04', 'ra-01', 'ra-02'])
  })

  it('tiebreaks equal-name comparisons by id for deterministic ordering', () => {
    const tieCatalog: readonly Product[] = [
      { ...base, id: 'ra-b', name: 'Mismo Nombre' },
      { ...base, id: 'ra-a', name: 'Mismo Nombre' },
    ]

    const result = applyCatalog(tieCatalog, { ...DEFAULT_CATALOG_PARAMS, sort: 'alfabetico' })

    expect(result.items.map((p) => p.id)).toEqual(['ra-a', 'ra-b'])
  })
})

describe('applyCatalog — pagination', () => {
  it('paginates at 12 per page by default', () => {
    const bigCatalog: readonly Product[] = Array.from({ length: 14 }, (_, index) => ({
      ...base,
      id: `ra-${String(index + 1).padStart(2, '0')}`,
      name: `Renacer ${String(index + 1).padStart(3, '0')}`,
    }))

    const firstPage = applyCatalog(bigCatalog, DEFAULT_CATALOG_PARAMS)
    expect(firstPage.items).toHaveLength(12)
    expect(firstPage.total).toBe(14)
    expect(firstPage.pageCount).toBe(2)
    expect(firstPage.page).toBe(1)

    const secondPage = applyCatalog(bigCatalog, { ...DEFAULT_CATALOG_PARAMS, page: 2 })
    expect(secondPage.items).toHaveLength(2)
    expect(secondPage.page).toBe(2)
  })

  it('accepts a custom perPage', () => {
    const result = applyCatalog(catalog, DEFAULT_CATALOG_PARAMS, 2)

    expect(result.items).toHaveLength(2)
    expect(result.pageCount).toBe(2)
  })

  it('clamps an out-of-range requested page to the last valid page instead of erroring', () => {
    const result = applyCatalog(catalog, { ...DEFAULT_CATALOG_PARAMS, page: 9 }, 2)

    expect(result.pageCount).toBe(2)
    expect(result.page).toBe(2)
    expect(result.items).toHaveLength(2)
  })

  it('empty state precedes pagination: zero matches means page 1 of 1, not an error', () => {
    const result = applyCatalog(catalog, {
      ...DEFAULT_CATALOG_PARAMS,
      gender: 'Masculino',
      family: 'Floral',
      page: 5,
    })

    expect(result.isEmpty).toBe(true)
    expect(result.total).toBe(0)
    expect(result.page).toBe(1)
    expect(result.pageCount).toBe(1)
    expect(result.items).toEqual([])
  })
})
