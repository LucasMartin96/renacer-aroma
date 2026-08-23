import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { IconButton } from './IconButton'

// The single wrapper permitted to import @radix-ui/react-dialog (design D6,
// enforced by eslint.config.js `no-restricted-imports`). Consumers:
// CartDrawer (side="right") and FilterSheet (side="bottom", WU6).
export type DrawerSide = 'right' | 'bottom'

export interface DrawerProps {
  open: boolean
  onOpenChange(open: boolean): void
  title: string
  description?: string
  side?: DrawerSide
  children: ReactNode
}

const SIDE_CLASSES: Record<DrawerSide, string> = {
  right: 'inset-y-0 right-0 h-full w-full max-w-md',
  bottom: 'inset-x-0 bottom-0 max-h-[85vh] w-full rounded-t-md',
}

export function Drawer({
  open,
  onOpenChange,
  title,
  description,
  side = 'right',
  children,
}: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/40" />
        <Dialog.Content
          className={cn(
            'fixed z-50 flex flex-col bg-surface p-6 shadow-none outline-none',
            SIDE_CLASSES[side],
          )}
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="font-serif text-xl text-ink">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <IconButton label="Cerrar">
                <X aria-hidden="true" size={20} />
              </IconButton>
            </Dialog.Close>
          </div>
          {description ? (
            <Dialog.Description className="mb-4 text-sm text-ink-muted">
              {description}
            </Dialog.Description>
          ) : (
            <Dialog.Description className="sr-only">{title}</Dialog.Description>
          )}
          <div className="flex-1 overflow-y-auto">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
