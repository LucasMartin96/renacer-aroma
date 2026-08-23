import { describe, expect, it } from 'vitest'
import { PRODUCTS } from './products'
import { formatPrice } from '../lib/formatPrice'
import type { Family, Gender, Intensity } from '../types/product'

// es-AR currency formatting inserts U+00A0 (non-breaking space) between the
// "$" sign and the digits — see src/lib/formatPrice.test.ts for the source
// of truth on this byte.
const NBSP = ' '

const GENDERS: readonly Gender[] = ['Femenino', 'Masculino', 'Unisex']
const FAMILIES: readonly Family[] = [
  'Amaderado',
  'Floral',
  'Oriental',
  'Cítrico',
  'Fougère',
  'Gourmand',
]
const INTENSITIES: readonly Intensity[] = ['Suave', 'Media', 'Alta']

describe('PRODUCTS seed dataset', () => {
  it('has between 24 and 36 items (spec: Dataset bounds)', () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(24)
    expect(PRODUCTS.length).toBeLessThanOrEqual(36)
  })

  it('has unique ids', () => {
    const ids = PRODUCTS.map((product) => product.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every product has valid enum values', () => {
    for (const product of PRODUCTS) {
      expect(GENDERS).toContain(product.gender)
      expect(FAMILIES).toContain(product.family)
      expect(INTENSITIES).toContain(product.intensity)
    }
  })

  it('every product has at least one size, ml and price strictly ascending', () => {
    for (const product of PRODUCTS) {
      expect(product.sizes.length).toBeGreaterThan(0)
      for (let i = 1; i < product.sizes.length; i += 1) {
        expect(product.sizes[i].ml).toBeGreaterThan(product.sizes[i - 1].ml)
        expect(product.sizes[i].price).toBeGreaterThan(product.sizes[i - 1].price)
      }
    }
  })

  it('every product has non-empty top, heart and base notes', () => {
    for (const product of PRODUCTS) {
      expect(product.notes.top.length).toBeGreaterThan(0)
      expect(product.notes.heart.length).toBeGreaterThan(0)
      expect(product.notes.base.length).toBeGreaterThan(0)
    }
  })

  it('every gender x family combination is represented (no dead-end filters)', () => {
    for (const gender of GENDERS) {
      for (const family of FAMILIES) {
        const match = PRODUCTS.some(
          (product) => product.gender === gender && product.family === family,
        )
        expect(match).toBe(true)
      }
    }
  })

  it('has a healthy mix of featured and out-of-stock products', () => {
    const featuredCount = PRODUCTS.filter((product) => product.featured === true).length
    const outOfStockCount = PRODUCTS.filter((product) => product.stock === false).length
    expect(featuredCount).toBeGreaterThanOrEqual(1)
    expect(outOfStockCount).toBeGreaterThanOrEqual(1)
  })

  it('every product name and inspiredBy is non-empty', () => {
    for (const product of PRODUCTS) {
      expect(product.name.trim().length).toBeGreaterThan(0)
      expect(product.inspiredBy.trim().length).toBeGreaterThan(0)
    }
  })

  it('formats every size price via Intl.NumberFormat es-AR (spec: Price formatting)', () => {
    for (const product of PRODUCTS) {
      for (const size of product.sizes) {
        const formatted = formatPrice(size.price)
        expect(formatted).toMatch(new RegExp(`^\\$${NBSP}\\d{1,3}(\\.\\d{3})*$`))
      }
    }
  })
})
