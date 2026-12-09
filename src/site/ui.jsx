export function Eyebrow({ index, children, as: Tag = 'p' }) {
  return (
    <Tag className="eyebrow">
      {index ? <span className="eyebrow-index">{index}</span> : null}
      <span>{children}</span>
    </Tag>
  )
}

export function SectionHead({ index, label, title, lede, id }) {
  return (
    <header className="section-head">
      <Eyebrow index={index}>{label}</Eyebrow>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  )
}
