// Centralized site configuration — the single source of truth for brand
// identity, contact channels, socials and the WhatsApp checkout number.
// Swapping the real WhatsApp number in requires touching only this file.

// WhatsApp number placeholder. Replace with the real number in digits-only
// format (country + area + number, no leading "+", no spaces, no dashes)
// before shipping to production — e.g. "5493511234567".
// buildWhatsAppUrl() treats this exact placeholder string as "unset" and
// returns null, which disables the checkout CTA instead of shipping a dead
// link.
const WHATSAPP_NUMBER_PLACEHOLDER = '549351XXXXXXX'

export const PRODUCTS_PER_PAGE = 12

export const site = {
  name: 'Renacer Aroma Perfumería',
  tagline: 'Perfumería inspirada, a precio real',
  // Canonical origin used by JSON-LD structured data (WU8) — swap once the
  // real production domain is assigned; no other code needs to change.
  url: 'https://renaceraroma.com',
  whatsappNumber: WHATSAPP_NUMBER_PLACEHOLDER,
  email: 'hola@renaceraroma.com',
  social: {
    instagram: 'https://instagram.com/renaceraroma',
    facebook: 'https://facebook.com/renaceraroma',
    tiktok: 'https://tiktok.com/@renaceraroma',
  },
  contact: {
    locality: 'Córdoba, Argentina',
    hours: 'Lunes a sábado, 10 a 20 hs',
  },
} as const
