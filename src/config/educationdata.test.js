// Test: education config exports EDUCATION array
import { test, expect } from 'vitest'
import * as education from '../config/educationdata.js'

test('education config exports EDUCATION array', () => {
  expect(education.EDUCATION).toBeDefined()
  expect(education.EDUCATION.length).toBe(4)
  expect(education.EDUCATION[0].degree).toBe('Bachelor of Computer Applications')
  expect(education.EDUCATION[0].status).toBe('Completed')
})