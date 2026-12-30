import { render, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

// jsdom has no canvas 2D context; the hero backdrop is irrelevant here.
vi.mock('../components/ui/Particles', () => ({ default: () => null }))

const GITHUB = 'https://github.com/example-owner'
const LINKEDIN = 'https://www.linkedin.com/in/example-person'

// navigation.js reads import.meta.env at module scope, so every case stubs the env and
// re-imports the real components to exercise that read.
const loadSections = async () => {
  vi.resetModules()
  const [{ default: Hero }, { default: Footer }] = await Promise.all([
    import('../components/sections/Hero'),
    import('../components/layout/Footer'),
  ])
  return { Hero, Footer }
}

const stubSocialEnv = ({ github = '', linkedin = '' } = {}) => {
  vi.stubEnv('GITHUB_URL', github)
  vi.stubEnv('LINKEDIN_URL', linkedin)
}

const emptyHrefs = (container) =>
  [...container.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '')

describe('social links from env', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  // Breaks this test: navigation.js ignoring GITHUB_URL/LINKEDIN_URL, or Hero/Footer reading the
  // wrong env key — the link would point somewhere else or disappear.
  it('renders the configured env URLs in the hero and footer', async () => {
    stubSocialEnv({ github: GITHUB, linkedin: LINKEDIN })
    const { Hero, Footer } = await loadSections()

    // Both sections render into document.body, so scope every query to its own
    // container instead of the shared screen.
    const hero = within(render(<Hero darkMode />).container)
    expect(hero.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', LINKEDIN)
    expect(hero.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', GITHUB)

    const footer = within(render(<Footer darkMode />).container)
    expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', LINKEDIN)
    expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', GITHUB)
    expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('rel', 'noopener noreferrer')
  })

  // Breaks this test: dropping the `Boolean(url)` / `Boolean(href)` filters, so a
  // deployment without the env vars ships links that go nowhere.
  it('renders no social link and no empty href when the env is missing', async () => {
    stubSocialEnv()
    const { Hero, Footer } = await loadSections()

    const heroRender = render(<Hero darkMode />)
    const hero = within(heroRender.container)
    expect(hero.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument()
    expect(hero.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
    expect(emptyHrefs(heroRender.container)).toHaveLength(0)

    const footerRender = render(<Footer darkMode />)
    const footer = within(footerRender.container)
    expect(footer.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument()
    expect(footer.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
    expect(emptyHrefs(footerRender.container)).toHaveLength(0)
  })
})
