// Any phone number whose digit count falls below a real WhatsApp number's
// length is treated as "unset". Threshold-based (rather than a literal
// string comparison against site.ts's private placeholder constant) so it
// also catches any other obviously-invalid short number, not just the
// shipped `549351XXXXXXX` placeholder — that placeholder's digits-only form
// is '549351' (6 digits; the trailing X's are not digits), well under this
// threshold. Real AR WhatsApp numbers (country + area + number) run 12-13
// digits.
const MIN_PHONE_DIGITS = 10

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

// Design: "returns null when site.whatsappNumber is unset or still the
// placeholder" — exposed standalone so the checkout UI can disable its CTA
// without needing to build a throwaway message just to probe nullability.
export function isWhatsAppNumberConfigured(phoneNumber: string): boolean {
  return digitsOnly(phoneNumber).length >= MIN_PHONE_DIGITS
}

// Cross-cutting pure-function contract (design: "buildWhatsAppUrl"). The
// checkout form's untrusted input flows into `message` — mitigated by
// encodeURIComponent over the whole string, so quotes/newlines/"&"/emoji
// cannot break out of the `text=` query param.
export function buildWhatsAppUrl(message: string, phoneNumber: string): string | null {
  if (!isWhatsAppNumberConfigured(phoneNumber)) return null
  return `https://wa.me/${digitsOnly(phoneNumber)}?text=${encodeURIComponent(message)}`
}
