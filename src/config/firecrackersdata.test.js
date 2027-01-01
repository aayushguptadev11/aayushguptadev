import { test, expect } from 'vitest'
import { FIRECRACKERS_CONFIG } from './firecrackersdata.js'

// Breaks this test: removing the config export or turning the background off
// by default.
test('firecrackers config is enabled by default', () => {
  expect(FIRECRACKERS_CONFIG).toBeDefined()
  expect(FIRECRACKERS_CONFIG.enabled).toBe(true)
})

// Breaks this test: dropping theme palettes or giving light and dark the same
// colors.
test('firecrackers config has separate dark and light palettes', () => {
  const { dark, light } = FIRECRACKERS_CONFIG.palettes
  expect(Array.isArray(dark) && dark.length > 0).toBe(true)
  expect(Array.isArray(light) && light.length > 0).toBe(true)
  expect(dark).not.toEqual(light)
})

// Breaks this test: keeping low rocket limits or long gaps so only one
// firecracker shows at a time.
test('firecrackers config allows several bursts at the same time', () => {
  const { desktop, mobile } = FIRECRACKERS_CONFIG.intensity
  expect(desktop.maxRockets).toBeGreaterThanOrEqual(4)
  expect(mobile.maxRockets).toBeGreaterThanOrEqual(2)
  expect(desktop.launchGapMs).toBeLessThanOrEqual(1000)
  expect(mobile.launchGapMs).toBeLessThanOrEqual(1800)
})

// Breaks this test: using one intensity for all screens instead of lighter
// settings for phones.
test('firecrackers config lowers density on small screens', () => {
  const { desktop, mobile } = FIRECRACKERS_CONFIG.intensity
  expect(mobile.maxRockets).toBeLessThan(desktop.maxRockets)
  expect(mobile.particlesPerBurst).toBeLessThan(desktop.particlesPerBurst)
  expect(mobile.frameInterval).toBeGreaterThan(desktop.frameInterval)
})
