import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import CustomCursor from './CustomCursor'

const rect = (overrides) => ({
  width: 100,
  height: 60,
  left: 400,
  top: 300,
  right: 500,
  bottom: 360,
  x: 400,
  y: 300,
  ...overrides,
})

beforeEach(() => {
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('hover: hover'),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
})

describe('CustomCursor tooltip', () => {
  it('does not show the tooltip over a tiny control', () => {
    render(<CustomCursor darkMode />)

    const dot = document.createElement('button')
    dot.getBoundingClientRect = () => rect({ width: 8, height: 8, right: 408, bottom: 308 })
    document.body.appendChild(dot)

    fireEvent.mouseOver(dot)

    expect(screen.queryByText('✦ Click')).not.toBeInTheDocument()
    dot.remove()
  })

  it('still shows the tooltip over a large control away from the edges', () => {
    render(<CustomCursor darkMode />)

    const card = document.createElement('button')
    card.getBoundingClientRect = () => rect({})
    document.body.appendChild(card)

    fireEvent.mouseOver(card)

    expect(screen.getByText('✦ Click')).toBeInTheDocument()
    card.remove()
  })
})
