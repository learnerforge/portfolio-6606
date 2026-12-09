import { projects, site } from '../content/portfolio'
import { ArrowUp, ArrowUpRight } from './icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer reveal">
      <div className="page footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              {site.monogram}
            </span>
            <span className="brand-name">{site.name}</span>
          </a>
          <p>
            {site.role} in {site.location}. Building AI products and the systems that keep them running.
          </p>
        </div>

        <nav className="footer-col" aria-label="Case studies">
          <p className="meta">Work</p>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <a href={`#case-${project.id}`}>{project.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <p className="meta">Elsewhere</p>
          <ul>
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer noopener">
                GitHub <ArrowUpRight size={13} />
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </li>
            {site.elsewhere.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer noopener">
                  {link.label} <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="meta">This site</p>
          <ul>
            <li>
              <a href="https://github.com/learnerforge/portfolio-6606" target="_blank" rel="noreferrer noopener">
                Source <ArrowUpRight size={13} />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>Email</a>
            </li>
            <li>
              <a className="footer-top" href="#home">
                Back to top <ArrowUp size={13} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="page footer-bottom">
        <p>
          © {year} {site.name}
        </p>
        <p>Set in Fraunces, Geist, and Geist Mono.</p>
        <p>Built {__BUILD_DATE__}</p>
        <p>No cookies, no analytics, no tracking.</p>
      </div>
    </footer>
  )
}
