import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../config/site'
import { CartDrawer } from '../../features/cart/CartDrawer'
import { useCart } from '../../features/cart/CartContext'
import { Badge } from '../ui/Badge'
import { IconButton } from '../ui/IconButton'

// Full navigation header (design routing tree: "AppLayout(SkipLink,
// Header+CartDrawer, main, Footer)"). Extends WU4's original placeholder —
// cart trigger + badge + CartDrawer, all unchanged below — by wrapping the
// brand name in a home Link and adding the primary <nav> landmark (a11y
// pass: semantic HTML landmarks).
export function Header() {
  const { view, toggleDrawer } = useCart()

  return (
    <header className="flex items-center justify-between gap-6 border-b border-hairline bg-surface px-6 py-4">
      <Link to="/" className="flex items-center gap-3 font-serif text-lg text-ink">
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          className="h-10 w-10 rounded-sm object-cover"
        />
        {site.name}
      </Link>

      <nav aria-label="Principal" className="hidden items-center gap-6 sm:flex">
        <Link
          to="/"
          className="text-sm text-ink transition-colors duration-brand ease-brand hover:text-brand-primary"
        >
          Inicio
        </Link>
        <Link
          to="/catalogo"
          className="text-sm text-ink transition-colors duration-brand ease-brand hover:text-brand-primary"
        >
          Catálogo
        </Link>
      </nav>

      <div className="relative">
        <IconButton
          label={`Carrito, ${view.itemCount} ${view.itemCount === 1 ? 'producto' : 'productos'}`}
          onClick={toggleDrawer}
        >
          <ShoppingBag aria-hidden="true" size={20} />
        </IconButton>
        {view.itemCount > 0 && (
          <Badge
            variant="accent"
            className="pointer-events-none absolute -right-1 -top-1 min-w-[1.25rem] justify-center px-1"
          >
            {view.itemCount}
          </Badge>
        )}
      </div>
      <CartDrawer />
    </header>
  )
}
