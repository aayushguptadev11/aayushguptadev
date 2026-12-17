import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

// Four projects so the "View All" toggle appears (one stays hidden).
vi.mock('../config/projectdata.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    PROJECTS: [
      ...actual.PROJECTS,
      { ...actual.PROJECTS[0], id: 4, title: 'Extra Project' },
    ],
  }
})

import Projects from '../components/sections/Projects'

describe('Projects View All label', () => {
  it('shows the number of hidden projects in the View All label', () => {
    render(<Projects darkMode />)

    expect(screen.getByRole('button', { name: /View All Projects \(1\)/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'View All Projects (4)' })).not.toBeInTheDocument()
  })
})
