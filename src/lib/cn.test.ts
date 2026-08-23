import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('joins truthy class strings, dropping falsy values', () => {
    const isHidden: boolean = false
    expect(cn('btn', isHidden && 'hidden', undefined, 'primary')).toBe('btn primary')
  })

  it('merges conflicting Tailwind utilities, keeping only the last one', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })
})
