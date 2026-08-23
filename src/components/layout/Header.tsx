import { ShoppingBag } from 'lucide-react'
import { site } from '../../config/site'
import { CartDrawer } from '../../features/cart/CartDrawer'
import { useCart } from '../../features/cart/CartContext'
import { Badge } from '../ui/Badge'
import { IconButton } from '../ui/IconButton'

// Minimal placeholder (full navigation/AppLayout tree lands in WU8, task
// 8.5). This work unit only needs a header surface that can host the cart
// trigger + item-count badge and open CartDrawer.
export function Header() {
  const { view, toggleDrawer } = useCart()

  return (
    <header className="flex items-center justify-between border-b border-hairline bg-surface px-6 py-4">
      <span className="font-serif text-lg text-ink">{site.name}</span>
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
