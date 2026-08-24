import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Drawer } from '../../components/ui/Drawer'
import type { CatalogParams } from '../../types/catalog'
import { FilterPanel } from './FilterPanel'

export interface FilterSheetProps {
  params: CatalogParams
  onChange(patch: Partial<CatalogParams>): void
}

// Mobile filter sheet (design D6: Drawer's second and last permitted
// consumer, alongside CartDrawer). Renders the SAME <FilterPanel> as the
// desktop sidebar — one filter implementation, two shells. `lg:hidden` on
// the trigger keeps this off the desktop layout entirely, where FilterPanel
// is instead shown inline in the sidebar (pages/Catalog.tsx).
// Untested by design — thin composition, same class as CartDrawer.tsx
// (itself untested standalone; its a11y contract is exercised where it's
// consumed, e.g. Header.test.tsx). FilterPanel's own logic is already
// TDD-covered in FilterPanel.test.tsx.
export function FilterSheet({ params, onChange }: FilterSheetProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <SlidersHorizontal aria-hidden="true" size={16} />
        Filtros
      </Button>
      <Drawer open={open} onOpenChange={setOpen} title="Filtros" side="bottom">
        <FilterPanel params={params} onChange={onChange} />
      </Drawer>
    </div>
  )
}
