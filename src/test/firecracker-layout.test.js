import { test, expect } from 'vitest'
import { pickBurstPoint } from '../utils/firecrackerLayout.js'

// Simple seeded random so the test is repeatable.
const seededRandom = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

// Breaks this test: limiting bursts to the top strip or the middle strip, or
// letting them fall outside the screen.
test('burst points spread across the whole screen inside a safe margin', () => {
  const width = 1280
  const height = 720
  const safe = Math.min(width, height) * 0.14
  const random = seededRandom(42)
  const points = Array.from({ length: 300 }, () => pickBurstPoint(width, height, [], random))

  for (const point of points) {
    expect(point.x).toBeGreaterThanOrEqual(safe)
    expect(point.x).toBeLessThanOrEqual(width - safe)
    expect(point.y).toBeGreaterThanOrEqual(safe)
    expect(point.y).toBeLessThanOrEqual(height - safe)
  }

  expect(points.some((p) => p.y < height * 0.35)).toBe(true)
  expect(points.some((p) => p.y > height * 0.65)).toBe(true)
  expect(points.some((p) => p.x < width * 0.35)).toBe(true)
  expect(points.some((p) => p.x > width * 0.65)).toBe(true)
})

// Breaks this test: picking a random candidate that lands near recent bursts
// instead of one far from them.
test('picks a burst point far from recent bursts', () => {
  const width = 1000
  const height = 800
  // Candidates: centre, top-left corner, then near-centre points.
  const values = [0.5, 0.5, 0, 0, 0.1, 0.1, 0.9, 0.1, 0.1, 0.9, 0.5, 0.5]
  let i = 0
  const random = () => values[i++]
  const recent = [{ x: width / 2, y: height / 2 }]

  const point = pickBurstPoint(width, height, recent, random)

  const safe = Math.min(width, height) * 0.14
  expect(point.x).toBeCloseTo(safe)
  expect(point.y).toBeCloseTo(safe)
})
