import { afterEach, describe, expect, it, vi } from 'vitest'
import { readStorage, writeStorage } from './storage'

describe('storage', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('writeStorage then readStorage round-trips a value through localStorage', () => {
    writeStorage('renacer_test_key', 'hello')
    expect(readStorage('renacer_test_key')).toBe('hello')
  })

  it('readStorage returns null for a key that was never written', () => {
    expect(readStorage('renacer_missing_key')).toBeNull()
  })

  it('readStorage swallows a throwing localStorage.getItem and returns null', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('disabled', 'SecurityError')
    })
    expect(readStorage('renacer_test_key')).toBeNull()
  })

  it('writeStorage swallows a throwing localStorage.setItem without rethrowing', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota exceeded', 'QuotaExceededError')
    })
    expect(() => writeStorage('renacer_test_key', 'value')).not.toThrow()
  })
})
