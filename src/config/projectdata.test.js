// Test: projects config exports PROJECTS array
import { test, expect } from 'vitest'
import * as projects from '../config/projectdata.js'

test('projects config exports PROJECTS array', () => {
  expect(projects.PROJECTS).toBeDefined()
  expect(projects.PROJECTS.length).toBe(3)
  expect(projects.PROJECTS.map((p) => p.title)).toEqual([
    'HG Blogs — Blogging Platform',
    'Sift — Distraction-Free Learning',
    'Star Test System — Smart Digital Examination',
  ])
  expect(projects.PROJECTS[0].category).toBe('Full Stack')
})