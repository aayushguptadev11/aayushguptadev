import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Plain path join: `new URL('../index.css', …)` would be rewritten by Vite's CSS
// handling and no longer resolve to the file on disk.
const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../index.css'), 'utf8')

describe('reduced motion', () => {
  // AOS is initialised with `disable: prefersReducedMotion`, so elements keep the
  // `opacity: 0` that aos.css applies and never receive `.aos-animate`. Lazy
  // sections mount after init, so they stay invisible unless CSS forces them on.
  it('always shows AOS-managed content when animations are reduced', () => {
    const mediaStart = css.indexOf('@media (prefers-reduced-motion: reduce)')
    expect(mediaStart).toBeGreaterThan(-1)

    const block = css.slice(mediaStart, css.indexOf('\n}\n', mediaStart))
    const aosRule = block.indexOf('[data-aos]')
    expect(aosRule).toBeGreaterThan(-1)

    const rule = block.slice(aosRule, block.indexOf('}', aosRule))
    expect(rule).toMatch(/opacity:\s*1\s*!important/)
  })
})
