import test from 'node:test'
import assert from 'node:assert/strict'
import { about, approach, contact, hero, nav, projects, site } from '../src/content/portfolio.js'

const unique = (values, label) => {
  assert.equal(new Set(values).size, values.length, `${label} must be unique`)
}

test('portfolio identity and contact details are internally consistent', () => {
  assert.ok(site.name.trim())
  assert.match(site.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  assert.equal(contact.actions.email, site.email)
  assert.ok(site.location.trim())
  assert.ok(site.role.trim())
})

test('navigation identifiers are unique and map to real page sections', () => {
  unique(nav.map((item) => item.id), 'navigation IDs')
  for (const item of nav) {
    assert.match(item.id, /^[a-z0-9-]+$/)
    assert.ok(item.label.trim())
  }
  assert.deepEqual(nav.map((item) => item.id), ['work', 'approach', 'about', 'contact'])
})

test('projects have unique, deep-link-safe identities and complete case-study data', () => {
  unique(projects.map((project) => project.id), 'project IDs')
  unique(projects.map((project) => project.index), 'project indexes')

  for (const project of projects) {
    assert.match(project.id, /^[a-z0-9-]+$/, `invalid project ID: ${project.id}`)
    for (const field of ['title', 'tagline', 'listNote', 'status', 'context', 'role']) {
      assert.equal(typeof project[field], 'string', `${project.id}: ${field} must be a string`)
      assert.ok(project[field].trim(), `${project.id}: ${field} must not be empty`)
    }

    assert.ok(Array.isArray(project.stack) && project.stack.length > 0, `${project.id}: stack is required`)
    assert.ok(Array.isArray(project.built) && project.built.length > 0, `${project.id}: build details are required`)
    assert.ok(Array.isArray(project.outcomes) && project.outcomes.length > 0, `${project.id}: outcomes are required`)
    assert.ok(Array.isArray(project.architecture) && project.architecture.length > 0, `${project.id}: architecture is required`)
    assert.ok(project.decision?.title?.trim(), `${project.id}: decision title is required`)
    assert.ok(project.decision?.body?.trim(), `${project.id}: decision explanation is required`)

    const repoUrl = new URL(project.repo)
    assert.equal(repoUrl.protocol, 'https:', `${project.id}: repository link must use HTTPS`)
    assert.equal(repoUrl.hostname, 'github.com', `${project.id}: repository link must target GitHub`)

    for (const outcome of project.outcomes) {
      assert.ok(String(outcome.value).trim(), `${project.id}: outcome value is required`)
      assert.ok(outcome.label.trim(), `${project.id}: outcome label is required`)
    }
    for (const layer of project.architecture) {
      assert.ok(layer.label.trim(), `${project.id}: architecture label is required`)
      assert.ok(layer.tech.trim(), `${project.id}: architecture technology is required`)
    }
  }
})

test('hero case-study figures resolve to existing projects', () => {
  assert.equal(hero.headline.length, 2)
  assert.ok(hero.intro.trim())
  for (const figure of hero.figures) {
    const match = figure.href.match(/^#case-([a-z0-9-]+)$/)
    assert.ok(match, `figure link must be a case-study hash: ${figure.href}`)
    assert.ok(projects.some((project) => project.id === match[1]), `missing project for ${figure.href}`)
    assert.ok(String(figure.value).trim())
    assert.ok(figure.label.trim())
  }
})

test('about, approach, and contact sections contain renderable content', () => {
  assert.ok(about.paragraphs.length > 0)
  assert.ok(about.capabilities.length > 0)
  for (const group of about.capabilities) {
    assert.ok(group.area.trim())
    assert.ok(group.items.length > 0)
  }
  unique(approach.map((item) => item.choice), 'approach choices')
  for (const item of approach) {
    assert.ok(item.over.trim())
    assert.ok(item.why.trim())
  }
  assert.ok(contact.heading.trim())
  assert.ok(contact.body.trim())
  assert.ok(contact.actions.subject.trim())
})

test('all external profile links are valid HTTPS URLs', () => {
  const links = [
    site.links.github,
    site.links.linkedin,
    ...site.elsewhere.map((item) => item.href),
  ]
  for (const href of links) {
    const url = new URL(href)
    assert.equal(url.protocol, 'https:', `external profile link must use HTTPS: ${href}`)
  }
})
