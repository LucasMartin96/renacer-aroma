// D5: separate from formatPrice — grouping only, NO currency symbol.
// The WhatsApp message template already supplies a literal "$"; reusing
// formatPrice here would double the symbol and break byte-for-byte parity.
const amountFormatter = new Intl.NumberFormat('es-AR', {
  maximumFractionDigits: 0,
})

export function formatAmount(amount: number): string {
  return amountFormatter.format(amount)
}
