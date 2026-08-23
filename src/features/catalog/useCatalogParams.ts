import { useCallback, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { CatalogParams } from '../../types/catalog'
import type { Product } from '../../types/product'
import { applyCatalog } from './applyCatalog'
import { DEFAULT_CATALOG_PARAMS, parseCatalogParams, serializeCatalogParams } from './catalogParams'

export interface UseCatalogParamsResult {
  params: CatalogParams
  update(patch: Partial<CatalogParams>): void
  reset(): void
}

// The ONLY write path to the catalog's query string (design: "Desync
// elimination" — no other component should call setSearchParams directly).
// Takes the catalog explicitly (rather than importing PRODUCTS internally)
// so it stays directly renderHook-testable with fixture data — mirroring
// useCartState's `catalog` parameter (see features/cart/useCart.ts).
export function useCatalogParams(catalog: readonly Product[]): UseCatalogParamsResult {
  const [searchParams, setSearchParams] = useSearchParams()

  const params = useMemo(() => parseCatalogParams(searchParams), [searchParams])
  const result = useMemo(() => applyCatalog(catalog, params), [catalog, params])

  // D4: the read above is clamped display-only. This effect normalizes the
  // URL with `replace: true` only when the requested page differs from the
  // actually clamped page — self-terminating (only fires again on a genuine
  // mismatch) and avoids polluting browser history with a `push`.
  useEffect(() => {
    if (params.page !== result.page) {
      setSearchParams(serializeCatalogParams({ ...params, page: result.page }), {
        replace: true,
      })
    }
  }, [params, result.page, setSearchParams])

  const update = useCallback(
    (patch: Partial<CatalogParams>) => {
      const next: CatalogParams = { ...params, ...patch }
      const changedNonPageKey = Object.keys(patch).some((key) => key !== 'page')
      if (changedNonPageKey) {
        next.page = 1
      }
      setSearchParams(serializeCatalogParams(next))
    },
    [params, setSearchParams],
  )

  const reset = useCallback(() => {
    setSearchParams(serializeCatalogParams(DEFAULT_CATALOG_PARAMS))
  }, [setSearchParams])

  return { params, update, reset }
}
