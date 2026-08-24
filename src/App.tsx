import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { CartProvider } from './features/cart/CartContext'

const Catalog = lazy(() => import('./pages/Catalog'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Checkout = lazy(() => import('./pages/Checkout'))

// The FULL routing tree (AppLayout, SkipLink, full nav Header, Footer,
// ScrollToTop, catch-all NotFound route eagerly loaded) lands in WU8 (task
// 8.5), which extends this exact wrapping rather than replacing it (per
// tasks.md's own implementer note). This work unit only wires the two new
// routes its pages need — /catalogo and /producto/:id, code-split via
// React.lazy per the design's routing table — on top of WU4's existing
// CartProvider + minimal Header.
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        <main className="min-h-screen bg-surface text-ink">
          <Suspense fallback={<div className="px-6 py-section" />}>
            <Routes>
              <Route
                path="/"
                element={<h1 className="font-serif text-3xl">Renacer Aroma Perfumería</h1>}
              />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </Suspense>
        </main>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
