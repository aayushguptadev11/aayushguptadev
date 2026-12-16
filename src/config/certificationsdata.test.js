// Test: certifications config exports CERTIFICATIONS array
import { test, expect } from 'vitest'
import * as certifications from '../config/certificationsdata.js'

test('certifications config exports CERTIFICATIONS array', () => {
  expect(certifications.CERTIFICATIONS).toBeDefined()
  expect(certifications.CERTIFICATIONS.length).toBe(5)
  expect(certifications.CERTIFICATIONS[0].title).toBe('Full Stack Web Development')
  expect(certifications.CERTIFICATIONS[0].issuer).toBe('Starverse Academy')
})