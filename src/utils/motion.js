/**
 * Animation duration that honours the user's motion preference.
 *
 * The navbar kept this rule inline for its own slide while the mobile sheet and
 * backdrop kept animating, so the rule lives here and every navbar animation
 * reads it.
 *
 * @param {boolean} prefersReducedMotion - Whether the user asked for reduced motion
 * @param {number}  duration             - Duration to use when motion is allowed (s)
 * @returns {number} Duration in seconds
 */
export const motionDuration = (prefersReducedMotion, duration) =>
  prefersReducedMotion ? 0 : duration
