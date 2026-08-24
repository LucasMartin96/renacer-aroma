import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  afterEach(() => {
    // BrowserRouter reads window.location directly — reset between tests so
    // a route change made by one test never leaks into the next.
    window.history.pushState({}, '', '/')
  })

  it('renders the brand name as the page heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /renacer aroma/i })).toBeInTheDocument()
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
})
