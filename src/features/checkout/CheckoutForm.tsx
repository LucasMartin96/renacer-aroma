import { type FormEvent, useRef, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { Input } from '../../components/ui/Input'
import type { CartView } from '../../types/cart'
import {
  type CheckoutErrors,
  type CheckoutForm as CheckoutFormData,
  validateCheckout,
} from './validateCheckout'

export interface CheckoutFormProps {
  cart: CartView
  phoneConfigured: boolean
  onSubmit(form: CheckoutFormData): void
}

const INITIAL_FORM: CheckoutFormData = {
  customerName: '',
  locality: '',
  delivery: 'retiro',
  payment: 'efectivo',
  note: '',
}

// Focus-first-invalid order (design: CheckoutForm "aria-invalid/
// aria-describedby, focus-first-invalid").
const FIELD_ORDER: (keyof CheckoutErrors)[] = [
  'customerName',
  'locality',
  'delivery',
  'payment',
  'note',
]

// whatsapp-checkout spec: "Checkout form and literal message" — the minimal
// form (nombre, localidad, entrega, pago, nota opcional). Validates on
// submit, then on every change once submitted (design: "Validates on
// submit, then on blur once submitted" — implemented here as on-change,
// which is a superset that also covers blur).
//
// WU8 AA contrast fix: required-markers and error text (role="alert")
// recolored from `text-brand-accent` (~2.6:1 on cream, fails AA — see
// Field.tsx) to `text-brand-primary` (~9.9:1). No test asserts on color, so
// this is a safe, behavior-preserving change.
export function CheckoutForm({ cart, phoneConfigured, onSubmit }: CheckoutFormProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const localityRef = useRef<HTMLInputElement>(null)
  const deliveryRef = useRef<HTMLInputElement>(null)
  const paymentRef = useRef<HTMLInputElement>(null)
  const noteRef = useRef<HTMLInputElement>(null)

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    customerName: nameRef,
    locality: localityRef,
    delivery: deliveryRef,
    payment: paymentRef,
    note: noteRef,
  }

  function runValidation(next: CheckoutFormData): CheckoutErrors {
    const result = validateCheckout(next, cart)
    setErrors(result)
    return result
  }

  function handleChange<K extends keyof CheckoutFormData>(key: K, value: CheckoutFormData[K]) {
    const next = { ...form, [key]: value }
    setForm(next)
    if (submitted) runValidation(next)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    const result = runValidation(form)
    const firstInvalidKey = FIELD_ORDER.find((key) => result[key])
    if (firstInvalidKey) {
      fieldRefs[firstInvalidKey]?.current?.focus()
      return
    }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Field id="checkout-name" label="Nombre" required error={errors.customerName}>
        <Input
          ref={nameRef}
          value={form.customerName}
          onChange={(event) => handleChange('customerName', event.target.value)}
          autoComplete="name"
        />
      </Field>

      <Field id="checkout-locality" label="Localidad" required error={errors.locality}>
        <Input
          ref={localityRef}
          value={form.locality}
          onChange={(event) => handleChange('locality', event.target.value)}
          autoComplete="address-level2"
        />
      </Field>

      <fieldset aria-describedby={errors.delivery ? 'checkout-delivery-error' : undefined}>
        <legend className="text-sm font-medium text-ink">
          Entrega
          <span aria-hidden="true" className="ml-1 text-brand-primary">
            *
          </span>
        </legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              ref={deliveryRef}
              type="radio"
              name="delivery"
              value="retiro"
              checked={form.delivery === 'retiro'}
              onChange={() => handleChange('delivery', 'retiro')}
            />
            Retiro en local
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="delivery"
              value="envio"
              checked={form.delivery === 'envio'}
              onChange={() => handleChange('delivery', 'envio')}
            />
            Envío a domicilio
          </label>
        </div>
        {errors.delivery && (
          <p id="checkout-delivery-error" role="alert" className="mt-1 text-sm text-brand-primary">
            {errors.delivery}
          </p>
        )}
      </fieldset>

      <fieldset aria-describedby={errors.payment ? 'checkout-payment-error' : undefined}>
        <legend className="text-sm font-medium text-ink">
          Pago
          <span aria-hidden="true" className="ml-1 text-brand-primary">
            *
          </span>
        </legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              ref={paymentRef}
              type="radio"
              name="payment"
              value="efectivo"
              checked={form.payment === 'efectivo'}
              onChange={() => handleChange('payment', 'efectivo')}
            />
            Efectivo
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="payment"
              value="transferencia"
              checked={form.payment === 'transferencia'}
              onChange={() => handleChange('payment', 'transferencia')}
            />
            Transferencia
          </label>
        </div>
        {errors.payment && (
          <p id="checkout-payment-error" role="alert" className="mt-1 text-sm text-brand-primary">
            {errors.payment}
          </p>
        )}
      </fieldset>

      <Field id="checkout-note" label="Nota (opcional)" error={errors.note}>
        <Input
          ref={noteRef}
          value={form.note}
          onChange={(event) => handleChange('note', event.target.value)}
        />
      </Field>

      {errors.cart && (
        <p role="alert" className="text-sm text-brand-primary">
          {errors.cart}
        </p>
      )}

      <Button type="submit" disabled={!phoneConfigured}>
        Finalizar pedido por WhatsApp
      </Button>
      {!phoneConfigured && (
        <p className="text-sm text-ink-muted">
          El número de WhatsApp todavía no está configurado. Contactanos por otro medio mientras
          tanto.
        </p>
      )}
    </form>
  )
}
