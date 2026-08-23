import { describe, expect, it } from 'vitest'
import { formatPrice } from './formatPrice'

// es-AR currency formatting inserts U+00A0 (non-breaking space) between the
// "$" sign and the digits — spelled out explicitly so the fixture is legible.
const NBSP = ' '

describe('formatPrice', () => {
  it('formats a price as ARS currency via Intl.NumberFormat es-AR', () => {
    expect(formatPrice(24500)).toBe(`$${NBSP}24.500`)
  })

  it('formats a different price with a different grouping', () => {
    expect(formatPrice(12000)).toBe(`$${NBSP}12.000`)
  })

  it('rounds to zero fraction digits', () => {
    expect(formatPrice(999.6)).toBe(`$${NBSP}1.000`)
  })
})
