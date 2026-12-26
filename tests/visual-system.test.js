import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('the visual system uses monochrome design tokens', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8')
  for (const token of ['--paper: #FFFFFF', '--ink: #080808', '--muted: #555555', '--ink-action: #111111', '--ink-action-hover: #000000', '--surface-hover: #EEEEEE']) {
    assert.ok(css.includes(token), `missing monochrome token: ${token}`)
  }
  assert.doesNotMatch(css, /--copper|#9c451d|#7c3414|#f0e0cf/i, 'legacy accent naming and chromatic values must not return')
  const [notFound, favicon, html] = await Promise.all([
    readFile(new URL('../public/404.html', import.meta.url), 'utf8'),
    readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8'),
    readFile(new URL('../index.html', import.meta.url), 'utf8'),
  ])
  for (const source of [notFound, favicon, html]) {
    assert.doesNotMatch(source, /#9c451d|#7c3414|#f4efe3|#191712/i, 'static fallback assets must match the monochrome system')
  }
})

test('line art is SVG-based and resolves to a static reduced-motion state', async () => {
  const [component, css] = await Promise.all([
    readFile(new URL('../src/site/LineArt.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  ])
  assert.match(component, /export function HeroLineArt/)
  assert.match(component, /aria-hidden="true"/)
  assert.match(css, /\.hero-drawing \.drawing-route/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /stroke-dashoffset: 0/)
})

test('presenter motion system uses reusable SVG poses and an ornamental bot', async () => {
  const [presenter, app, css, diagram] = await Promise.all([
    readFile(new URL('../src/site/HumanPresenter.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/App.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
    readFile(new URL('../src/site/SystemDiagram.jsx', import.meta.url), 'utf8'),
  ])
  for (const pose of ['neutral', 'explain', 'frame', 'think']) assert.ok(presenter.includes(pose), `missing presenter pose: ${pose}`)
  assert.match(presenter, /export function PresenterMotionStudy/)
  assert.match(presenter, /export function SeatedCompanionBot/)
  assert.match(presenter, /aria-hidden="true"/)
  assert.match(app, /<PresenterMotionStudy\s*\/>/)
  assert.match(diagram, /export function SystemDiagram/)
  assert.match(diagram, /createLinearArchitectureGraph/)
  assert.match(css, /\.presenter-pose--one/)
  assert.match(css, /\.companion-bot/)
  assert.match(css, /prefers-reduced-motion: reduce/)
  assert.match(css, /\.presenter-pose--one\s*\{\s*opacity:\s*1/)
})


test('presenter poses use anatomy landmarks and finite scroll-driven states', async () => {
  const [presenter, css] = await Promise.all([
    readFile(new URL('../src/site/HumanPresenter.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  ])
  for (const landmark of ['leftArm', 'rightArm', 'leftLeg', 'rightLeg', 'leftHand', 'rightHand']) {
    assert.ok(presenter.includes(landmark), `missing pose landmark: ${landmark}`)
  }
  assert.match(presenter, /viewBox="0 0 240 320"/)
  assert.match(presenter, /function NetworkPose/)
  assert.match(presenter, /presenter-pose--four/)
  assert.match(css, /@keyframes presenter-network/)
  assert.match(css, /animation-name: presenter-network/)
  assert.match(css, /animation-timeline: --presenter-stage/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /\.presenter-pose--one\s*\{\s*opacity:\s*1/)
})

test('architecture relationships have a semantic text equivalent and no duplicate legacy list', async () => {
  const [diagram, caseStudy, css] = await Promise.all([
    readFile(new URL('../src/site/SystemDiagram.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/site/CaseStudy.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  ])
  assert.match(diagram, /system-diagram-relations/)
  assert.match(diagram, /aria-hidden="true"/)
  assert.doesNotMatch(caseStudy, /className="architecture"/)
  assert.doesNotMatch(css, /\.architecture\s*\{/)
})


test('unused animation utilities are not shipped in the global stylesheet', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8')
  for (const selector of ['enter-scale', 'float-subtle', 'pulse-dot', 'reveal-scale', 'reveal-left']) {
    assert.doesNotMatch(css, new RegExp(`\\\\.${selector}\\\\s*\\\\{`), `unused selector remains: ${selector}`)
    assert.doesNotMatch(css, new RegExp(`@keyframes ${selector}\\\\b`), `unused keyframe remains: ${selector}`)
  }
})
