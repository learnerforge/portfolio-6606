import { about, site } from '../content/portfolio'
import { SectionHead } from './ui'

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="page">
        <SectionHead
          index="03"
          label="About"
          id="about-title"
          title="I would rather ship one thing that runs."
        />

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'about-lead reveal' : 'reveal'}>
                {paragraph}
              </p>
            ))}
            <p className="about-note reveal">{about.aside.note}</p>
          </div>

          <aside className="about-aside enter-left" style={{ '--enter-delay': '200ms' }} aria-label="Background">
            <div className="aside-block">
              <p className="meta">Currently</p>
              <p className="aside-strong">
                {site.current.role}, {site.current.company}
              </p>
              <p className="aside-body">{site.current.period}</p>
            </div>

            <div className="aside-block">
              <p className="meta">Education</p>
              <p className="aside-strong">{about.education.degree}</p>
              <p className="aside-body">{about.education.institution}</p>
              <p className="aside-body">{about.education.period}</p>
            </div>

            <div className="aside-block">
              <p className="meta">Certifications</p>
              <ul className="aside-list">
                {about.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="capabilities">
          <h3 className="capabilities-title reveal-right">Capabilities</h3>
          <dl className="capability-grid reveal-stagger">
            {about.capabilities.map((group) => (
              <div key={group.area} className="reveal">
                <dt>{group.area}</dt>
                <dd>{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
