import { projects } from '../content/portfolio'
import { ArrowUpRight } from './icons'
import { SectionHead } from './ui'

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="page">
        <SectionHead
          index="01"
          label="Selected work"
          id="work-title"
          title="Six builds, with the decisions that shaped them."
          lede="Each entry links to the source. The case studies cover the context, one decision that mattered, and what came out — including the parts that were not straightforward."
        />

        <ol className="work-list">
          {projects.map((project) => (
            <li key={project.id} className="reveal">
              <a className="work-row" href={`#case-${project.id}`}>
                <span className="work-index">{project.index}</span>
                <span className="work-title-wrap">
                  <span className="work-title">{project.title}</span>
                  <span className="work-tagline">{project.tagline}</span>
                </span>
                <span className="work-note">{project.listNote}</span>
                <span className="work-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </li>
          ))}
        </ol>

        <p className="work-foot">
          Every repository is public. If a claim here is not backed by one, it should not be here —{' '}
          <a href="#contact">tell me</a> and I will fix it.
        </p>
      </div>
    </section>
  )
}
