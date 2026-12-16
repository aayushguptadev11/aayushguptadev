import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from './About'

describe('About section shell', () => {
  it('uses the same padded content container as the other sections', () => {
    const { container } = render(<About darkMode />)
    const section = container.querySelector('#about')

    expect(section).not.toHaveClass('px-4')
    expect(section).not.toHaveClass('lg:px-8')

    const content = section.firstElementChild
    expect(content).toHaveClass('max-w-7xl', 'mx-auto', 'px-4', 'sm:px-6', 'lg:px-8')
  })

  it('left-aligns the bio text and stats on small screens', () => {
    const { container } = render(<About darkMode />)
    const article = container.querySelector('#about article')
    const statsRow = article.children[1]

    expect(article).toHaveClass('text-left')
    expect(article).not.toHaveClass('text-center')
    expect(statsRow).toHaveClass('justify-start')
    expect(statsRow).not.toHaveClass('justify-center')
  })

  it('uses the shared section heading scale and centre alignment', () => {
    render(<About darkMode />)
    const heading = screen.getByRole('heading', { level: 2 })

    expect(heading).toHaveTextContent('About Me')
    expect(heading).toHaveClass('text-3xl', 'sm:text-4xl')
    expect(heading).not.toHaveClass('lg:text-5xl')
    expect(heading.parentElement).toHaveClass('text-center')
  })
})
