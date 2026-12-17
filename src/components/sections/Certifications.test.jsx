import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Certifications from './Certifications'
import { CERTIFICATIONS } from '../../config/certificationsdata.js'

describe('Certifications View All toggle', () => {
  it('shows the number of hidden certificates in the View All label', () => {
    render(<Certifications darkMode />)

    const remaining = CERTIFICATIONS.length - 3
    expect(screen.getByRole('button', { name: new RegExp(`View All \\(${remaining}\\)`) })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: `View All (${CERTIFICATIONS.length})` })).not.toBeInTheDocument()
  })

  it('sets aria-expanded on the toggle and updates it after a click', async () => {
    const user = userEvent.setup()
    render(<Certifications darkMode />)

    const toggle = screen.getByRole('button', { name: /View All/ })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)

    expect(screen.getByRole('button', { name: 'Show Less' })).toHaveAttribute('aria-expanded', 'true')
  })
})
