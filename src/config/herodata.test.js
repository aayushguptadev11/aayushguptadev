// Test: hero config exports expected data
import { test, expect } from 'vitest'
import * as hero from '../config/herodata.js'

test('hero config exports HERO_CONTENT', () => {
  expect(hero.HERO_CONTENT).toBeDefined()
  expect(hero.HERO_CONTENT.downloadCv).toBe('My Resume')
})