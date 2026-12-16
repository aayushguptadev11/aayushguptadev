import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'

describe('Navbar landmarks and controls', () => {
  it('gives the navigation landmark a name', () => {
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
  })

  // The toggle is icon-only; its label is announced but there is nothing to read
  // on hover for sighted users.
  it('offers a tooltip describing what the theme toggle does', () => {
    const { rerender } = render(<Navbar darkMode={false} toggleDarkMode={() => {}} />)

    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toHaveAttribute(
      'title',
      'Switch to dark mode',
    )

    rerender(<Navbar darkMode toggleDarkMode={() => {}} />)

    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toHaveAttribute(
      'title',
      'Switch to light mode',
    )
  })
})
