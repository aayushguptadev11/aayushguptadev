// Test: testimonials config exports TESTIMONIALS array
import { test, expect } from 'vitest'
import * as testimonials from '../config/testimonialsdata.js'

test('testimonials config exports TESTIMONIALS array', () => {
  expect(testimonials.TESTIMONIALS).toBeDefined()
  expect(testimonials.TESTIMONIALS.length).toBe(6)
  expect(testimonials.TESTIMONIALS[0].name).toBe('Ankita')
  expect(testimonials.TESTIMONIALS[0].rating).toBe(5)
})