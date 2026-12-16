import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ResumeModal from './ResumeModal'

describe('ResumeModal', () => {
  it('shows the resume PDF in a read-only viewer with a visible scrollbar', () => {
    render(<ResumeModal isOpen onClose={() => {}} darkMode />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')

    const frame = dialog.querySelector('iframe')
    expect(frame).not.toBeNull()
    expect(frame.getAttribute('title')).toMatch(/resume/i)
    expect(frame.getAttribute('src')).toContain('Resume.pdf')
    // The PDF toolbar is hidden so the visitor can only read it
    expect(frame.getAttribute('src')).toContain('toolbar=0')
    // Scrollbar must stay visible so users know there is more below
    expect(frame.getAttribute('src')).not.toContain('scrollbar=0')
  })

  it('offers a download link left of the close button', () => {
    render(<ResumeModal isOpen onClose={() => {}} darkMode />)

    const dialog = screen.getByRole('dialog')
    const download = dialog.querySelector('a[download]')
    expect(download).not.toBeNull()
    expect(download.getAttribute('href')).toContain('Resume.pdf')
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
