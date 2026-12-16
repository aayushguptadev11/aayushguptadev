import { describe, expect, it } from 'vitest'
import { motionDuration } from '../utils/motion'

describe('motionDuration', () => {
  it('keeps the requested duration when motion is allowed', () => {
    expect(motionDuration(false, 0.25)).toBe(0.25)
  })

  // `prefers-reduced-motion` must collapse every navbar animation, not only the
  // navbar slide: the mobile sheet and its backdrop used to keep animating.
  it('collapses to zero when reduced motion is preferred', () => {
    expect(motionDuration(true, 0.25)).toBe(0)
    expect(motionDuration(true, 0.35)).toBe(0)
  })
})
