import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Projects from './Projects'
import { PROJECTS, PROJECTS_SECTION } from '../../config/projectdata.js'

describe('Projects filter', () => {
  it('keeps only matching cards in the DOM immediately after changing the filter', async () => {
    const user = userEvent.setup()
    render(<Projects darkMode />)

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)

    await user.click(screen.getByRole('button', { name: 'Frontend' }))

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1)
    expect(screen.queryByText(/HG Blogs/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Star Test System/)).not.toBeInTheDocument()
  })

  it('uses a fixed-height certificate-style preview with accent bar and view hints', () => {
    const { container } = render(<Projects darkMode />)
    const card = screen.getAllByRole('heading', { level: 3 })[0].closest('.group')
    const previewButton = card.querySelector('button')
    const viewHints = screen.getAllByText(PROJECTS_SECTION.viewProject)
    const desktopHint = viewHints.find((el) => el.closest('.hidden'))
    const mobileHint = viewHints.find((el) => !el.closest('.hidden'))

    expect(card).toHaveClass('rounded-2xl', 'overflow-hidden')
    expect(previewButton).toHaveClass('h-44', 'sm:h-48', 'lg:h-52', 'overflow-hidden')
    expect(previewButton.querySelector('img')).toHaveClass('group-hover:scale-110')
    expect(previewButton.querySelector('.h-1.bg-linear-to-r')).not.toBeNull()
    expect(mobileHint).toBeTruthy()
    expect(mobileHint.closest('.sm\\:hidden')).not.toBeNull()
    expect(desktopHint.closest('.sm\\:flex')).toHaveClass(
      'opacity-0',
      'group-hover:opacity-100',
      'group-focus-within:opacity-100',
    )
    expect(container.querySelectorAll('.group')).toHaveLength(3)
  })

  it('shows title, a two-line description, and tags with even spacing', () => {
    render(<Projects darkMode />)
    const title = screen.getAllByRole('heading', { level: 3 })[0]
    const card = title.closest('.group')
    const desc = screen.getByText(PROJECTS[0].desc)
    const tags = desc.nextElementSibling

    expect(card).toHaveTextContent(PROJECTS[0].title)
    expect(desc).toHaveClass('line-clamp-2', 'min-h-[2lh]')
    PROJECTS[0].tags.forEach((tag) => {
      expect(card).toHaveTextContent(tag)
    })
    expect(title).toHaveClass('mb-1')
    expect(title).not.toHaveClass('min-h-[2lh]')
    expect(desc).toHaveClass('mb-3')
    expect(tags).toHaveClass('mb-4')
  })

  it('animates only the card image on hover, not the whole card', () => {
    render(<Projects darkMode />)
    const title = screen.getAllByRole('heading', { level: 3 })[0]
    const card = title.closest('.group')
    const image = card.querySelector('img')

    expect(card.className).not.toMatch(/hover:-translate-y|hover:border-|hover:shadow-/)
    expect(image).toHaveClass('group-hover:scale-110')
    expect(card.querySelector('[aria-hidden="true"][style]')).toBeNull()
  })
})
