import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Order } from '../../types/order'
import { buildWhatsAppMessage } from './buildWhatsAppMessage'

const FIXTURE_PATH = join(__dirname, '__fixtures__/order-message.txt')

const sampleOrder: Order = {
  customerName: 'María Pérez',
  locality: 'Córdoba',
  delivery: 'retiro',
  payment: 'efectivo',
  note: 'Dejar en portería si no hay nadie',
  lines: [
    { name: 'Renacer 042', ml: 60, qty: 2, lineTotal: 45000 },
    { name: 'Renacer 017', ml: 100, qty: 1, lineTotal: 32000 },
  ],
  total: 77000,
}

// whatsapp-checkout spec scenarios: "Exact template", "Empty note fallback".
// Cross-cutting contract "buildWhatsAppMessage" scenario: "Golden match".
describe('buildWhatsAppMessage', () => {
  it('reproduces the brief template byte-for-byte for a filled order (golden fixture)', () => {
    const expected = readFileSync(FIXTURE_PATH, 'utf-8')
    expect(buildWhatsAppMessage(sampleOrder)).toBe(expected)
  })

  it('falls back to an em dash when note is empty (spec: Empty note fallback)', () => {
    const order: Order = { ...sampleOrder, note: '' }
    expect(buildWhatsAppMessage(order)).toContain('*Nota:* —')
  })

  it('falls back to an em dash when note is only whitespace', () => {
    const order: Order = { ...sampleOrder, note: '   ' }
    expect(buildWhatsAppMessage(order)).toContain('*Nota:* —')
  })

  it('maps envio/transferencia to their literal Spanish labels', () => {
    const order: Order = { ...sampleOrder, delivery: 'envio', payment: 'transferencia' }
    const message = buildWhatsAppMessage(order)
    expect(message).toContain('*Entrega:* envío a domicilio')
    expect(message).toContain('*Pago:* transferencia')
  })

  it('numbers a single-line order as item 1 with no second item (triangulation)', () => {
    const order: Order = {
      ...sampleOrder,
      lines: [{ name: 'Renacer 005', ml: 30, qty: 1, lineTotal: 18000 }],
      total: 18000,
    }
    const message = buildWhatsAppMessage(order)
    expect(message).toContain('1. Renacer 005 — 30ml x1 — $18.000')
    expect(message).not.toContain('2.')
  })
})
