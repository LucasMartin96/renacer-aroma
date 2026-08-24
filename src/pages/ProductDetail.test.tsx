import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../data/products'
import { CartProvider } from '../features/cart/CartContext'
import ProductDetail from './ProductDetail'

// es-AR groups thousands with '.' — matches only the grouped digits, not the
// exact currency-symbol/whitespace formatting (which uses a non-breaking
// space that differs from a literal ' ' when string-compared exactly).
function groupedDigits(amount: number): string {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function renderProductDetail(id: string) {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[`/producto/${id}`]}>
        <Routes>
          <Route path="/producto/:id" element={<ProductDetail />} />
        </Routes>
      </MemoryRouter>
    </CartProvider>,
  )
}

// product-detail spec scenarios: "Size changes price", "Related same
// family"; design D9: unknown id renders NotFound in place.
describe('ProductDetail page', () => {
  it('updates the displayed price when a different size is selected (spec: Size changes price)', async () => {
    const product = PRODUCTS.find((item) => item.sizes.length >= 2)
    if (!product) throw new Error('Fixture assumption broken: no product with 2+ sizes')
    const [firstSize, secondSize] = product.sizes
    const user = userEvent.setup()

    renderProductDetail(product.id)

    expect(screen.getByTestId('selected-price')).toHaveTextContent(groupedDigits(firstSize.price))

    await user.click(screen.getByRole('button', { name: `${secondSize.ml} ml` }))

    expect(screen.getByTestId('selected-price')).toHaveTextContent(groupedDigits(secondSize.price))
  })

  it('shows related products from the same family, excluding the current item (spec: Related same family)', () => {
    const product = PRODUCTS.find((item) =>
      PRODUCTS.some((other) => other.id !== item.id && other.family === item.family),
    )
    if (!product) throw new Error('Fixture assumption broken: no product shares a family')

    renderProductDetail(product.id)

    const relatedLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href') === `/producto/${product.id}`)
    expect(relatedLinks).toHaveLength(0)

    const sameFamilyOther = PRODUCTS.find(
      (item) => item.family === product.family && item.id !== product.id,
    )
    expect(sameFamilyOther).toBeDefined()
    expect(
      screen.getByRole('link', { name: new RegExp(sameFamilyOther!.name) }),
    ).toBeInTheDocument()
  })

  it('renders the NotFound view at the same url for an unknown product id (design D9)', () => {
    renderProductDetail('does-not-exist')

    expect(screen.getByRole('heading', { name: /página no encontrada/i })).toBeInTheDocument()
  })

  it('adds the selected size to the cart and shows visible feedback on click', async () => {
    const product = PRODUCTS[0]
    const user = userEvent.setup()

    renderProductDetail(product.id)

    await user.click(screen.getByRole('button', { name: 'Agregar al carrito' }))

    expect(await screen.findByRole('button', { name: /agregado al carrito/i })).toBeInTheDocument()
  })
})
