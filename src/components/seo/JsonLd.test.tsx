import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { JsonLd } from './JsonLd'

// Threat-matrix mitigation (b): "<-escaped serialization (D7)" — a `<`
// character inside JSON-LD string data must never produce a literal
// `</script>` sequence in the rendered document, which would prematurely
// close the script tag regardless of how it got there.
describe('JsonLd', () => {
  it('renders a script tag of type application/ld+json containing the serialized data', () => {
    const { container } = render(<JsonLd data={{ '@type': 'Thing', name: 'Renacer 001' }} />)

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script).not.toBeNull()
    expect(script?.innerHTML).toContain('"name":"Renacer 001"')
  })

  it('escapes "<" so untrusted string data cannot break out of the script tag', () => {
    const { container } = render(<JsonLd data={{ name: '</script><script>alert(1)</script>' }} />)

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script?.innerHTML).not.toContain('</script><script>')
    // Only "<" needs escaping (design D7) — "</script>" as an HTML-parser
    // breakout requires the literal "<" immediately before it; replacing
    // just that character with \u003c is sufficient to defeat the pattern.
    expect(script?.innerHTML).toContain('\\u003c/script>')
  })
})
