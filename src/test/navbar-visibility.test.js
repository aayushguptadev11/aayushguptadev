import { describe, expect, it } from 'vitest'
import { NAV_REVEAL_THRESHOLD, resolveNavbarHidden } from '../utils/navbarVisibility'

describe('resolveNavbarHidden', () => {
  it('always reveals near the top of the page', () => {
    expect(resolveNavbarHidden({ prevY: 40, y: 60, hidden: false })).toBe(false)
    expect(resolveNavbarHidden({ prevY: 20, y: 10, hidden: true })).toBe(false)
  })

  it('hides while scrolling down past the reveal threshold', () => {
    expect(resolveNavbarHidden({ prevY: 100, y: 140, hidden: false })).toBe(true)
    expect(NAV_REVEAL_THRESHOLD).toBe(80)
  })

  // Scrolling up is how users look for the navigation again, so waiting for the
  // 350ms settle timer there makes the navbar feel unresponsive.
  it('reveals immediately when scrolling back up', () => {
    expect(resolveNavbarHidden({ prevY: 600, y: 520, hidden: true })).toBe(false)
  })

  it('keeps the current state when the scroll position does not change', () => {
    expect(resolveNavbarHidden({ prevY: 300, y: 300, hidden: true })).toBe(true)
    expect(resolveNavbarHidden({ prevY: 300, y: 300, hidden: false })).toBe(false)
  })

  // A focused navbar link that slides off-screen leaves the focus ring invisible.
  it('stays visible while the navbar holds keyboard focus', () => {
    expect(resolveNavbarHidden({ prevY: 100, y: 200, hidden: false, focusHeld: true })).toBe(false)
  })

  // Nav-link smooth scrolling must not slide the navbar away mid-flight.
  it('stays visible while a programmatic scroll is in flight', () => {
    expect(resolveNavbarHidden({ prevY: 100, y: 200, hidden: false, hold: true })).toBe(false)
  })
})
