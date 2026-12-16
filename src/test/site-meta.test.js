import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { SITE_META } from '../config/profile.js'

const SITE = 'https://www.aayushguptadev.in'
const OG_IMAGE = `${SITE}/og-image.webp`

const read = (relativePath) =>
  readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8')

const metaContent = (html, attr, name) => {
  const pattern = new RegExp(`<meta ${attr}="${name}" content="([^"]+)"`)
  return html.match(pattern)?.[1]
}

describe('social preview metadata', () => {
  it('serves og:image as an absolute URL on the final domain', () => {
    const html = read('../../index.html')
    expect(metaContent(html, 'property', 'og:image')).toBe(OG_IMAGE)
  })

  it('serves twitter:image as an absolute URL on the final domain', () => {
    const html = read('../../index.html')
    expect(metaContent(html, 'name', 'twitter:image')).toBe(OG_IMAGE)
  })

  it('keeps SITE_META.ogImage in sync with the absolute URL', () => {
    expect(SITE_META.ogImage).toBe(OG_IMAGE)
  })
})

describe('sitemap freshness', () => {
  it('does not report a stale lastmod', () => {
    const xml = read('../../public/sitemap.xml')
    const lastmod = xml.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]
    expect(lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(lastmod).not.toBe('2026-08-26')
  })
})
