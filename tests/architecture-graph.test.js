import test from 'node:test'
import assert from 'node:assert/strict'
import { createLinearArchitectureGraph, validateArchitectureGraph } from '../src/site/architecture.js'
import { projects } from '../src/content/portfolio.js'

test('architecture graph validates the PathForge branching flow', () => {
  const project = projects.find((item) => item.id === 'pathforge-ai')
  const result = validateArchitectureGraph(project.architectureGraph)
  assert.equal(result.valid, true, result.errors.join('; '))
  assert.ok(project.architectureGraph.edges.some((edge) => edge.to === 'ai-services'))
  assert.ok(project.architectureGraph.edges.some((edge) => edge.to === 'reactflow'))
})

test('architecture graph rejects duplicate node IDs and unknown edge endpoints', () => {
  const graph = { nodes: [{ id: 'a', label: 'A', tech: 'one', x: 10, y: 10 }, { id: 'a', label: 'B', tech: 'two', x: 20, y: 20 }], edges: [{ from: 'a', to: 'missing' }] }
  const result = validateArchitectureGraph(graph)
  assert.equal(result.valid, false)
  assert.ok(result.errors.some((error) => error.includes('unique')))
  assert.ok(result.errors.some((error) => error.includes('unknown node')))
})

test('legacy linear architecture data is converted into a connected graph', () => {
  const graph = createLinearArchitectureGraph([{ label: 'Client', tech: 'React' }, { label: 'API', tech: 'FastAPI' }, { label: 'Data', tech: 'PostgreSQL' }])
  assert.equal(graph.nodes.length, 3)
  assert.equal(graph.edges.length, 2)
  assert.deepEqual(graph.edges[0], { from: 'stage-1', to: 'stage-2' })
  assert.equal(validateArchitectureGraph(graph).valid, true)
})

test('every project has a valid visual graph or a valid linear fallback', () => {
  for (const project of projects) {
    const graph = project.architectureGraph ?? createLinearArchitectureGraph(project.architecture)
    const result = validateArchitectureGraph(graph)
    assert.equal(result.valid, true, `${project.id}: ${result.errors.join('; ')}`)
  }
})
