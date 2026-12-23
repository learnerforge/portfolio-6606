import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('the visual system uses monochrome design tokens', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8')
  for (const token of ['--paper: #FFFFFF', '--ink: #080808', '--muted: #555555', '--copper: #111111']) {
    assert.ok(css.includes(token), `missing monochrome token: ${token}`)
  }
  assert.doesNotMatch(css, /#9c451d|#7c3414|#f0e0cf/i, 'legacy chromatic accents must not return')
})

test('line art is SVG-based and resolves to a static reduced-motion state', async () => {
  const [component, css] = await Promise.all([
    readFile(new URL('../src/site/LineArt.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  ])
  assert.match(component, /export function HeroLineArt/)
  assert.match(component, /export function ArchitectureLineArt/)
  assert.match(component, /aria-hidden="true"/)
  assert.match(css, /\.hero-drawing \.drawing-route/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /stroke-dashoffset: 0/)
})
