// Test: projects config exports PROJECTS array
import { test, expect } from 'vitest'
import * as projects from '../config/projectdata.js'

test('projects config exports PROJECTS array', () => {
  expect(projects.PROJECTS).toBeDefined()
  expect(projects.PROJECTS.length).toBe(5)
  expect(projects.PROJECTS[0].title).toBe('TaskFlow — Task Management')
  expect(projects.PROJECTS[0].category).toBe('Full Stack')
})