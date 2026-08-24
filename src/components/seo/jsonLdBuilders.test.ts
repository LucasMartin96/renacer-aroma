import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../../data/products'
import { site } from '../../config/site'
import { organizationJsonLd, productJsonLd, websiteJsonLd } from './jsonLdBuilders'

// seo-accessibility-performance spec: "Route metadata — GIVEN /producto/:id,
// WHEN rendered, THEN <title>, meta description and JSON-LD Product reflect
// that product." This file covers the JSON-LD half via the pure builder
// (design: "productJsonLd... pure and unit-tested").
describe('productJsonLd', () => {
  const inStockProduct = PRODUCTS.find((product) => product.stock)
  const outOfStockProduct = PRODUCTS.find((product) => !product.stock)

  if (!inStockProduct || !outOfStockProduct) {
    throw new Error('Fixture requires both an in-stock and an out-of-stock product')
  }

  it('reflects the product name, description and image', () => {
    const result = productJsonLd(inStockProduct)

    expect(result.name).toBe(inStockProduct.name)
    expect(result.description).toBe(inStockProduct.description)
    expect(result.image).toBe(inStockProduct.image)
    expect(result['@type']).toBe('Product')
  })

  it('emits ARS currency and a price range spanning the product sizes', () => {
    const result = productJsonLd(inStockProduct)
    const prices = inStockProduct.sizes.map((size) => size.price)

    expect(result.offers.priceCurrency).toBe('ARS')
    expect(result.offers.lowPrice).toBe(Math.min(...prices))
    expect(result.offers.highPrice).toBe(Math.max(...prices))
  })

  it('maps stock: true to schema.org InStock availability', () => {
    const result = productJsonLd(inStockProduct)

    expect(result.offers.availability).toBe('https://schema.org/InStock')
  })

  it('maps stock: false to schema.org OutOfStock availability (triangulation)', () => {
    const result = productJsonLd(outOfStockProduct)

    expect(result.offers.availability).toBe('https://schema.org/OutOfStock')
  })
})

describe('organizationJsonLd', () => {
  it('reflects the site name, url and social links', () => {
    const result = organizationJsonLd()

    expect(result.name).toBe(site.name)
    expect(result.url).toBe(site.url)
    expect(result.sameAs).toEqual([site.social.instagram, site.social.facebook, site.social.tiktok])
  })
})

describe('websiteJsonLd', () => {
  it('reflects the site name and url', () => {
    const result = websiteJsonLd()

    expect(result.name).toBe(site.name)
    expect(result.url).toBe(site.url)
  })
})
