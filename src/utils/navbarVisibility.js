/**
 * Navbar visibility rules, kept out of the component so the scroll behaviour can
 * be reasoned about (and tested) without a layout engine.
 */

/** Below this scroll offset the navbar is always visible. */
export const NAV_REVEAL_THRESHOLD = 80

/**
 * Decides whether the navbar should be hidden for a scroll tick.
 *
 * Hiding is a hint, not a state to get stuck in: it only happens while the user
 * is actively scrolling down. Scrolling back up — the way people go looking for
 * the navigation — reveals it on that very tick instead of after the settle
 * timer.
 *
 * @param {Object}  state
 * @param {number}  state.prevY      - Scroll offset of the previous tick
 * @param {number}  state.y          - Scroll offset of this tick
 * @param {boolean} state.hidden     - Whether the navbar is currently hidden
 * @param {boolean} [state.focusHeld] - Navbar currently holds keyboard focus
 * @param {boolean} [state.hold]     - Programmatic (nav-link) scroll in flight
 * @returns {boolean} Whether the navbar should be hidden
 */
export const resolveNavbarHidden = ({ prevY, y, hidden, focusHeld = false, hold = false }) => {
  // A programmatic scroll or a focused link must never move the navbar out from
  // under the user.
  if (hold || focusHeld) return false
  if (y <= NAV_REVEAL_THRESHOLD) return false
  if (y < prevY) return false
  if (y > prevY) return true
  return hidden
}
