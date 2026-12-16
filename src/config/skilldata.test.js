// Test: skills config exports SKILLS array
import { test, expect } from 'vitest'
import * as skills from '../config/skilldata.js'

test('skills config exports SKILLS array', () => {
  expect(skills.SKILLS).toBeDefined()
  expect(skills.SKILLS.length).toBe(8)
  expect(skills.SKILLS[0].name).toBe('HTML')
  expect(skills.SKILLS[0].level).toBe(90)
})