/**
 * Scroll to the section named by `hash`, waiting until it has real height.
 *
 * Lazy sections keep their `id` on a zero-height Suspense placeholder, so on a
 * cold load of `/#contact` the browser resolves the fragment before the real
 * section mounts and the jump lands nowhere useful.
 *
 * @param {string} hash - `window.location.hash`, e.g. `#contact`
 * @param {Object} [options]
 * @param {Function} [options.getElement] - id -> element lookup
 * @param {Function} [options.frame] - scheduler (requestAnimationFrame)
 * @param {number} [options.maxFrames] - give up after this many frames
 */
export const scrollToHashTarget = (
  hash,
  {
    getElement = (id) => document.getElementById(id),
    frame = (callback) => requestAnimationFrame(callback),
    maxFrames = 180,
  } = {},
) => {
  if (!hash || hash === '#') return

  const id = decodeURIComponent(hash.slice(1))
  let frames = 0

  const attempt = () => {
    const target = getElement(id)

    if (target && target.getBoundingClientRect().height > 0) {
      target.scrollIntoView({ block: 'start' })
      return
    }

    if (frames < maxFrames) {
      frames += 1
      frame(attempt)
    }
  }

  attempt()
}
