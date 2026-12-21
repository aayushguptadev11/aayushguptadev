import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Hero from './Hero'

// jsdom has no canvas 2D context, and the hero layout is what this test checks
vi.mock('../ui/Particles', () => ({ default: () => null }))

describe('hero layout', () => {
  it('sizes to its content on mobile and only reserves a viewport from sm up', () => {
    const { container } = render(<Hero darkMode />)
    expect(container.firstElementChild).toHaveClass('sm:min-h-[100svh]')
    expect(container.firstElementChild).not.toHaveClass('min-h-[100svh]')
  })

  it('leaves room below the fixed navbar on mobile so the Hi sticker does not overlap it', () => {
    const { container } = render(<Hero darkMode />)
    const grid = container.querySelector('#home > div')
    expect(grid).toHaveClass('pt-32')
    expect(grid).not.toHaveClass('pt-24')
  })

  it('uses the same compact mobile bottom spacing as the other sections', () => {
    const { container } = render(<Hero darkMode />)
    const grid = container.querySelector('#home > div')
    expect(grid).toHaveClass('pb-10')
    expect(grid).not.toHaveClass('pb-28')
  })

  it('anchors the Hi sticker past the illustration left edge, clear of the color wheel', () => {
    const { container } = render(<Hero darkMode />)
    const sticker = container.querySelector('img[aria-hidden="true"]')
    expect(sticker).toHaveClass('-left-4', 'sm:-left-5')
  })

  it('shows the scroll hint inline: text beside the mouse button', () => {
    const { container } = render(<Hero darkMode />)
    const hint = container.querySelector('a[href="#about"]')
    expect(hint).not.toBeNull()
    expect(hint).toHaveClass('flex-row')
    expect(hint).not.toHaveClass('flex-col')
    expect(hint.textContent).toMatch(/scroll/i)
    expect(hint.querySelector('svg')).not.toBeNull()
  })

  it('hides the scroll hint below sm so it cannot cover the Contact Me button on phones', () => {
    const { container } = render(<Hero darkMode />)
    const hint = container.querySelector('a[href="#about"]')
    expect(hint).toHaveClass('hidden', 'sm:inline-flex')
    expect(hint).not.toHaveClass('inline-flex')
  })

  it('hides the scroll hint when the hero is taller than the viewport', async () => {
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(900)
    const originalHeight = window.innerHeight
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })

    const { container } = render(<Hero darkMode />)
    fireEvent(window, new Event('resize'))

    await waitFor(() => {
      expect(container.querySelector('a[href="#about"]')).toBeNull()
    })

    Object.defineProperty(window, 'innerHeight', { configurable: true, value: originalHeight })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('left-aligns the text and buttons on small screens', () => {
    const { container } = render(<Hero darkMode />)
    const textColumn = container.querySelector('h1').parentElement
    const buttonsRow = screen.getByRole('button', { name: /my resume/i }).parentElement

    expect(textColumn).toHaveClass('text-left', 'items-start')
    expect(textColumn).not.toHaveClass('text-center')
    expect(buttonsRow).toHaveClass('justify-start')
    expect(buttonsRow).not.toHaveClass('justify-center')
  })

  it('opens the resume viewer modal when My Resume is clicked', () => {
    render(<Hero darkMode />)

    // No direct download link on the hero button any more
    expect(document.querySelector('a[download]')).toBeNull()
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: /my resume/i }))

    const dialog = screen.getByRole('dialog')
    const frame = dialog.querySelector('iframe')
    expect(frame).not.toBeNull()
    expect(frame.getAttribute('src')).toContain('Resume.pdf')
  })
})
