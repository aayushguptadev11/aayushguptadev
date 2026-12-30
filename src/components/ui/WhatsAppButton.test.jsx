import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

// The component reads import.meta.env at module scope, so each case stubs the
// env and re-imports it fresh.
const loadButton = async () => {
  vi.resetModules()
  const { default: WhatsAppButton } = await import('./WhatsAppButton')
  return WhatsAppButton
}

const MESSAGE = 'Hi Ayush, I visited your portfolio and would like to connect.'

describe('WhatsApp floating button', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  // Breaks this test: not stripping spaces/+ from the number, wrong wa.me URL,
  // or dropping the prefilled message.
  it('links to wa.me with the digits-only number and the prefilled message', async () => {
    vi.stubEnv('WHATSAPP_NUMBER', '+91 98765 43210')
    const WhatsAppButton = await loadButton()

    render(<WhatsAppButton />)

    const link = screen.getByRole('link', { name: 'Chat on WhatsApp' })
    const url = new URL(link.getAttribute('href'))
    expect(url.origin + url.pathname).toBe('https://wa.me/919876543210')
    expect(url.searchParams.get('text')).toBe(MESSAGE)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  // Breaks this test: removing the pulse rings or letting them block clicks on
  // the button. Rings must sit behind the icon and ignore pointer events.
  it('shows two light pulse rings around the icon that ignore pointer events', async () => {
    vi.stubEnv('WHATSAPP_NUMBER', '919876543210')
    const WhatsAppButton = await loadButton()

    const { container } = render(<WhatsAppButton />)

    const link = screen.getByRole('link', { name: 'Chat on WhatsApp' })
    const rings = container.querySelectorAll('[data-whatsapp-ring]')
    expect(rings).toHaveLength(2)
    rings.forEach((ring) => {
      expect(link.contains(ring)).toBe(true)
      expect(ring).toHaveAttribute('aria-hidden', 'true')
      expect(ring).toHaveClass('pointer-events-none', 'motion-safe:animate-ping')
    })
  })

  // Breaks this test: rendering the button with an empty/broken href when the
  // env var is missing.
  it('renders nothing when WHATSAPP_NUMBER is missing', async () => {
    vi.stubEnv('WHATSAPP_NUMBER', '')
    const WhatsAppButton = await loadButton()

    const { container } = render(<WhatsAppButton />)

    expect(container).toBeEmptyDOMElement()
  })
})
