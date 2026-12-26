import { createLinearArchitectureGraph, validateArchitectureGraph } from './architecture'

function edgePath(from, to) {
  const midX = (from.x + to.x) / 2
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`
}

export function SystemDiagram({ layers = [], graph, title = 'System flow' }) {
  const candidate = graph || createLinearArchitectureGraph(layers)
  const validation = validateArchitectureGraph(candidate)
  if (!validation.valid) return null
  const nodes = candidate.nodes
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const width = Math.max(720, ...nodes.map((node) => node.x + 70))
  const height = Math.max(140, ...nodes.map((node) => node.y + 60))
  return <div className="system-diagram">
    <svg className="system-diagram-art" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title}>
      <g className="system-diagram-edges">{candidate.edges.map((edge) => <path key={`${edge.from}-${edge.to}`} d={edgePath(byId.get(edge.from), byId.get(edge.to))} />)}</g>
      <g className="system-diagram-nodes">{nodes.map((node, index) => <g key={node.id} className="system-diagram-node"><circle cx={node.x} cy={node.y} r={index === 0 || !candidate.edges.some((edge) => edge.to === node.id) ? 7 : 5} /><text x={node.x} y={node.y + 25} textAnchor="middle">{node.label}</text></g>)}</g>
    </svg>
    <ol className="system-diagram-list" aria-label={title}>{nodes.map((node, index) => <li key={node.id}><span className="system-diagram-index">{String(index + 1).padStart(2, '0')}</span><span className="system-diagram-label">{node.label}</span><span className="system-diagram-tech">{node.tech}</span></li>)}</ol>
  </div>
}