import { site } from '../../config/site'
import type { Product } from '../../types/product'

// Cross-cutting pure-function contracts (design: "productJsonLd,
// organizationJsonLd, websiteJsonLd are pure and unit-tested"). Consumed by
// <JsonLd data={...} /> (D7: rendered in place, not hoisted).

export interface ProductJsonLd {
  '@context': 'https://schema.org'
  '@type': 'Product'
  name: string
  description: string
  image: string
  brand: { '@type': 'Brand'; name: string }
  offers: {
    '@type': 'AggregateOffer'
    priceCurrency: 'ARS'
    lowPrice: number
    highPrice: number
    offerCount: number
    availability: 'https://schema.org/InStock' | 'https://schema.org/OutOfStock'
  }
}

// Design: "Product uses AggregateOffer over sizes with priceCurrency: 'ARS',
// lowPrice/highPrice, and availability derived from stock."
export function productJsonLd(product: Product): ProductJsonLd {
  const prices = product.sizes.map((size) => size.price)

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'ARS',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: product.sizes.length,
      availability: product.stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }
}

export interface OrganizationJsonLd {
  '@context': 'https://schema.org'
  '@type': 'Organization'
  name: string
  url: string
  sameAs: string[]
}

export function organizationJsonLd(): OrganizationJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok],
  }
}

export interface WebsiteJsonLd {
  '@context': 'https://schema.org'
  '@type': 'WebSite'
  name: string
  url: string
}

export function websiteJsonLd(): WebsiteJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
  }
}
