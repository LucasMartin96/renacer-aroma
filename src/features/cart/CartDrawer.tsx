import { Minus, Plus, X } from 'lucide-react'
import { Drawer } from '../../components/ui/Drawer'
import { EmptyState } from '../../components/ui/EmptyState'
import { IconButton } from '../../components/ui/IconButton'
import { Price } from '../../components/ui/Price'
import { ProductImage } from '../../components/ui/ProductImage'
import { useCart } from './CartContext'

export function CartDrawer() {
  const { view, isOpen, closeDrawer, setQty, remove } = useCart()

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeDrawer()
      }}
      title="Tu carrito"
      side="right"
    >
      {view.lines.length === 0 ? (
        <EmptyState
          title="Tu carrito está vacío"
          description="Agregá productos desde el catálogo para verlos aquí."
        />
      ) : (
        <>
          <ul className="flex flex-1 flex-col gap-4 overflow-y-auto">
            {view.lines.map(({ line, product, unitPrice, lineTotal }) => (
              <li key={line.lineId} className="flex gap-4 border-b border-hairline pb-4">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  width={80}
                  height={107}
                  className="w-20 flex-shrink-0"
                />
                <div className="flex flex-1 flex-col gap-1">
                  <span className="text-sm font-medium text-ink">{product.name}</span>
                  <span className="text-xs text-ink-muted">{line.ml} ml</span>
                  <Price amount={unitPrice} className="text-xs" />
                  <div className="mt-2 flex items-center gap-2">
                    <IconButton
                      label={`Restar unidad de ${product.name}`}
                      onClick={() => setQty(line.lineId, line.qty - 1)}
                    >
                      <Minus aria-hidden="true" size={14} />
                    </IconButton>
                    <span aria-live="polite" className="w-6 text-center text-sm">
                      {line.qty}
                    </span>
                    <IconButton
                      label={`Sumar unidad de ${product.name}`}
                      onClick={() => setQty(line.lineId, line.qty + 1)}
                    >
                      <Plus aria-hidden="true" size={14} />
                    </IconButton>
                    <IconButton
                      label={`Quitar ${product.name} del carrito`}
                      className="ml-auto"
                      onClick={() => remove(line.lineId)}
                    >
                      <X aria-hidden="true" size={16} />
                    </IconButton>
                  </div>
                </div>
                <Price amount={lineTotal} className="whitespace-nowrap text-sm" />
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-hairline pt-4">
            <span className="text-sm font-medium uppercase tracking-label">Subtotal</span>
            <Price amount={view.subtotal} className="text-base" />
          </div>
        </>
      )}
    </Drawer>
  )
}
