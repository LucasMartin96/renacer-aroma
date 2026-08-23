import type { Config } from 'tailwindcss'

// This is the ONLY file in the repo allowed to contain palette hex literals
// (besides src/lib/placeholder.ts, added in a later work unit).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    boxShadow: { none: 'none' }, // D2: shadows unavailable — hairlines, not shadows
    extend: {
      colors: {
        brand: {
          primary: { DEFAULT: '#084449', deep: '#052E31', soft: '#0B5F66' },
          accent: { DEFAULT: '#f3722a', hover: '#D95F1C' },
          body: '#372c2c',
          cream: { DEFAULT: '#f7f4ee', deep: '#efe9df' },
          gold: { DEFAULT: '#c9a86a', soft: '#E2D4B6' },
        },
        surface: { DEFAULT: '#f7f4ee', alt: '#efe9df', inverse: '#084449' },
        ink: { DEFAULT: '#372c2c', muted: '#6B5C5C', inverse: '#f7f4ee' },
        hairline: { DEFAULT: '#E2D4B6', strong: '#c9a86a' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond Variable"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: { none: '0', sm: '2px', DEFAULT: '2px', md: '4px' }, // 0–4px only
      borderColor: { DEFAULT: '#E2D4B6' }, // hairline default
      spacing: { section: '6rem', 'section-lg': '8rem' },
      letterSpacing: { label: '0.18em', title: '0.02em' },
      transitionTimingFunction: { brand: 'cubic-bezier(0.16,1,0.3,1)' },
      transitionDuration: { brand: '250ms' },
      aspectRatio: { portrait: '3 / 4' },
    },
  },
  plugins: [],
} satisfies Config
