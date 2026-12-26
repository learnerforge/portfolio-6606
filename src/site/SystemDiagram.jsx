export function SystemDiagram({ layers = [], title = 'System flow' }) {
  if (!Array.isArray(layers) || layers.length === 0) return null
  const width = 720, height = 112, inset = 64
  const gap = layers.length > 1 ? (width - inset * 2) / (layers.length - 1) : 0
  const nodes = layers.map((layer, index) => ({ ...layer, x: inset + index * gap, y: 48, id: layer.id || `stage-${index + 1}` }))
  const route = nodes.map((node, index) => `${index ? 'L' : 'M'} ${node.x} ${node.y}`).join(' ')
  return <div className="system-diagram">
    <svg className="system-diagram-art" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title}>
      <path className="system-diagram-route" d={route} pathLength="1" />
      {nodes.map((node, index) => <g key={node.id} className="system-diagram-node"><circle cx={node.x} cy={node.y} r={index === 0 || index === nodes.length - 1 ? 7 : 5} /><path d={`M ${node.x} 58 V 69`} /><text x={node.x} y="87" textAnchor="middle">{String(index + 1).padStart(2, '0')}</text></g>)}
    </svg>
    <ol className="system-diagram-list" aria-label={title}>{nodes.map((node, index) => <li key={node.id}><span className="system-diagram-index">{String(index + 1).padStart(2, '0')}</span><span className="system-diagram-label">{node.label}</span><span className="system-diagram-tech">{node.tech}</span></li>)}</ol>
  </div>
}