import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'
import Testimonials from '../components/sections/Testimonials'
import Certifications from '../components/sections/Certifications'
import Contact from '../components/sections/Contact'

const SECTIONS = [
  ['about', About],
  ['skills', Skills],
  ['experience', Experience],
  ['projects', Projects],
  ['testimonials', Testimonials],
  ['certifications', Certifications],
  ['contact', Contact],
]

describe('AOS entrance delays', () => {
  // Delay stacks on top of the animation, and AOS starts it as each element
  // scrolls in, so the longest delay decides when a jump finishes settling.
  it.each(SECTIONS)('%s never delays an element more than 100 ms', (_, Section) => {
    const { container } = render(<Section darkMode />)
    const delays = [...container.querySelectorAll('[data-aos-delay]')].map((el) =>
      Number(el.getAttribute('data-aos-delay')),
    )

    expect(delays.filter((delay) => delay > 100)).toEqual([])
  })
})
