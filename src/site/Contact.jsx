import { contact, site } from '../content/portfolio'
import { useCopy } from './hooks'
import { ArrowUpRight, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon } from './icons'
import { Eyebrow } from './ui'

export function Contact() {
  const [copyState, copy] = useCopy()
  const mailto = `mailto:${contact.actions.email}?subject=${encodeURIComponent(contact.actions.subject)}`
  const copyLabel =
    copyState === 'copied' ? 'Address copied' : `Copy address ${contact.actions.email}`
  const copyStatus =
    {
      copied: 'Address copied to the clipboard.',
      failed: 'The clipboard is blocked in this browser. Select the address and copy it manually.',
    }[copyState] ?? ''

  return (
    <section className="section section--contact" id="contact" aria-labelledby="contact-title">
      <div className="page contact-grid">
        <div className="contact-intro">
          <Eyebrow index="04">Contact</Eyebrow>
          <h2 className="contact-title" id="contact-title">
            {contact.heading}
          </h2>
        </div>

        <div className="contact-copy">
          <p>{contact.body}</p>

          <p className="contact-availability">
            <span aria-hidden="true" />
            {site.availability}
          </p>

          <div className="email-row">
            <a className="email-link" href={mailto}>
              {contact.actions.email}
              <ArrowUpRight size={18} />
            </a>
            <button
              className="copy-button"
              type="button"
              onClick={() => copy(contact.actions.email)}
              aria-label={copyLabel}
            >
              {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
              {copyState === 'copied' ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="copy-status" role="status" aria-live="polite">
            {copyStatus}
          </p>

          <ul className="contact-links">
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer noopener">
                <GitHubIcon size={16} />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener">
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
