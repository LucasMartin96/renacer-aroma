// Centralized site configuration — the single source of truth for brand
// identity, contact channels, socials and the WhatsApp checkout number.
// Swapping the real WhatsApp number in requires touching only this file.

// Real WhatsApp number, digits-only (country + area + number, no leading
// "+", no spaces, no dashes). buildWhatsAppUrl() treats anything under 10
// digits as "unset" and returns null instead of shipping a dead link — see
// buildWhatsAppUrl.ts.
const WHATSAPP_NUMBER = '5493513332678'

export const PRODUCTS_PER_PAGE = 12

export const site = {
  name: 'Renacer Aroma Perfumería',
  tagline: 'Perfumería inspirada, a precio real',
  // Canonical origin used by JSON-LD structured data (WU8) — swap once the
  // real production domain is assigned; no other code needs to change.
  url: 'https://renaceraroma.com',
  whatsappNumber: WHATSAPP_NUMBER,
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
