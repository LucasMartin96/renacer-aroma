import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { CartProvider } from './features/cart/CartContext'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Checkout = lazy(() => import('./pages/Checkout'))

// Full routing tree (design: "BrowserRouter → CartProvider →
// AppLayout(SkipLink, Header+CartDrawer, main, Footer) → ScrollToTop →
// Suspense(RouteFallback) → Routes"). Extends WU4's original
// CartProvider+Header wrap (Header itself unchanged in structure, only
// extended in WU8) that WU6/WU7 already built /catalogo, /producto/:id and
// /checkout routing on top of. This WU wraps that same tree in the full
// AppLayout (SkipLink + full nav Header + Footer), adds ScrollToTop, wires
// the lazy Home route at "/" (design routing table: Home is React.lazy, same
// as every other route except NotFound), and adds the eager catch-all
// NotFound route (design: "NotFound stays eager so a 404 never shows a
// spinner").
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppLayout>
          <ScrollToTop />
          <Suspense fallback={<div className="px-6 py-section" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
