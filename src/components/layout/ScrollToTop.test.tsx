import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ScrollToTop } from './ScrollToTop'

// Design: "ScrollToTop reacts to pathname only — never to search, so
// pagination does not fight the focus-to-heading behavior" (Catalog.tsx owns
// focus-to-heading on page changes within the SAME pathname). This is the
// one subtle rule worth a real behavioral test.
function Harness() {
  return (
    <MemoryRouter initialEntries={['/a']}>
      <ScrollToTop />
      <nav>
        <Link to="/b">to-b</Link>
        <Link to="/a?x=1">to-a-query</Link>
      </nav>
      <Routes>
        <Route path="/a" element={<p>Page A</p>} />
        <Route path="/b" element={<p>Page B</p>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('ScrollToTop', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn()
  })

  it('scrolls to the top of the page on mount', () => {
    render(<Harness />)

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('scrolls to top again when the pathname changes', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    vi.mocked(window.scrollTo).mockClear()

    await user.click(screen.getByRole('link', { name: 'to-b' }))

    expect(window.scrollTo).toHaveBeenCalledTimes(1)
  })

  it('does NOT scroll again when only the search string changes on the same pathname (design: pathname-only)', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    vi.mocked(window.scrollTo).mockClear()

    await user.click(screen.getByRole('link', { name: 'to-a-query' }))

    expect(window.scrollTo).not.toHaveBeenCalled()
  })
})
