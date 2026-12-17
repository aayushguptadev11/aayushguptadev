import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

describe('Brand wordmark', () => {
  it('shows "Ayush ." with a space before the dot in the navbar', () => {
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    const brand = screen.getByRole('link', { name: 'Ayush - reload home' })
    expect(brand.textContent).toBe('Ayush .')
    expect(brand.querySelector('.text-blue-500')?.textContent).toBe('.')
  })

  it('shows the same "Ayush ." wordmark with a blue dot in the footer', () => {
    render(<Footer darkMode />)

    const brand = screen.getByRole('heading', { level: 3 })
    expect(brand.textContent).toBe('Ayush .')
    expect(brand.querySelector('.text-blue-500')?.textContent).toBe('.')
  })
})
