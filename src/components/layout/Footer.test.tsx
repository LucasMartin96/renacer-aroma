import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { site } from '../../config/site'
import { Footer } from './Footer'

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  )
}

// home-page spec: "Disclaimer present — GIVEN the footer renders, THEN it
// states products are alternative fragrances unrelated to original houses."
// The footer moved out of Home.tsx into the site-wide App shell this WU
// (task instructions: "site-wide, not just home"), so this scenario is
// proven here directly rather than through Home.test.tsx.
describe('Footer', () => {
  it('states the products are alternative fragrances with no relation to the original houses (spec: Disclaimer present)', () => {
    renderFooter()

    expect(
      screen.getByText(/alternativas propias.*no.*relaci[oó]n.*(casas|marcas) (perfum|original)/is),
    ).toBeInTheDocument()
  })

  it('renders contact info, social links and accepted payment methods', () => {
    renderFooter()

    expect(screen.getByText(site.contact.locality)).toBeInTheDocument()
    expect(screen.getByText(site.contact.hours)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      site.social.instagram,
    )
    expect(screen.getByText('Efectivo')).toBeInTheDocument()
    expect(screen.getByText('Transferencia bancaria')).toBeInTheDocument()
  })

  it('renders as the contentinfo landmark (a11y: semantic footer)', () => {
    renderFooter()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
