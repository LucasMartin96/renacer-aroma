import { describe, expect, it } from 'vitest'
import { buildWhatsAppUrl, isWhatsAppNumberConfigured } from './buildWhatsAppUrl'

// whatsapp-checkout spec scenario: "New-tab deep link". Untrusted-input
// boundary (design threat matrix): checkout form input flows into a wa.me
// URL — mitigated by encodeURIComponent + digits-only phone normalization.
describe('buildWhatsAppUrl', () => {
  it('builds a wa.me URL with a digits-only phone and the encoded message', () => {
    const url = buildWhatsAppUrl('Hola mundo', '+54 9 351 123-4567')
    expect(url).toBe('https://wa.me/5493511234567?text=Hola%20mundo')
  })

  it('returns null for the unset placeholder phone number (design: mitigates shipping a dead link)', () => {
    expect(buildWhatsAppUrl('Hola', '549351XXXXXXX')).toBeNull()
  })

  it('returns null for an empty phone number', () => {
    expect(buildWhatsAppUrl('Hola', '')).toBeNull()
  })

  it('round-trips quotes, newlines, "&", accented characters and emoji through encodeURIComponent', () => {
    const message = 'Nombre: "José Núñez"\nNota: mesa & sillas 🎉'
    const url = buildWhatsAppUrl(message, '5493511234567')

    expect(url).not.toBeNull()
    const [, encoded] = url!.split('?text=')
    expect(decodeURIComponent(encoded)).toBe(message)
  })

  describe('isWhatsAppNumberConfigured', () => {
    it('is false for the unset placeholder', () => {
      expect(isWhatsAppNumberConfigured('549351XXXXXXX')).toBe(false)
    })

    it('is true for a real digits-only number', () => {
      expect(isWhatsAppNumberConfigured('5493511234567')).toBe(true)
    })
  })
})
