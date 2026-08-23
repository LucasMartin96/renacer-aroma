import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the brand name as the page heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /renacer aroma/i })).toBeInTheDocument()
  })
})
