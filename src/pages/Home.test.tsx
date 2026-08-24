import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../data/products'
import Home from './Home'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )
}

// home-page spec: "Featured grid sourced correctly — GIVEN products with
// featured: true, WHEN home renders, THEN only those appear in the featured
// section."
describe('Home', () => {
  it('shows a featured product in the featured grid', () => {
    const featuredProduct = PRODUCTS.find((product) => product.featured)
    if (!featuredProduct) throw new Error('Fixture requires at least one featured product')

    renderHome()

    expect(screen.getByText(featuredProduct.name)).toBeInTheDocument()
  })

  it('does not show a non-featured product in the featured grid', () => {
    const nonFeaturedProduct = PRODUCTS.find((product) => !product.featured)
    if (!nonFeaturedProduct) throw new Error('Fixture requires at least one non-featured product')

    renderHome()

    expect(screen.queryByText(nonFeaturedProduct.name)).not.toBeInTheDocument()
  })

  it('renders every product link in the featured grid from the featured:true set (triangulation)', () => {
    const featuredIds = new Set(PRODUCTS.filter((product) => product.featured).map((p) => p.id))
    renderHome()

    const productLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('/producto/'))

    expect(productLinks.length).toBeGreaterThan(0)
    for (const link of productLinks) {
      const id = link.getAttribute('href')?.replace('/producto/', '')
      expect(id !== undefined && featuredIds.has(id)).toBe(true)
    }
  })

  it('renders the primary and secondary hero CTAs', () => {
    renderHome()

    // Both the hero and the closing CTA render a "Ver catálogo" link (design
    // has no explicit "exactly one" scenario) — every match must point to
    // /catalogo.
    const catalogLinks = screen.getAllByRole('link', { name: 'Ver catálogo' })
    expect(catalogLinks.length).toBeGreaterThan(0)
    for (const link of catalogLinks) {
      expect(link).toHaveAttribute('href', '/catalogo')
    }
    expect(screen.getByText('Consultar por WhatsApp')).toBeInTheDocument()
  })
})
