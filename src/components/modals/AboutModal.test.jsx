import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import AboutModal from './AboutModal'

const TAGLINE =
  'Building practical software through curiosity, code, and continuous learning.'

describe('AboutModal header', () => {
  it('puts the image and name/title in one row with the tagline below it on mobile only', () => {
    render(<AboutModal isOpen onClose={vi.fn()} darkMode />)

    const img = screen.getByRole('img', { name: /Portrait of Ayush Gupta/ })
    const name = screen.getByRole('heading', { level: 2, name: 'Ayush Gupta' })
    const title = screen.getAllByText('Web Developer')[0]
    const taglines = screen.getAllByText(TAGLINE)
    const mobileTagline = taglines.find((el) => el.classList.contains('sm:hidden'))
    const desktopTagline = taglines.find((el) => el.classList.contains('hidden'))

    const row = img.closest('.flex-row')
    expect(row).not.toBeNull()
    expect(row.contains(name)).toBe(true)
    expect(row.contains(title)).toBe(true)
    expect(row).toHaveClass('flex', 'flex-row', 'items-center', 'sm:items-start', 'text-left')
    expect(row).not.toHaveClass('flex-col')
    expect(row).not.toHaveClass('sm:flex-row')

    const textColumn = name.parentElement
    expect(textColumn).toHaveClass('items-start')
    expect(textColumn).not.toHaveClass('items-center')

    // Image comes before the name/title in the row
    expect(
      img.compareDocumentPosition(name) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()

    // Mobile tagline sits outside the row, directly below it
    expect(mobileTagline).toBeDefined()
    expect(row.contains(mobileTagline)).toBe(false)
    expect(mobileTagline.parentElement).toBe(row.parentElement)

    // Desktop tagline keeps its original place inside the right text column
    expect(desktopTagline).toBeDefined()
    expect(row.contains(desktopTagline)).toBe(true)
    expect(desktopTagline.parentElement).toBe(textColumn)
    expect(desktopTagline).toHaveClass('sm:block')
  })
})

describe('AboutModal resume download', () => {
  it('downloads the resume as ayush_gupta_resume.pdf', () => {
    render(<AboutModal isOpen onClose={vi.fn()} darkMode />)

    const download = screen.getByRole('link', { name: /download resume/i })
    expect(download.getAttribute('href')).toContain('ayush_gupta_resume.pdf')
    expect(download.getAttribute('download')).toBe('ayush_gupta_resume.pdf')
  })
})
