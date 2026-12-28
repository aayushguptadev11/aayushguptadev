import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ResumeModal from './ResumeModal'

describe('ResumeModal', () => {
  it('shows the resume preview image inside a scrollable body', () => {
    render(<ResumeModal isOpen onClose={() => {}} darkMode />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')

    expect(dialog.querySelector('iframe')).toBeNull()

    const img = dialog.querySelector('img')
    expect(img).not.toBeNull()
    expect(img.getAttribute('src')).toContain('ayush_gupta_preview.webp')
    expect(img.getAttribute('alt')).toMatch(/resume/i)
    expect(img.parentElement).toHaveClass('sm:overflow-y-auto')

    // The preview is an image, not a PDF viewer URL
    expect([...dialog.querySelectorAll('[src]')].some((el) => el.getAttribute('src').includes('toolbar=0'))).toBe(false)
  })

  it('offers a download link left of the close button', () => {
    render(<ResumeModal isOpen onClose={() => {}} darkMode />)

    const dialog = screen.getByRole('dialog')
    const download = dialog.querySelector('a[download]')
    expect(download).not.toBeNull()
    expect(download.getAttribute('href')).toContain('ayush_gupta_resume.pdf')
    expect(download.getAttribute('download')).toBe('ayush_gupta_resume.pdf')
    expect(download.textContent).toMatch(/download/i)

    const close = screen.getByRole('button', { name: /close/i })
    const headerButtons = download.parentElement
    expect(headerButtons.contains(close)).toBe(true)
    // Download comes before close in the DOM, so it renders on its left
    expect(
      download.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('calls onClose from the close button and Escape', async () => {
    const onClose = vi.fn()
    render(<ResumeModal isOpen onClose={onClose} darkMode />)

    const dialog = screen.getByRole('dialog')
    fireEvent.click(within(dialog).getByRole('button', { name: /close/i }))
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.keyDown(document, { key: 'Escape' })
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(2))
  })

  it('renders nothing when closed', () => {
    render(<ResumeModal isOpen={false} onClose={() => {}} darkMode />)
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
