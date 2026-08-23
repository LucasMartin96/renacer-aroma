// All displayed prices go through Intl.NumberFormat('es-AR') with the ARS
// currency style (spec: "Price formatting"). See formatAmount.ts (D5) for the
// WhatsApp message case, which needs grouping WITHOUT a currency symbol.
const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export function formatPrice(price: number): string {
  return priceFormatter.format(price)
}
