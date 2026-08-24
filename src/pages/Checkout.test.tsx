import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CartProvider } from '../features/cart/CartContext'
import { CART_KEY } from '../features/cart/cartStorage'
import Checkout from './Checkout'

function renderCheckout() {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={['/checkout']}>
        <Checkout />
      </MemoryRouter>
    </CartProvider>,
  )
}

function seedCart() {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify({ v: 1, items: [{ productId: 'ra-01', ml: 30, qty: 2 }] }),
  )
}

// whatsapp-checkout spec scenarios: "New-tab deep link", plus the empty-cart
// edge case (spec has no explicit scenario; implemented as a blocking
// empty-state message per this run's instructions, item 6).
describe('Checkout page', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.resetModules()
  })

  it('shows a blocking empty-cart message instead of the form when the cart has no items', async () => {
    renderCheckout()

    expect(await screen.findByText(/tu carrito está vacío/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /finalizar pedido/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ir al catálogo/i })).toHaveAttribute(
      'href',
      '/catalogo',
    )
  })

  it('disables the WhatsApp CTA when the configured phone is still a placeholder', async () => {
    vi.resetModules()
    vi.doMock('../config/site', async (importOriginal) => {
      const actual = await importOriginal<typeof import('../config/site')>()
      return { ...actual, site: { ...actual.site, whatsappNumber: '549351XXXXXXX' } }
    })

    seedCart()
    const { CartProvider: FreshCartProvider } = await import('../features/cart/CartContext')
    const { default: CheckoutWithPlaceholderPhone } = await import('./Checkout')
    render(
      <FreshCartProvider>
        <MemoryRouter initialEntries={['/checkout']}>
          <CheckoutWithPlaceholderPhone />
        </MemoryRouter>
      </FreshCartProvider>,
    )

    const button = await screen.findByRole('button', { name: /finalizar pedido/i })
    expect(button).toBeDisabled()
  })

  describe('with a configured WhatsApp number', () => {
    beforeEach(() => {
      vi.resetModules()
      vi.doMock('../config/site', async (importOriginal) => {
        const actual = await importOriginal<typeof import('../config/site')>()
        return { ...actual, site: { ...actual.site, whatsappNumber: '5493511234567' } }
      })
    })

    it('opens a wa.me URL in a new tab with the built message on valid submit (spec: New-tab deep link)', async () => {
      seedCart()
      const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
      const user = userEvent.setup()

      // Both the provider and the page must come from the SAME fresh module
      // graph after vi.resetModules() — otherwise the dynamically re-imported
      // Checkout.tsx's useCart() reads a different CartContext instance than
      // the statically-imported CartProvider renders, and throws.
      const { CartProvider: FreshCartProvider } = await import('../features/cart/CartContext')
      const { default: CheckoutWithConfiguredPhone } = await import('./Checkout')
      render(
        <FreshCartProvider>
          <MemoryRouter initialEntries={['/checkout']}>
            <CheckoutWithConfiguredPhone />
          </MemoryRouter>
        </FreshCartProvider>,
      )

      await user.type(await screen.findByLabelText(/^Nombre/), 'María Pérez')
      await user.type(screen.getByLabelText(/^Localidad/), 'Córdoba')
      await user.click(screen.getByRole('button', { name: /finalizar pedido/i }))

      await waitFor(() => expect(openSpy).toHaveBeenCalledTimes(1))
      const [url, target, features] = openSpy.mock.calls[0]
      expect(url).toMatch(/^https:\/\/wa\.me\/5493511234567\?text=/)
      expect(target).toBe('_blank')
      expect(features).toBe('noopener,noreferrer')

      const encoded = String(url).split('?text=')[1]
      const decoded = decodeURIComponent(encoded)
      expect(decoded).toContain('*Cliente:* María Pérez')
      expect(decoded).toContain('*Localidad:* Córdoba')
      expect(decoded).toContain('Renacer 001')
    })
  })
})
