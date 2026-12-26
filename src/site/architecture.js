export function validateArchitectureGraph(graph) {
  const errors = []
  if (!graph || !Array.isArray(graph.nodes) || graph.nodes.length === 0) return { valid: false, errors: ['nodes must be a non-empty array'] }
  if (!Array.isArray(graph.edges)) return { valid: false, errors: ['edges must be an array'] }
  const ids = graph.nodes.map((node) => node.id)
  if (ids.some((id) => typeof id !== 'string' || !id.trim())) errors.push('every node needs a non-empty string id')
  if (new Set(ids).size !== ids.length) errors.push('node ids must be unique')
  const known = new Set(ids)
  for (const node of graph.nodes) {
    if (!node.label?.trim() || !node.tech?.trim()) errors.push(`node ${node.id} needs a label and tech description`)
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) errors.push(`node ${node.id} needs finite x/y coordinates`)
  }
  for (const edge of graph.edges) {
    if (!known.has(edge.from) || !known.has(edge.to)) errors.push(`edge ${edge.from} -> ${edge.to} references an unknown node`)
    if (edge.from === edge.to) errors.push(`self edge is not allowed for ${edge.from}`)
  }
  return { valid: errors.length === 0, errors }
}

export function createLinearArchitectureGraph(layers) {
  if (!Array.isArray(layers) || layers.length === 0) return { nodes: [], edges: [] }
  const width = 720, inset = 64, gap = layers.length > 1 ? (width - inset * 2) / (layers.length - 1) : 0
  const nodes = layers.map((layer, index) => ({ id: layer.id || `stage-${index + 1}`, label: layer.label, tech: layer.tech, x: inset + index * gap, y: 62 }))
  const edges = nodes.slice(1).map((node, index) => ({ from: nodes[index].id, to: node.id }))
  return { nodes, edges }
}