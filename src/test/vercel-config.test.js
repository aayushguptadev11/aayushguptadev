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
})
