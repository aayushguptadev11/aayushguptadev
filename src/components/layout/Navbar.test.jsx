import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Navbar from './Navbar'
import Experience from '../sections/Experience'

beforeEach(() => {
  window.history.replaceState(null, '', '/')
})

describe('Navbar section links', () => {
  it('updates the URL hash when a section link is clicked', async () => {
    const user = userEvent.setup()
    render(<Navbar darkMode toggleDarkMode={vi.fn()} />)

    await user.click(screen.getAllByRole('link', { name: 'Skills' })[0])

    expect(window.location.hash).toBe('#skills')
  })

  it('labels the education link "Education" and lands on the education section', () => {
    render(
      <>
        <Navbar darkMode toggleDarkMode={vi.fn()} />
        <Experience darkMode />
      </>
    )

    const links = screen.queryAllByRole('link', { name: 'Education' })
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAttribute('href', '#experience')

    expect(screen.getByRole('heading', { level: 2, name: /education/i })).toBeInTheDocument()
  })
})
