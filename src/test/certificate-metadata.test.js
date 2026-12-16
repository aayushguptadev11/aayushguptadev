import { describe, it, expect } from 'vitest'
import { CERTIFICATIONS } from '../config/certificationsdata.js'
import { ABOUT_MODAL_DATA } from '../config/aboutdata.js'

// Hand-copied from the five scans in src/assets/certificates (do not import
// the images or derive from certificationsdata.js — the point is to catch drift there).
const SCANS = {
  1: { title: 'Full Stack Web Development', issuer: 'Starverse Academy', date: '13 SEP 2024' },
  2: { title: 'Python Development', issuer: 'Starverse Academy', date: '14 SEP 2023' },
  3: { title: 'MERN Stack Development', issuer: 'Starverse Academy', date: '07 JAN 2024' },
  4: { title: 'React Development', issuer: 'Starverse Academy', date: '11 MAR 2026' },
  5: { title: 'Django Development', issuer: 'Starverse Academy', date: '07 DEC 2023' },
}

describe('certificate card metadata', () => {
  it('labels every certificate card with the title, issuer and date printed on its scan', () => {
    for (const cert of CERTIFICATIONS) {
      expect({ title: cert.title, issuer: cert.issuer, date: cert.date }).toEqual(SCANS[cert.id])
    }
    expect(CERTIFICATIONS).toHaveLength(Object.keys(SCANS).length)
  })

  it('keeps the About modal certificate list in sync with the cards', () => {
    expect(ABOUT_MODAL_DATA.certifications).toEqual(CERTIFICATIONS.map((cert) => cert.title))
  })
})
