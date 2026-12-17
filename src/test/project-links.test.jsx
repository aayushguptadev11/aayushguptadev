import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from '../components/sections/Projects'
import { PROJECTS } from '../config/projectdata.js'

const GITHUB_PROFILE = 'https://github.com/aayushguptadev11'

describe('project Code links', () => {
  it('never sends a project card to the GitHub profile root', () => {
    const { container } = render(<Projects darkMode />)
    const hrefs = [...container.querySelectorAll('a')]
      .map((a) => a.getAttribute('href'))
      .filter(Boolean)

    expect(hrefs).not.toContain(GITHUB_PROFILE)
    expect(hrefs.filter((href) => href === GITHUB_PROFILE + '/')).toEqual([])
  })

  it('links each project Code button to its own GitHub repository', () => {
    const expected = {
      'HG Blogs — Blogging Platform': 'https://github.com/aayushguptadev11/HG-Blogs',
      'Sift — Distraction-Free Learning': 'https://github.com/aayushguptadev11/Sift',
      'Star Test System — Smart Digital Examination': 'https://github.com/aayushguptadev11/Star-Test-System',
    }

    for (const project of PROJECTS) {
      expect(project.github, `${project.title} github`).toBe(expected[project.title])
    }

    const { container } = render(<Projects darkMode />)
    const codeLinks = [...container.querySelectorAll('a')].filter((a) =>
      a.getAttribute('href')?.startsWith('https://github.com/'),
    )
    expect(codeLinks).toHaveLength(3)
    expect(codeLinks.every((a) => a.getAttribute('href').split('/').length === 5)).toBe(true)
  })

  it('only stores a github value when it is a real repository URL', () => {
    const repoUrl = /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/

    for (const project of PROJECTS) {
      expect(
        project.github === null || repoUrl.test(project.github),
        `${project.title} has github=${project.github}`,
      ).toBe(true)
    }
  })
})
