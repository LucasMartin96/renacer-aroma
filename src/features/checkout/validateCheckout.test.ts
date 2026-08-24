import { describe, expect, it } from 'vitest'
import type { CartView } from '../../types/cart'
import type { Product } from '../../types/product'
import { type CheckoutForm, validateCheckout } from './validateCheckout'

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

function cartView(lineCount: number): CartView {
  const lines = Array.from({ length: lineCount }, (_, index) => ({
    line: { lineId: `ra-01__30` as const, productId: 'ra-01', ml: 30, qty: 1 },
    product: PRODUCT,
    unitPrice: 15000,
    lineTotal: 15000 * (index + 1),
  }))
  return { lines, subtotal: lines.reduce((sum, l) => sum + l.lineTotal, 0), itemCount: lineCount }
}

const validForm: CheckoutForm = {
  customerName: 'María Pérez',
  locality: 'Córdoba',
  delivery: 'retiro',
  payment: 'efectivo',
  note: '',
}

// Cross-cutting requirement: checkout form validation, spec "whatsapp-checkout".
describe('validateCheckout', () => {
  it('returns no errors for a fully valid form and a non-empty cart', () => {
    expect(validateCheckout(validForm, cartView(1))).toEqual({})
  })

  it('rejects a missing/too-short customer name', () => {
    const errors = validateCheckout({ ...validForm, customerName: 'A' }, cartView(1))
    expect(errors.customerName).toBeDefined()
  })

  it('rejects an empty locality', () => {
    const errors = validateCheckout({ ...validForm, locality: '   ' }, cartView(1))
    expect(errors.locality).toBeDefined()
  })

  it('rejects a note longer than 300 characters', () => {
    const errors = validateCheckout({ ...validForm, note: 'x'.repeat(301) }, cartView(1))
    expect(errors.note).toBeDefined()
  })

  it('accepts a note of exactly 300 characters (boundary)', () => {
    const errors = validateCheckout({ ...validForm, note: 'x'.repeat(300) }, cartView(1))
    expect(errors.note).toBeUndefined()
  })

  it('rejects an empty cart', () => {
    const errors = validateCheckout(validForm, cartView(0))
    expect(errors.cart).toBeDefined()
  })

  it('rejects a delivery value outside the allowed union (defensive runtime check)', () => {
    const malformed = { ...validForm, delivery: 'otro' } as unknown as CheckoutForm
    const errors = validateCheckout(malformed, cartView(1))
    expect(errors.delivery).toBeDefined()
  })

  it('rejects a payment value outside the allowed union (defensive runtime check)', () => {
    const malformed = { ...validForm, payment: 'cripto' } as unknown as CheckoutForm
    const errors = validateCheckout(malformed, cartView(1))
    expect(errors.payment).toBeDefined()
  })
})
