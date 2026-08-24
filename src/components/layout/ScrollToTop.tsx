import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Design: "ScrollToTop reacts to pathname only — never to search, so
// pagination does not fight the focus-to-heading behavior." Renders nothing;
// its sole purpose is the scroll side effect on route (pathname) change.
export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
