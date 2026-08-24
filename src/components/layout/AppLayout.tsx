import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'
import { SkipLink } from './SkipLink'

export interface AppLayoutProps {
  children: ReactNode
}

// Design routing tree: "BrowserRouter → CartProvider → AppLayout(SkipLink,
// Header+CartDrawer, main, Footer) → ScrollToTop → Suspense(RouteFallback) →
// Routes." Wraps every route the same way — this is what makes the Footer
// (with its legal disclaimer) and the SkipLink/landmark structure appear on
// every page, not just Home. Untested by design — pure composition, no
// branching; each piece it wires together (Header, Footer, SkipLink) is
// tested on its own.
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main-content" className="min-h-screen bg-surface text-ink">
        {children}
      </main>
      <Footer />
    </>
  )
}
