import { approach } from '../content/portfolio'
import { SectionHead } from './ui'

export function Approach() {
  return (
    <section className="section section--tint" id="approach" aria-labelledby="approach-title">
      <div className="page">
        <SectionHead
          index="02"
          label="Approach"
          id="approach-title"
          title="What I chose, and what I turned down."
          lede="Tools are only interesting when you can say why you used them. These are the decisions behind this site. The same reasoning shows up in the case studies."
        />

        <dl className="decisions reveal-stagger">
          {approach.map((item) => (
            <div className="decision reveal" key={item.choice}>
              <dt>
                <span className="decision-choice">{item.choice}</span>
                <span className="decision-over">
                  <span className="meta">Instead of</span>
                  {item.over}
                </span>
              </dt>
              <dd>{item.why}</dd>
            </div>
          ))}
        </dl>

        <p className="approach-foot">
          The result is one HTML document, one stylesheet, and a small React bundle. No analytics, no
          cookie banner, no chat widget pretending to be me.
        </p>
      </div>
    </section>
  )
}
