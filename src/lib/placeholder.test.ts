import { describe, expect, it } from 'vitest'
import { placeholderImage } from './placeholder'

describe('placeholderImage', () => {
  it('builds a placehold.co URL with brand colors and the encoded product name', () => {
    expect(placeholderImage('Ámbar Nocturno')).toBe(
      'https://placehold.co/600x800/084449/f7f4ee?text=%C3%81mbar%20Nocturno',
    )
  })

  it('encodes a different name into a different query text', () => {
    expect(placeholderImage('Rosa Blanca')).toBe(
      'https://placehold.co/600x800/084449/f7f4ee?text=Rosa%20Blanca',
    )
  })
})
