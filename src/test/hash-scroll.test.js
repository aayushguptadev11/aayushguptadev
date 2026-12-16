import { describe, expect, it } from 'vitest'
import { scrollToHashTarget } from '../utils/hashScroll'

const makeTarget = (height) => {
  const calls = []
  return {
    calls,
    getBoundingClientRect: () => ({ height }),
    scrollIntoView: (options) => calls.push(options),
  }
}

describe('scrollToHashTarget', () => {
  it('does nothing when there is no hash', () => {
    const frames = []
    scrollToHashTarget('', { frame: (cb) => frames.push(cb) })
    scrollToHashTarget('#', { frame: (cb) => frames.push(cb) })
    expect(frames).toHaveLength(0)
  })

  it('waits for a lazily mounted section before scrolling to it', () => {
    const frames = []
    let target = null
    const frame = (cb) => frames.push(cb)

    scrollToHashTarget('#contact', { frame, getElement: () => target })
    expect(frames).toHaveLength(1)

    // The Suspense placeholder keeps the id but has no height yet.
    target = makeTarget(0)
    frames.shift()()
    expect(target.calls).toHaveLength(0)
    expect(frames).toHaveLength(1)

    // The real section mounts and can be scrolled to.
    target = makeTarget(942)
    frames.shift()()
    expect(target.calls).toEqual([{ block: 'start' }])
    expect(frames).toHaveLength(0)
  })

  it('stops retrying after the frame budget is spent', () => {
    const frames = []
    const frame = (cb) => frames.push(cb)
    scrollToHashTarget('#missing', { frame, getElement: () => null, maxFrames: 2 })

    frames.shift()()
    frames.shift()()
    expect(frames).toHaveLength(0)
  })
})
