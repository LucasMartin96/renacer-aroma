import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  afterEach(() => {
    // BrowserRouter reads window.location directly — reset between tests so
    // a route change made by one test never leaks into the next.
    window.history.pushState({}, '', '/')
  })

  it('renders the code-split Home page as the page heading (WU8 routing wiring)', async () => {
    // Home became a React.lazy route in WU8 (design routing table: "/" ->
    // Home, React.lazy) — this must now be async like the other route
    // assertions below, since it no longer renders synchronously.
    render(<App />)

    expect(
      await screen.findByRole('heading', { name: /renacer aroma/i, level: 1 }),
    ).toBeInTheDocument()
  })

  it('renders the code-split Catalog page when navigating to /catalogo (WU6 routing wiring)', async () => {
    window.history.pushState({}, '', '/catalogo')
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Catálogo' })).toBeInTheDocument()
  })

  it('renders the code-split Checkout page when navigating to /checkout (WU7 routing wiring)', async () => {
    window.history.pushState({}, '', '/checkout')
    render(<App />)

    expect(
      await screen.findByRole('heading', { name: /finalizar pedido|carrito está vacío/i }),
    ).toBeInTheDocument()
  })

  it('renders the eager NotFound view for an unknown path via the catch-all route (WU8 routing wiring)', () => {
    window.history.pushState({}, '', '/esto-no-existe')
    render(<App />)

    // NotFound is imported eagerly (not React.lazy), so it must be present
    // synchronously — no findBy/await needed, unlike the lazy routes above
    // (design: "NotFound stays eager so a 404 never shows a spinner").
    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument()
  })

  it('renders the site-wide header, navigation, main and footer landmarks on the home route (a11y pass)', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the same footer landmark on a non-home route too (footer is site-wide, not Home-only)', async () => {
    window.history.pushState({}, '', '/catalogo')
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Catálogo' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
