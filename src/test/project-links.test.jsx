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
