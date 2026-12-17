import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from '../components/layout/Footer'

describe('Footer layout', () => {
  it('splits into four columns on desktop: brand, two quick link columns of four, and contact', () => {
    render(<Footer darkMode />)

    // Get grid by class selector (stable classes)
    const grid = document.querySelector('.grid.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-4')
    const columns = [...grid.children]

    // Column 1: Brand
    const brandColumn = columns[0]
    expect(brandColumn).toContainElement(screen.getByRole('heading', { level: 3 }))

    // Column 2: First Quick Links
    const quickLinksCol2 = columns[1]
    const heading2 = quickLinksCol2.querySelector('h4')
    expect(heading2).not.toHaveClass('invisible')
    expect(heading2).toHaveTextContent('Quick Links')
    const links2 = [...quickLinksCol2.querySelectorAll('a')]
    expect(links2).toHaveLength(4)
    expect([...links2].map((el) => el.textContent.trim())).toEqual([
      '›Home',
      '›About',
      '›Skills',
      '›Education',
    ])

    // Column 3: Second Quick Links (visible heading like column 2)
    const quickLinksCol3 = columns[2]
    const heading3 = quickLinksCol3.querySelector('h4')
    expect(heading3).not.toHaveClass('invisible')
    expect(heading3).toHaveTextContent('Quick Links')
    const links3 = [...quickLinksCol3.querySelectorAll('a')]
    expect(links3).toHaveLength(4)
    expect([...links3].map((el) => el.textContent.trim())).toEqual([
      '›Projects',
      '›Testimonials',
      '›Certifications',
      '›Contact',
    ])

    // Column 4: Get In Touch
    const contactCol = columns[3]
    expect(contactCol).toContainElement(screen.getByRole('heading', { name: 'Get In Touch' }))
  })
})
