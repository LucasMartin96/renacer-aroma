import { Header } from './components/layout/Header'
import { CartProvider } from './features/cart/CartContext'

// Full routing (BrowserRouter, AppLayout, Footer, SkipLink, ScrollToTop) is
// wired in WU8 (task 8.5). This work unit only needs CartProvider mounted at
// the app root so the cart drawer is reachable from the header.
function App() {
  return (
    <CartProvider>
      <Header />
      <main className="min-h-screen bg-surface text-ink">
        <h1 className="font-serif text-3xl">Renacer Aroma Perfumería</h1>
      </main>
    </CartProvider>
  )
}

export default App
