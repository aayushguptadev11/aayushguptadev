/**
 * Pick where the next firework should burst.
 *
 * Uses best-candidate sampling: try a few random points inside the safe area
 * and keep the one farthest from recent bursts. This spreads bursts across the
 * whole screen and stops them from clumping in one corner.
 *
 * @param {number} width - Viewport width in CSS pixels
 * @param {number} height - Viewport height in CSS pixels
 * @param {Array<{x: number, y: number}>} recentPoints - Recent burst positions
 * @param {() => number} [random] - Random source (injectable for tests)
 * @returns {{x: number, y: number}} Burst position
 */
export function pickBurstPoint(width, height, recentPoints = [], random = Math.random) {
  const safe = Math.min(width, height) * 0.14
  const minX = safe
  const maxX = Math.max(safe, width - safe)
  const minY = safe
  const maxY = Math.max(safe, height - safe)

  let best = { x: minX, y: minY }
  let bestScore = -Infinity

  for (let i = 0; i < 6; i++) {
    const x = minX + random() * (maxX - minX)
    const y = minY + random() * (maxY - minY)

    let score = Infinity
    for (const point of recentPoints) {
      const distance = Math.hypot(x - point.x, y - point.y)
      if (distance < score) score = distance
    }

    if (score > bestScore) {
      bestScore = score
      best = { x, y }
    }
  }

  return best
}
