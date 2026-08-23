// This is the ONLY other file besides tailwind.config.ts allowed to contain
// palette hex literals (no-raw-hex guard allow-list) — placehold.co needs
// raw hex, not a Tailwind class, since it builds an external image URL.
const PLACEHOLDER_PRIMARY_HEX = '084449'
const PLACEHOLDER_CREAM_HEX = 'f7f4ee'

export function placeholderImage(name: string): string {
  const text = encodeURIComponent(name)
  return `https://placehold.co/600x800/${PLACEHOLDER_PRIMARY_HEX}/${PLACEHOLDER_CREAM_HEX}?text=${text}`
}
