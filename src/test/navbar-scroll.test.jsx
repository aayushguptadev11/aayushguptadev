import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'

// jsdom has no scrolling, so the helper drives `scrollY` and fires the tick the
// navbar listens to.
const setScrollY = (y) =>
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true, writable: true })

const scrollTo = async (y) => {
  setScrollY(y)
  await act(async () => {
    window.dispatchEvent(new Event('scroll'))
    // One animation frame for the navbar's rAF-throttled handler.
    await new Promise((resolve) => setTimeout(resolve, 40))
  })
}

const navEl = () => document.querySelector('nav')

describe('Navbar scroll visibility', () => {
  beforeEach(() => {
    setScrollY(0)
  })

  it('hides while the user scrolls down past the threshold', async () => {
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    await scrollTo(240)

    expect(navEl()).toHaveAttribute('data-nav-hidden', 'true')
  })

  // The settle timer would eventually reveal it, so this must pass well before
  // that 350ms deadline: scrolling up reveals on that very tick.
  it('reveals immediately when the user scrolls back up', async () => {
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    await scrollTo(400)
    expect(navEl()).toHaveAttribute('data-nav-hidden', 'true')

    await scrollTo(320)
    await waitFor(() => expect(navEl()).toHaveAttribute('data-nav-hidden', 'false'), {
      timeout: 250,
    })
  })

  // The 1.5s hold after a nav click exists so the smooth scroll doesn't slide the
  // navbar away. It must not survive the user taking over with their own scroll.
  it('lets the user scroll hide it again after a nav-link scroll', async () => {
    const user = userEvent.setup()
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    await user.click(screen.getAllByRole('link', { name: 'Skills' })[0])
    await scrollTo(300)
    expect(navEl()).toHaveAttribute('data-nav-hidden', 'false')

    act(() => {
      window.dispatchEvent(new WheelEvent('wheel'))
    })

    await scrollTo(520)
    await waitFor(() => expect(navEl()).toHaveAttribute('data-nav-hidden', 'true'), {
      timeout: 250,
    })
  })

  it('stays visible while a navbar link holds keyboard focus', async () => {
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    screen.getAllByRole('link', { name: 'Home' })[0].focus()
    expect(navEl().contains(document.activeElement)).toBe(true)

    await scrollTo(500)

    expect(navEl()).toHaveAttribute('data-nav-hidden', 'false')
    expect(navEl().contains(document.activeElement)).toBe(true)
  })
})
