import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AOS from 'aos'
import App from '../App'

// jsdom has no canvas 2D context; the hero backdrop is irrelevant here.
vi.mock('../components/ui/Particles', () => ({ default: () => null }))

const stubMatchMedia = (smallScreen) => {
  window.matchMedia = (query) => ({
    matches: smallScreen && query.includes('max-width'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })
}

describe('AOS configuration', () => {
  afterEach(() => {
    vi.mocked(AOS.init).mockClear()
  })

  // A long jump (navbar click, #anchor, scroll restoration) must not leave the
  // destination blank while waiting out a 1 s fade plus an offset.
  it('animates desktop content quickly and without a scroll offset', () => {
    stubMatchMedia(false)
    render(<App />)
    expect(AOS.init).toHaveBeenCalledWith(
      expect.objectContaining({ duration: 200, offset: 0, throttleDelay: 50, once: true }),
    )
  })

  it('uses a shorter animation on small screens', () => {
    stubMatchMedia(true)
    render(<App />)
    expect(AOS.init).toHaveBeenCalledWith(
      expect.objectContaining({ duration: 150, offset: 0, throttleDelay: 50 }),
    )
  })
})
