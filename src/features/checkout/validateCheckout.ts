import type { CartView } from '../../types/cart'
import type { Order } from '../../types/order'

// Local-only checkout form shape — mirrors Order's delivery/payment/note
// fields but keeps customerName/locality as plain editable strings (Order's
// fields are already trimmed/finalized by the time an Order is built).
export interface CheckoutForm {
  customerName: string
  locality: string
  delivery: Order['delivery']
  payment: Order['payment']
  note: string
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm | 'cart', string>>

const MIN_NAME_LENGTH = 2
const MAX_NOTE_LENGTH = 300
const DELIVERY_VALUES: readonly Order['delivery'][] = ['retiro', 'envio']
const PAYMENT_VALUES: readonly Order['payment'][] = ['efectivo', 'transferencia']

// Design: "validateCheckout ... Pure, local-only, no network." Validates on
// submit, then on blur once submitted per the design's UX note — this
// function itself is stateless and only computes the current error set.
export function validateCheckout(form: CheckoutForm, cart: CartView): CheckoutErrors {
  const errors: CheckoutErrors = {}

  if (form.customerName.trim().length < MIN_NAME_LENGTH) {
    errors.customerName = 'Ingresá tu nombre completo.'
  }

  if (form.locality.trim().length === 0) {
    errors.locality = 'Ingresá tu localidad.'
  }

  if (!DELIVERY_VALUES.includes(form.delivery)) {
    errors.delivery = 'Elegí un método de entrega.'
  }

  if (!PAYMENT_VALUES.includes(form.payment)) {
    errors.payment = 'Elegí un método de pago.'
  }

  if (form.note.length > MAX_NOTE_LENGTH) {
    errors.note = `La nota no puede superar los ${MAX_NOTE_LENGTH} caracteres.`
  }

  if (cart.lines.length === 0) {
    errors.cart = 'Tu carrito está vacío.'
  }

  return errors
}
