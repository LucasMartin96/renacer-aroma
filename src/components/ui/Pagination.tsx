import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export interface PaginationProps {
  currentPage: number
  pageCount: number
  buildHref: (page: number) => string
  className?: string
}

// catalog-browsing spec: "Hidden when unnecessary" + "Empty precedes
// pagination" scenarios both rely on this component rendering nothing when
// pageCount <= 1. `aria-current="page"` on the active link is the other
// real, testable behavior here — see Pagination.test.tsx.
export function Pagination({ currentPage, pageCount, buildHref, className }: PaginationProps) {
  if (pageCount <= 1) return null

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Paginación"
      className={cn('flex items-center justify-center gap-2', className)}
    >
      {pages.map((page) => {
        const isCurrent = page === currentPage
        return (
          <Link
            key={page}
            to={buildHref(page)}
            aria-current={isCurrent ? 'page' : undefined}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded border text-sm',
              isCurrent
                ? 'border-brand-primary bg-brand-primary text-brand-cream'
                : 'border-hairline text-ink hover:border-hairline-strong',
            )}
          >
            {page}
          </Link>
        )
      })}
    </nav>
  )
}
