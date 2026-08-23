import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Field } from './Field'
import { Input } from './Input'

describe('Field', () => {
  it('wires aria-invalid and aria-describedby to the child control when there is an error', () => {
    render(
      <Field id="nombre" label="Nombre" error="Campo requerido">
        <Input />
      </Field>,
    )

    const input = screen.getByLabelText('Nombre')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'nombre-error')
    expect(screen.getByRole('alert')).toHaveTextContent('Campo requerido')
  })

  it('omits aria-invalid and aria-describedby when there is no error', () => {
    render(
      <Field id="localidad" label="Localidad">
        <Input />
      </Field>,
    )

    const input = screen.getByLabelText('Localidad')
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).not.toHaveAttribute('aria-describedby')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
