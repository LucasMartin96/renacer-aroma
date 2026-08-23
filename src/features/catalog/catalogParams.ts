import type { CatalogParams, SortKey } from '../../types/catalog'
import type { Family, Gender } from '../../types/product'

const GENDERS: readonly Gender[] = ['Femenino', 'Masculino', 'Unisex']
const FAMILIES: readonly Family[] = [
  'Amaderado',
  'Floral',
  'Oriental',
  'Cítrico',
  'Fougère',
  'Gourmand',
]
const SORT_KEYS: readonly SortKey[] = ['destacados', 'precio-asc', 'precio-desc', 'alfabetico']

// URL key mapping (design: "Catalog Filter/Sort/Pagination Module").
const URL_KEYS = {
  gender: 'genero',
  family: 'familia',
  minPrice: 'min',
  maxPrice: 'max',
  ml: 'ml',
  q: 'q',
  sort: 'orden',
  page: 'page',
} as const

export const DEFAULT_CATALOG_PARAMS: CatalogParams = {
  gender: null,
  family: null,
  minPrice: null,
  maxPrice: null,
  ml: null,
  q: '',
  sort: 'destacados',
  page: 1,
}

function parseEnum<T extends string>(value: string | null, allowed: readonly T[]): T | null {
  if (value !== null && (allowed as readonly string[]).includes(value)) {
    return value as T
  }
  return null
}

// Untrusted URL input must never throw (spec: Malformed input tolerance).
// Anything non-finite or negative falls back to "no filter" (null) rather
// than a clamped/guessed value — a malformed bound should behave exactly
// like an absent one.
function parseNonNegativeNumber(value: string | null): number | null {
  if (value === null) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

function parsePage(value: string | null): number {
  if (value === null) return DEFAULT_CATALOG_PARAMS.page
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : DEFAULT_CATALOG_PARAMS.page
}

// Reads filter+sort+page as one consistent unit from URLSearchParams
// (spec/design cross-cutting contract: "parseCatalogParams / applyCatalog").
// Never throws — every field independently falls back to its default.
export function parseCatalogParams(searchParams: URLSearchParams): CatalogParams {
  return {
    gender: parseEnum(searchParams.get(URL_KEYS.gender), GENDERS),
    family: parseEnum(searchParams.get(URL_KEYS.family), FAMILIES),
    minPrice: parseNonNegativeNumber(searchParams.get(URL_KEYS.minPrice)),
    maxPrice: parseNonNegativeNumber(searchParams.get(URL_KEYS.maxPrice)),
    ml: parseNonNegativeNumber(searchParams.get(URL_KEYS.ml)),
    q: searchParams.get(URL_KEYS.q) ?? DEFAULT_CATALOG_PARAMS.q,
    sort: parseEnum(searchParams.get(URL_KEYS.sort), SORT_KEYS) ?? DEFAULT_CATALOG_PARAMS.sort,
    page: parsePage(searchParams.get(URL_KEYS.page)),
  }
}

// Omits any key equal to its default so `page=1` never appears and
// `/catalogo` stays canonical (design: "serializeCatalogParams omits
// defaults").
export function serializeCatalogParams(params: CatalogParams): URLSearchParams {
  const result = new URLSearchParams()

  if (params.gender !== null) result.set(URL_KEYS.gender, params.gender)
  if (params.family !== null) result.set(URL_KEYS.family, params.family)
  if (params.minPrice !== null) result.set(URL_KEYS.minPrice, String(params.minPrice))
  if (params.maxPrice !== null) result.set(URL_KEYS.maxPrice, String(params.maxPrice))
  if (params.ml !== null) result.set(URL_KEYS.ml, String(params.ml))
  if (params.q !== DEFAULT_CATALOG_PARAMS.q) result.set(URL_KEYS.q, params.q)
  if (params.sort !== DEFAULT_CATALOG_PARAMS.sort) result.set(URL_KEYS.sort, params.sort)
  if (params.page !== DEFAULT_CATALOG_PARAMS.page) result.set(URL_KEYS.page, String(params.page))

  return result
}
