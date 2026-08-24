import { Link } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { Price } from '../components/ui/Price'
import { ProductImage } from '../components/ui/ProductImage'
import { site } from '../config/site'
import { useCart } from '../features/cart/CartContext'
import { buildWhatsAppMessage } from '../features/checkout/buildWhatsAppMessage'
import { buildWhatsAppUrl, isWhatsAppNumberConfigured } from '../features/checkout/buildWhatsAppUrl'
import { CheckoutForm } from '../features/checkout/CheckoutForm'
import type { CheckoutForm as CheckoutFormData } from '../features/checkout/validateCheckout'
import type { Order } from '../types/order'

// Reuses NotFound.tsx's exact "Link styled as a primary Button" pattern
// (nesting a <button> inside an <a> is invalid HTML, so the link itself
// carries the button styling).
const PRIMARY_LINK_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded bg-brand-primary px-6 py-3 text-sm tracking-title text-brand-cream transition-colors duration-brand ease-brand hover:bg-brand-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

// whatsapp-checkout spec: "/checkout MUST collect nombre, localidad, entrega,
// pago, nota opcional, and on submit open a wa.me deep link in a new tab."
// Design D9-adjacent decision (this run): an empty cart blocks the form
// entirely with an empty-state message + link back to the catalog, rather
// than silently rendering a checkout form for zero items — the spec has no
// explicit scenario for this edge case, so this is the chosen behavior.
export default function Checkout() {
  const { view } = useCart()
  const phoneConfigured = isWhatsAppNumberConfigured(site.whatsappNumber)

  if (view.lines.length === 0) {
    return (
      <>
        <Seo
          title="Checkout — Renacer Aroma Perfumería"
          description="Finalizá tu pedido por WhatsApp."
          path="/checkout"
          noindex
        />
        <div className="mx-auto max-w-xl px-6 py-section text-center">
          <h1 className="font-serif text-3xl text-ink">Tu carrito está vacío</h1>
          <p className="mt-4 text-ink-muted">
            Agregá productos desde el catálogo para armar tu pedido.
          </p>
          <Link to="/catalogo" className={`mt-8 ${PRIMARY_LINK_CLASSES}`}>
            Ir al catálogo
          </Link>
        </div>
      </>
    )
  }

  function handleSubmit(form: CheckoutFormData) {
    const order: Order = {
      customerName: form.customerName.trim(),
      locality: form.locality.trim(),
      delivery: form.delivery,
      payment: form.payment,
      note: form.note.trim(),
      lines: view.lines.map((line) => ({
        name: line.product.name,
        ml: line.line.ml,
        qty: line.line.qty,
        lineTotal: line.lineTotal,
      })),
      total: view.subtotal,
    }

    const message = buildWhatsAppMessage(order)
    const url = buildWhatsAppUrl(message, site.whatsappNumber)
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <>
      <Seo
        title="Checkout — Renacer Aroma Perfumería"
        description="Finalizá tu pedido por WhatsApp."
        path="/checkout"
        noindex
      />
      <div className="mx-auto max-w-5xl px-6 py-section">
        <h1 className="font-serif text-3xl text-ink">Finalizar pedido</h1>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
          <CheckoutForm cart={view} phoneConfigured={phoneConfigured} onSubmit={handleSubmit} />

          <aside>
            <h2 className="text-sm font-medium uppercase tracking-label text-ink">Tu pedido</h2>
            <ul className="mt-4 flex flex-col gap-4">
              {view.lines.map(({ line, product, lineTotal }) => (
                <li key={line.lineId} className="flex gap-3 border-b border-hairline pb-4">
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    width={56}
                    height={75}
                    className="w-14 flex-shrink-0"
                  />
                  <div className="flex flex-1 flex-col gap-1">
                    <span className="text-sm text-ink">{product.name}</span>
                    <span className="text-xs text-ink-muted">
                      {line.ml} ml x{line.qty}
                    </span>
                  </div>
                  <Price amount={lineTotal} className="whitespace-nowrap text-sm" />
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-medium uppercase tracking-label text-ink">Total</span>
              <Price amount={view.subtotal} className="text-base" />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
