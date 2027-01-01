import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Firecrackers from './Firecrackers'
import { FIRECRACKERS_CONFIG } from '../../config/firecrackersdata.js'

// jsdom has no canvas. A no-op 2D context lets the component mount and draw.
const fakeContext = () => ({
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  save: vi.fn(),
  restore: vi.fn(),
  globalCompositeOperation: 'source-over',
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 1,
})

const stubCanvas = () =>
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeContext())

describe('Firecrackers background', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  // Breaks this test: canvas not fixed/full-screen, blocking clicks, or
  // announced to screen readers.
  it('renders a full-screen background canvas that ignores pointer events', () => {
    stubCanvas()

    const { container } = render(<Firecrackers darkMode />)

    const canvas = container.querySelector('canvas')
    expect(canvas).not.toBeNull()
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('fixed', 'inset-0', 'pointer-events-none', 'z-0')
  })

  // Breaks this test: reading opacity with the boolean darkMode as a key,
  // which returns undefined and leaves the layer fully opaque.
  it('applies the theme opacity to the canvas', () => {
    stubCanvas()

    const { container, rerender } = render(<Firecrackers darkMode />)
    expect(container.querySelector('canvas')).toHaveStyle({
      opacity: FIRECRACKERS_CONFIG.opacity.dark,
    })

    rerender(<Firecrackers darkMode={false} />)
    expect(container.querySelector('canvas')).toHaveStyle({
      opacity: FIRECRACKERS_CONFIG.opacity.light,
    })
  })

  // Breaks this test: ignoring the enabled switch in config.
  it('renders nothing when disabled in config', () => {
    stubCanvas()

    const { container } = render(
      <Firecrackers
        darkMode
        config={{ ...FIRECRACKERS_CONFIG, enabled: false }}
      />
    )

    expect(container).toBeEmptyDOMElement()
  })

  // Breaks this test: starting the animation loop even when the user asked
  // for reduced motion.
  it('does not start the animation loop with reduced motion', () => {
    stubCanvas()
    const raf = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1)
    const originalMatchMedia = window.matchMedia
    window.matchMedia = (query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })

    render(<Firecrackers darkMode />)

    expect(raf).not.toHaveBeenCalled()
    window.matchMedia = originalMatchMedia
  })
})
