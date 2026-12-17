import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import NotFound from './NotFound'

describe('NotFound page title', () => {
  it('sets its own page title on mount', () => {
    document.title = 'Ayush Gupta | Web Developer'

    render(<NotFound darkMode />)

    expect(document.title).toBe('Page not found | Ayush Gupta')
  })

  it('restores the previous page title on unmount', () => {
    document.title = 'Ayush Gupta | Web Developer'

    const { unmount } = render(<NotFound darkMode />)
    unmount()

    expect(document.title).toBe('Ayush Gupta | Web Developer')
  })
})
