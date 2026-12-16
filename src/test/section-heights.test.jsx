import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'
import Testimonials from '../components/sections/Testimonials'
import Certifications from '../components/sections/Certifications'
import Contact from '../components/sections/Contact'
import SectionPlaceholder from '../components/layout/SectionPlaceholder'

const SECTIONS = [
  ['about', About],
  ['skills', Skills],
  ['experience', Experience],
  ['projects', Projects],
  ['testimonials', Testimonials],
  ['certifications', Certifications],
  ['contact', Contact],
]

describe('section height rhythm', () => {
  // Hero keeps the full-viewport treatment (see Hero.test.jsx); the rest of the
  // page sizes to its content so tall screens don't get large dead bands.
  it.each(SECTIONS)('%s sizes to its content instead of one viewport', (id, Section) => {
    const { container } = render(<Section darkMode />)
    expect(container.querySelector(`#${id}`)).not.toHaveClass('min-h-[100svh]')
  })

  it('does not reserve a full viewport while a lazy section is loading', () => {
    const { container } = render(<SectionPlaceholder id="skills" />)
    expect(container.firstElementChild).not.toHaveClass('min-h-[100svh]')
    expect(container.firstElementChild).toHaveClass('w-full')
  })
})
