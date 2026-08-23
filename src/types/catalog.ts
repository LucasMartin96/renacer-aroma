import type { Family, Gender, Product } from './product'

export type SortKey = 'destacados' | 'precio-asc' | 'precio-desc' | 'alfabetico'

export interface CatalogParams {
  gender: Gender | null
  family: Family | null
  minPrice: number | null
  maxPrice: number | null
  ml: number | null
  q: string
  sort: SortKey
  page: number
}

export interface CatalogResult {
  items: Product[]
  total: number
  page: number
  pageCount: number
  isEmpty: boolean
}
