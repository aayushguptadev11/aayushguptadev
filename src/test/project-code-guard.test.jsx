import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

// One project without a public repo: its card must not show a dead Code button.
vi.mock('../config/projectdata.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    PROJECTS: [{ ...actual.PROJECTS[0], github: null }],
  }
})

import Projects from '../components/sections/Projects'

describe('project Code button guard', () => {
  it('hides the Code button when a project has no repository URL', () => {
    const { container } = render(<Projects darkMode />)

    expect(screen.queryByText('Code')).toBeNull()
    for (const link of container.querySelectorAll('a')) {
      expect(link.getAttribute('href'), link.textContent).toBeTruthy()
    }
  })
})
