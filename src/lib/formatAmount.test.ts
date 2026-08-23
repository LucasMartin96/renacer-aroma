import { describe, expect, it } from 'vitest'
import { formatAmount } from './formatAmount'

describe('formatAmount', () => {
  it('groups thousands with a dot and no currency symbol (D5)', () => {
    expect(formatAmount(24500)).toBe('24.500')
  })

  it('formats a different amount with a different grouping', () => {
    expect(formatAmount(12000)).toBe('12.000')
  })

  it('rounds to zero fraction digits', () => {
    expect(formatAmount(999.6)).toBe('1.000')
  })
})
