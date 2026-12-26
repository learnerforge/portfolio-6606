import { createLinearArchitectureGraph, validateArchitectureGraph } from './architecture'

function edgePath(from, to) {
  const middleX = (from.x + to.x) / 2
  return `M ${from.x} ${from.y} C ${middleX} ${from.y}, ${middleX} ${to.y}, ${to.x} ${to.y}`
}

/**
 * One source of truth for the visual and textual architecture representation.
 * Invalid graphs fail closed rather than rendering misleading connections.
 */
export function SystemDiagram({ layers = [], graph, title = 'System flow' }) {
  const candidate = graph ?? createLinearArchitectureGraph(layers)
  const validation = validateArchitectureGraph(candidate)
  if (!validation.valid) return null

  const nodes = candidate.nodes
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const minX = Math.min(0, ...nodes.map((node) => node.x - 48))
  const maxX = Math.max(720, ...nodes.map((node) => node.x + 48))
  const minY = Math.min(0, ...nodes.map((node) => node.y - 34))
  const maxY = Math.max(140, ...nodes.map((node) => node.y + 42))
  const width = maxX - minX
  const height = maxY - minY

  return (
    <div className="system-diagram">
      <svg
        className="system-diagram-art"
        viewBox={`${minX} ${minY} ${width} ${height}`}
        role="presentation"
        aria-hidden="true"
        focusable="false"
      >
        <g className="system-diagram-edges" aria-hidden="true">
          {candidate.edges.map((edge) => (
            <path key={`${edge.from}-${edge.to}`} d={edgePath(byId.get(edge.from), byId.get(edge.to))} />
          ))}
        </g>
        <g className="system-diagram-nodes">
          {nodes.map((node) => (
            <g key={node.id} className="system-diagram-node">
              <circle cx={node.x} cy={node.y} r="5" />
              <text x={node.x} y={node.y + 24} textAnchor="middle">{node.label}</text>
            </g>
          ))}
        </g>
      </svg>
      <ol className="system-diagram-list" aria-label={`${title} steps`}>
        {nodes.map((node, index) => (
          <li key={node.id}>
            <span className="system-diagram-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="system-diagram-label">{node.label}</span>
            <span className="system-diagram-tech">{node.tech}</span>
          </li>
        ))}
      </ol>
      {candidate.edges.length > 0 ? (
        <ul className="system-diagram-relations" aria-label={`${title} connections`}>
          {candidate.edges.map((edge) => (
            <li key={`${edge.from}-${edge.to}`}>
              <span>{byId.get(edge.from).label}</span>
              <span aria-hidden="true">→</span>
              <span>{byId.get(edge.to).label}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
