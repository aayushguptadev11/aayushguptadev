import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const PACKAGE_NAME = 'aayushguptadev'

const readJson = (relativePath) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8'))

describe('project name', () => {
  it('uses aayushguptadev as the package name in package.json', () => {
    expect(readJson('../../package.json').name).toBe(PACKAGE_NAME)
  })

  it('keeps the lockfile root name in sync with package.json', () => {
    const lock = readJson('../../package-lock.json')
    expect(lock.name).toBe(PACKAGE_NAME)
    expect(lock.packages[''].name).toBe(PACKAGE_NAME)
  })
})
