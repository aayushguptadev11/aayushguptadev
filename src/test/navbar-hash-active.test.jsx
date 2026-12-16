import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'

const activeLinks = () =>
  screen.getAllByRole('link', { name: /^(Home|About|Skills|Education|Projects|Contact)$/ })
    .filter((link) => link.getAttribute('aria-current') === 'location')

describe('Navbar initial active section', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/')
  })

  // A shared/reloaded /#projects link used to paint "Home" as active until the
  // observer fired.
  it('starts from the section named in the URL', () => {
    window.history.replaceState(null, '', '/#projects')

    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    expect(screen.getAllByRole('link', { name: 'Projects' }).some(
      (link) => link.getAttribute('aria-current') === 'location',
    )).toBe(true)
    expect(screen.getAllByRole('link', { name: 'Home' }).some(
      (link) => link.getAttribute('aria-current') === 'location',
    )).toBe(false)
  })

  it('ignores a hash that is not a section link', () => {
    window.history.replaceState(null, '', '/#main-content')

    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    expect(activeLinks().map((link) => link.textContent.trim())).toEqual(['Home'])
  })
})
