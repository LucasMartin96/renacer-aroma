import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CartProvider, useCart } from './CartContext'

describe('CartContext', () => {
  it('useCart throws a named error when called outside a CartProvider', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => renderHook(() => useCart())).toThrow('useCart must be used within a CartProvider')

    consoleSpy.mockRestore()
  })

  it('provides cart state, view and drawer open/close wiring inside the provider', async () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider })

    await waitFor(() => expect(result.current.items).toEqual([]))
    expect(result.current.isOpen).toBe(false)
    expect(result.current.view).toEqual({ lines: [], subtotal: 0, itemCount: 0 })

    act(() => {
      result.current.openDrawer()
    })
    expect(result.current.isOpen).toBe(true)

    act(() => {
      result.current.closeDrawer()
    })
    expect(result.current.isOpen).toBe(false)

    act(() => {
      result.current.toggleDrawer()
    })
    expect(result.current.isOpen).toBe(true)
  })

  it('add() from a real product in the catalog updates items and view.itemCount', async () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider })

    await waitFor(() => expect(result.current.items).toEqual([]))

    act(() => {
      result.current.add('ra-01', 30)
    })

    await waitFor(() => expect(result.current.items).toHaveLength(1))
    expect(result.current.view.itemCount).toBe(1)
  })
})
