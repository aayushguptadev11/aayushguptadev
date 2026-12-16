// Test: navigation config file exists and exports expected data
import { test, expect } from 'vitest'
import * as navigation from '../config/navigation.js'

test('navigation config exports NAV_LINKS', () => {
  expect(navigation.NAV_LINKS).toBeDefined()
  expect(navigation.NAV_LINKS.length).toBeGreaterThan(0)
})