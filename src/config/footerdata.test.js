// Test: footer config exports FOOTER_CONTENT
import { test, expect } from 'vitest'
import * as footer from '../config/footerdata.js'

test('footer config exports FOOTER_CONTENT', () => {
  expect(footer.FOOTER_CONTENT).toBeDefined()
  expect(footer.FOOTER_CONTENT.brand).toBe('Ayush')
  expect(footer.FOOTER_CONTENT.brandSuffix).toBe('.')
  expect(typeof footer.FOOTER_CONTENT.copyright).toBe('function')
  const result = footer.FOOTER_CONTENT.copyright(2024)
  expect(result).toBe('© 2024 All rights reserved.')
})