import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// jsdom defines window.scrollTo but doesn't implement it, logging a "Not
// implemented" console error on every call (WU8: ScrollToTop.tsx calls it on
// every route mount, so any test that renders <App/> now triggers it
// indirectly). Unconditionally replaced with a no-op — ScrollToTop.test.tsx
// still overrides this locally with its own spy per-test to assert call
// counts, since this stub only needs to exist, not be un-overridable.
window.scrollTo = () => {}

if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
