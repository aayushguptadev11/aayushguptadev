import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const read = (relativePath) =>
  readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8')

describe('vercel.json routing', () => {
  it('does not rewrite unknown paths to index.html with HTTP 200', () => {
    const config = JSON.parse(read('../../vercel.json'))
    const rewrites = config.rewrites ?? []

    expect(rewrites.filter((rule) => rule.destination === '/index.html')).toEqual([])
  })

  it('keeps the CSP from allowing direct SheetDB or EmailJS browser calls', () => {
    const config = JSON.parse(read('../../vercel.json'))
    const csp = config.headers
      .flatMap((entry) => entry.headers)
      .find((header) => header.key === 'Content-Security-Policy')

    expect(csp).toBeDefined()
    expect(csp.value).not.toContain('sheetdb.io')
    expect(csp.value).not.toContain('api.emailjs.com')
    expect(csp.value).toContain("connect-src 'self'")
  })

  it('keeps the index.html meta CSP from allowing direct SheetDB or EmailJS calls', () => {
    const html = read('../../index.html')
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]

    expect(csp).toBeDefined()
    expect(csp).not.toContain('sheetdb.io')
    expect(csp).not.toContain('api.emailjs.com')
    expect(csp).toContain("connect-src 'self'")
  })
})
