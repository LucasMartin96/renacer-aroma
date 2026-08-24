import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Catalog from './Catalog'

function renderCatalog(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Catalog />
    </MemoryRouter>,
  )
}

// catalog-browsing spec scenarios: "Empty state", "Hidden when unnecessary",
// "Empty precedes pagination". Real production logic exercised end-to-end:
// useCatalogParams -> applyCatalog -> EmptyState/Pagination.
describe('Catalog page', () => {
  it('renders an empty state instead of the grid when the search matches nothing (spec: Empty state)', () => {
    renderCatalog('/catalogo?q=zzz-no-existe-xyz')

    expect(screen.getByText(/no encontramos productos/i)).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Paginación' })).not.toBeInTheDocument()
  })

  it('hides the pagination nav when the filtered result fits on one page (spec: Hidden when unnecessary)', () => {
    // Every family has exactly 5 products (design: 6 families x 5 items) —
    // always under the 12/page default, so this always fits one page.
    renderCatalog('/catalogo?familia=Floral')

    expect(screen.queryByRole('navigation', { name: 'Paginación' })).not.toBeInTheDocument()
    // Companion non-empty assertion (triangulation): the grid DID render
    // real items, proving the hidden pagination isn't just an empty result.
    expect(screen.getAllByRole('link', { name: /inspirado en/i }).length).toBeGreaterThan(0)
  })

  it('shows the pagination nav with aria-current on the active page when results span multiple pages', () => {
    renderCatalog('/catalogo?page=2')

    const nav = screen.getByRole('navigation', { name: 'Paginación' })
    const currentPageLink = within(nav).getByRole('link', { current: 'page' })
    expect(currentPageLink).toHaveTextContent('2')
  })
})
