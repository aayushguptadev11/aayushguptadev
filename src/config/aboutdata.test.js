// Test: about config exports ABOUT_SECTION
import { test, expect } from 'vitest'
import * as about from '../config/aboutdata.js'

test('about config exports ABOUT_SECTION', () => {
  expect(about.ABOUT_SECTION).toBeDefined()
  expect(about.ABOUT_SECTION.heading).toBe('About')
  expect(about.ABOUT_SECTION.bioHighlight).toBe('ExpertsofDeals')
})