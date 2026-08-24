import { formatAmount } from '../../lib/formatAmount'
import type { Order } from '../../types/order'

// Literal Spanish phrases for the message body — see the brief's exact
// template (proyecto_summary.txt, lines 106-123).
const DELIVERY_LABELS: Record<Order['delivery'], string> = {
  retiro: 'retiro en local',
  envio: 'envío a domicilio',
}

const PAYMENT_LABELS: Record<Order['payment'], string> = {
  efectivo: 'efectivo',
  transferencia: 'transferencia',
}

const EM_DASH = '—'

// Cross-cutting pure-function contract (design: "buildWhatsAppMessage").
// Reproduces the brief's literal WhatsApp template byte-for-byte, BEFORE
// encodeURIComponent — see buildWhatsAppUrl.ts for the encoding step.
//
// The brief's "blank" lines inside the message fence are NOT empty — each
// one carries a single literal space character (confirmed against the raw
// bytes of proyecto_summary.txt, resolving the design's own open question:
// "if it does [carry a trailing space], the fixture wins"). Represented here
// as a `' '` array element joined with the rest via '\n'.
export function buildWhatsAppMessage(order: Order): string {
  const itemLines = order.lines
    .map(
      (line, index) =>
        `${index + 1}. ${line.name} ${EM_DASH} ${line.ml}ml x${line.qty} ${EM_DASH} $${formatAmount(line.lineTotal)}`,
    )
    .join('\n')

  const note = order.note.trim() === '' ? EM_DASH : order.note

  return [
    `*NUEVO PEDIDO ${EM_DASH} Renacer Aroma Perfumería*`,
    ' ',
    `*Cliente:* ${order.customerName}`,
    `*Localidad:* ${order.locality}`,
    `*Entrega:* ${DELIVERY_LABELS[order.delivery]}`,
    `*Pago:* ${PAYMENT_LABELS[order.payment]}`,
    ' ',
    '*Pedido:*',
    itemLines,
    ' ',
    `*Total: $${formatAmount(order.total)}*`,
    ' ',
    `*Nota:* ${note}`,
    ' ',
    '_Pedido generado desde renacerAroma.com_',
  ].join('\n')
}
