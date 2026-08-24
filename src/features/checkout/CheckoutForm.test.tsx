import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CartView } from '../../types/cart'
import type { Product } from '../../types/product'
import { CheckoutForm } from './CheckoutForm'

const PRODUCT: Product = {
  id: 'ra-01',
  name: 'Renacer 001',
  inspiredBy: 'Algo',
  gender: 'Unisex',
  family: 'Amaderado',
  sizes: [{ ml: 30, price: 15000 }],
  intensity: 'Media',
  duration: '6-8 horas',
  description: '',
  notes: { top: [], heart: [], base: [] },
  image: '',
  stock: true,
}

const NON_EMPTY_CART: CartView = {
  lines: [
    {
      line: { lineId: 'ra-01__30', productId: 'ra-01', ml: 30, qty: 1 },
      product: PRODUCT,
      unitPrice: 15000,
      lineTotal: 15000,
    },
  ],
  subtotal: 15000,
  itemCount: 1,
}

// whatsapp-checkout spec: "Checkout form and literal message". Design
// Testing Strategy: "CheckoutForm (error rendering + submit produces the
// expected URL)" — the URL-production half is exercised in Checkout.test.tsx
// (integration), this file exercises the form's own error/focus contract.
describe('CheckoutForm', () => {
  it('blocks submit and shows errors when required fields are empty', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    render(<CheckoutForm cart={NON_EMPTY_CART} phoneConfigured onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /finalizar pedido/i }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0)
    expect(screen.getByLabelText(/^Nombre/)).toHaveAttribute('aria-invalid', 'true')
  })

  it('moves focus to the first invalid field on submit (focus-first-invalid)', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    render(<CheckoutForm cart={NON_EMPTY_CART} phoneConfigured onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /finalizar pedido/i }))

    expect(screen.getByLabelText(/^Nombre/)).toHaveFocus()
  })

  it('calls onSubmit with the filled form data when every field is valid', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    render(<CheckoutForm cart={NON_EMPTY_CART} phoneConfigured onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/^Nombre/), 'María Pérez')
    await user.type(screen.getByLabelText(/^Localidad/), 'Córdoba')
    await user.click(screen.getByRole('radio', { name: 'Envío a domicilio' }))
    await user.click(screen.getByRole('radio', { name: 'Transferencia' }))
    await user.click(screen.getByRole('button', { name: /finalizar pedido/i }))

    expect(onSubmit).toHaveBeenCalledWith({
      customerName: 'María Pérez',
      locality: 'Córdoba',
      delivery: 'envio',
      payment: 'transferencia',
      note: '',
    })
  })

  it('disables the submit button and shows a notice when the phone is not configured', () => {
    render(<CheckoutForm cart={NON_EMPTY_CART} phoneConfigured={false} onSubmit={vi.fn()} />)

    expect(screen.getByRole('button', { name: /finalizar pedido/i })).toBeDisabled()
    expect(screen.getByText(/todavía no está configurado/i)).toBeInTheDocument()
  })
})
