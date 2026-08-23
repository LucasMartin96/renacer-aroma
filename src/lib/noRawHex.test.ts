import { describe, expect, it } from 'vitest'
import { findRawHexViolations } from './noRawHex'

describe('findRawHexViolations', () => {
  it('reports a hex literal with its file path and line number', () => {
    const violations = findRawHexViolations([
      { path: 'src/components/ui/Button.tsx', content: "const c = '#ff0000'\n" },
    ])
    expect(violations).toEqual(['src/components/ui/Button.tsx:1'])
  })

  it('finds hex literals on a later line, not just line 1', () => {
    const violations = findRawHexViolations([
      {
        path: 'src/components/ui/Badge.tsx',
        content: "const a = 'ok'\nconst b = '#123'\nconst c = 'ok again'\n",
      },
    ])
    expect(violations).toEqual(['src/components/ui/Badge.tsx:2'])
  })

  it('ignores files on the allow-list even when they contain hex literals', () => {
    const violations = findRawHexViolations([
      { path: 'tailwind.config.ts', content: "primary: '#084449'\n" },
      { path: 'src/lib/placeholder.ts', content: "const hex = '#f7f4ee'\n" },
    ])
    expect(violations).toEqual([])
  })

  it('returns an empty array when no file contains a hex literal', () => {
    const violations = findRawHexViolations([
      { path: 'src/components/ui/Card.tsx', content: "className={cn('bg-surface')}\n" },
    ])
    expect(violations).toEqual([])
  })
})
