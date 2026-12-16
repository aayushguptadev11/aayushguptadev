import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'

const renderPage = () =>
  render(
    <>
      <main id="main-content">page content</main>
      <Navbar darkMode toggleDarkMode={() => {}} />
      <footer>footer content</footer>
    </>,
  )

describe('Navbar mobile sheet modality', () => {
  // The sheet claims `aria-modal="true"`, but without `inert` a screen reader can
  // still walk into the page behind it.
  it('inerts the page behind the open sheet and releases it on close', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: /open navigation menu/i }))

    expect(document.getElementById('main-content')).toHaveAttribute('inert')
    expect(document.querySelector('footer')).toHaveAttribute('inert')

    await user.click(screen.getByRole('button', { name: /close navigation menu/i }))

    await waitFor(() =>
      expect(document.getElementById('main-content')).not.toHaveAttribute('inert'),
    )
    expect(document.querySelector('footer')).not.toHaveAttribute('inert')
  })
})
