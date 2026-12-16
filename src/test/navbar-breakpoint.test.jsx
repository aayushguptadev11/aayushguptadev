import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import Navbar from '../components/layout/Navbar'

// The navbar subscribes to the desktop breakpoint; this stub lets a test cross
// it the way a rotate/resize would.
const stubBreakpoint = () => {
  const listeners = []
  const original = window.matchMedia

  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: (type, listener) => {
      if (query === '(min-width: 1024px)') listeners.push(listener)
    },
    removeEventListener: (type, listener) => {
      const index = listeners.indexOf(listener)
      if (index !== -1) listeners.splice(index, 1)
    },
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })

  return {
    crossToDesktop: () =>
      act(() => {
        listeners.slice().forEach((listener) => listener({ matches: true, media: '(min-width: 1024px)' }))
      }),
    restore: () => {
      window.matchMedia = original
    },
  }
}

describe('Navbar breakpoint change', () => {
  afterEach(() => {
    // Each test restores its own stub.
  })

  it('moves focus into the desktop navigation when the open sheet is closed by the breakpoint', async () => {
    const media = stubBreakpoint()
    const user = userEvent.setup()
    render(<Navbar darkMode toggleDarkMode={() => {}} />)

    await user.click(screen.getByRole('button', { name: /open navigation menu/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    media.crossToDesktop()

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    // Focus used to be handed back to the hamburger, which is `display: none`
    // above `lg`, so it landed on <body> and keyboard users lost their place.
    await waitFor(() => expect(document.activeElement.tagName).toBe('A'))
    expect(document.activeElement).toHaveAttribute('href', '#home')
    expect(document.activeElement.closest('[role="dialog"]')).toBeNull()

    media.restore()
  })
})
