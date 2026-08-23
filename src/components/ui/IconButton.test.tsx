import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { X } from 'lucide-react'
import { IconButton } from './IconButton'

describe('IconButton', () => {
  it('wires the required label prop to aria-label so the button has an accessible name', () => {
    render(
      <IconButton label="Cerrar carrito" onClick={() => {}}>
        <X />
      </IconButton>,
    )

    expect(screen.getByRole('button', { name: 'Cerrar carrito' })).toBeInTheDocument()
  })

  it('uses a different label for a different accessible name, not a hardcoded one', () => {
    render(
      <IconButton label="Eliminar producto" onClick={() => {}}>
        <X />
      </IconButton>,
    )

    expect(screen.getByRole('button', { name: 'Eliminar producto' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Cerrar carrito' })).not.toBeInTheDocument()
  })
})
