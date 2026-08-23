import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Pagination } from './Pagination'

function renderPagination(currentPage: number, pageCount: number) {
  return render(
    <MemoryRouter>
      <Pagination
        currentPage={currentPage}
        pageCount={pageCount}
        buildHref={(page) => `/catalogo?page=${page}`}
      />
    </MemoryRouter>,
  )
}

describe('Pagination', () => {
  it('marks the current page link with aria-current="page"', () => {
    renderPagination(2, 3)

    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: '1' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: '3' })).not.toHaveAttribute('aria-current')
  })

  it('exposes an accessible nav landmark labeled "Paginación"', () => {
    renderPagination(1, 2)

    expect(screen.getByRole('navigation', { name: 'Paginación' })).toBeInTheDocument()
  })

  it('renders nothing when the result fits on a single page', () => {
    const { container } = renderPagination(1, 1)

    expect(container).toBeEmptyDOMElement()
  })
})
