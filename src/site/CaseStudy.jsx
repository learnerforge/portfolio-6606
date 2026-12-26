import { useEffect, useRef } from 'react'
import { useCopy } from './hooks'
import { ArrowRight, ArrowUpRight, CheckIcon, CloseIcon, CopyIcon, GitHubIcon } from './icons'
import { SystemDiagram } from './SystemDiagram'

export function CaseStudy({ project, next, onClose, onNext }) {
  const dialogRef = useRef(null)
  const [copyState, copy] = useCopy()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }
    if (!project && dialog.open) dialog.close()
  }, [project])

  useEffect(() => {
    if (project) dialogRef.current?.scrollTo({ top: 0 })
  }, [project?.id])

  /* Chromium leaves the dialog for one Tab stop when wrapping; close that gap
     explicitly. Escape, backdrop, and inert background remain native. */
  const trapTab = (event) => {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusables = [
      ...dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ),
    ].filter((el) => el.offsetParent !== null)
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      className="case-dialog"
      ref={dialogRef}
      aria-labelledby={project ? 'case-title' : undefined}
      onClose={onClose}
      onKeyDown={trapTab}
    >
      {project ? (
        <article className="case">
          <div className="case-bar">
            <p className="eyebrow">
              <span className="eyebrow-index">{project.index}</span>
              <span>Case study</span>
            </p>
            <div className="case-bar-actions">
              <button
                className="icon-button"
                type="button"
                onClick={() =>
                  copy(`${window.location.origin}${window.location.pathname}#case-${project.id}`)
                }
              >
                {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                <span>{copyState === 'copied' ? 'Link copied' : 'Copy link'}</span>
              </button>
              <button className="icon-button icon-button--close" type="button" onClick={onClose}>
                <CloseIcon />
                <span className="sr-only">Close case study</span>
              </button>
            </div>
          </div>

          <header className="case-head">
            <h2 id="case-title">{project.title}</h2>
            <p className="case-tagline">{project.tagline}</p>
            <div className="case-meta">
              <span>{project.status}</span>
              <span aria-hidden="true">/</span>
              <span>Role: {project.role}</span>
            </div>
          </header>

          <div className="case-body">
            <div className="case-col">
              <section className="case-section">
                <h3>Context</h3>
                <p>{project.context}</p>
              </section>

              <section className="case-section">
                <h3>What I built</h3>
                <ul className="case-list">
                  {project.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="case-section case-decision">
                <h3>Decision</h3>
                <h4>{project.decision.title}</h4>
                <p>{project.decision.body}</p>
              </section>
            </div>

            <div className="case-col">
              <section className="case-section">
                <h3>Outcome</h3>
                <dl className="case-outcomes">
                  {project.outcomes.map((outcome) => (
                    <div key={outcome.label}>
                      <dt>{outcome.label}</dt>
                      <dd>{outcome.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="case-section">
                <h3>Architecture</h3>
                <SystemDiagram key={project.id} layers={project.architecture} graph={project.architectureGraph} title={`${project.title} architecture flow`} />
                <ol className="architecture">
                  {project.architecture.map((layer, index) => (
                    <li key={layer.label}>
                      <span className="arch-step">{String(index + 1).padStart(2, '0')}</span>
                      <span className="arch-label">{layer.label}</span>
                      <span className="arch-tech">{layer.tech}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="case-section">
                <h3>Stack</h3>
                <ul className="tags">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <footer className="case-foot">
            <a className="button" href={project.repo} target="_blank" rel="noreferrer noopener">
              <GitHubIcon size={16} />
              Open the repository
              <ArrowUpRight size={16} />
            </a>
            {next ? (
              <button className="next-case" type="button" onClick={() => onNext(next.id)}>
                <span>
                  <span className="meta">Next case study</span>
                  {next.title}
                </span>
                <ArrowRight size={18} />
              </button>
            ) : null}
          </footer>
        </article>
      ) : null}
    </dialog>
  )
}
