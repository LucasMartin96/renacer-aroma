import { describe, expect, it } from 'vitest'
import type { CatalogParams } from '../../types/catalog'
import { DEFAULT_CATALOG_PARAMS, parseCatalogParams, serializeCatalogParams } from './catalogParams'

function sp(query: string): URLSearchParams {
  return new URLSearchParams(query)
}

describe('DEFAULT_CATALOG_PARAMS', () => {
  it('has every filter unset, the default sort, and page 1', () => {
    expect(DEFAULT_CATALOG_PARAMS).toEqual({
      gender: null,
      family: null,
      minPrice: null,
      maxPrice: null,
      ml: null,
      q: '',
      sort: 'destacados',
      page: 1,
    })
  })
})

describe('parseCatalogParams', () => {
  it('returns all defaults for an empty query string', () => {
    expect(parseCatalogParams(sp(''))).toEqual(DEFAULT_CATALOG_PARAMS)
  })

  it('parses a fully populated, valid query string', () => {
    const result = parseCatalogParams(
      sp(
        'genero=Femenino&familia=Amaderado&min=10000&max=30000&ml=50&q=Coco&orden=precio-asc&page=2',
      ),
    )

    expect(result).toEqual({
      gender: 'Femenino',
      family: 'Amaderado',
      minPrice: 10000,
      maxPrice: 30000,
      ml: 50,
      q: 'Coco',
      sort: 'precio-asc',
      page: 2,
    })
  })

  it('falls back to null for an unknown gender value, never throwing', () => {
    expect(() => parseCatalogParams(sp('genero=Alien'))).not.toThrow()
    expect(parseCatalogParams(sp('genero=Alien')).gender).toBeNull()
  })

  it('falls back to null for an unknown family value', () => {
    expect(parseCatalogParams(sp('familia=Metalico')).family).toBeNull()
  })

  it('falls back to the default sort for an unknown orden value', () => {
    expect(parseCatalogParams(sp('orden=barato')).sort).toBe('destacados')
  })

  it('falls back to null for a non-numeric min/max/ml, never throwing', () => {
    expect(() => parseCatalogParams(sp('min=xyz&max=xyz&ml=xyz'))).not.toThrow()
    const result = parseCatalogParams(sp('min=xyz&max=xyz&ml=xyz'))
    expect(result.minPrice).toBeNull()
    expect(result.maxPrice).toBeNull()
    expect(result.ml).toBeNull()
  })

  it('falls back to null for a negative min/max/ml', () => {
    const result = parseCatalogParams(sp('min=-100&max=-1&ml=-30'))
    expect(result.minPrice).toBeNull()
    expect(result.maxPrice).toBeNull()
    expect(result.ml).toBeNull()
  })

  it('defaults page to 1 when missing, non-numeric, or NaN', () => {
    expect(parseCatalogParams(sp('')).page).toBe(1)
    expect(parseCatalogParams(sp('page=abc')).page).toBe(1)
    expect(parseCatalogParams(sp('page=NaN')).page).toBe(1)
  })

  it('clamps page to 1 when it is zero or negative', () => {
    expect(parseCatalogParams(sp('page=0')).page).toBe(1)
    expect(parseCatalogParams(sp('page=-5')).page).toBe(1)
  })

  it('truncates a fractional page to its integer part', () => {
    expect(parseCatalogParams(sp('page=3.9')).page).toBe(3)
  })

  it('spec: Malformed input tolerance — ?page=abc&price=xyz falls back to defaults without throwing', () => {
    expect(() => parseCatalogParams(sp('page=abc&price=xyz'))).not.toThrow()
    expect(parseCatalogParams(sp('page=abc&price=xyz'))).toEqual(DEFAULT_CATALOG_PARAMS)
  })
})

describe('serializeCatalogParams', () => {
  it('produces an empty URLSearchParams for the default params (page 1 omitted)', () => {
    expect(serializeCatalogParams(DEFAULT_CATALOG_PARAMS).toString()).toBe('')
  })

  it('omits keys equal to their default and includes only non-default keys', () => {
    const result = serializeCatalogParams({
      ...DEFAULT_CATALOG_PARAMS,
      gender: 'Femenino',
      page: 2,
    })

    expect(result.get('genero')).toBe('Femenino')
    expect(result.get('page')).toBe('2')
    expect(result.has('familia')).toBe(false)
    expect(result.has('min')).toBe(false)
    expect(result.has('max')).toBe(false)
    expect(result.has('ml')).toBe(false)
    expect(result.has('q')).toBe(false)
    expect(result.has('orden')).toBe(false)
  })

  it('round-trips a fully populated params object through parse (spec: Filter shareable)', () => {
    const params: CatalogParams = {
      gender: 'Masculino',
      family: 'Cítrico',
      minPrice: 12000,
      maxPrice: 40000,
      ml: 100,
      q: 'Sauvage',
      sort: 'alfabetico',
      page: 3,
    }

    expect(parseCatalogParams(serializeCatalogParams(params))).toEqual(params)
  })
})
