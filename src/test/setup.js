import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

// jsdom does not implement matchMedia — every component here reads it.
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })
}

// jsdom has no layout engine; these are no-ops the components call.
window.HTMLElement.prototype.scrollIntoView = window.HTMLElement.prototype.scrollIntoView || vi.fn()
window.scrollTo = window.scrollTo || vi.fn()

// Navbar's active-section observer; jsdom does not ship IntersectionObserver.
if (!window.IntersectionObserver) {
  class IntersectionObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.IntersectionObserver = IntersectionObserverStub
  globalThis.IntersectionObserver = IntersectionObserverStub
}

// AOS touches the DOM on import in some builds; keep it inert in tests.
vi.mock('aos', () => ({
  default: { init: vi.fn(), refresh: vi.fn() },
}))
