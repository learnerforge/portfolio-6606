import { useEffect, useMemo, useRef, useState } from 'react'
import { nav, projects, site } from '../content/portfolio'
import { useShortcutLabel } from './hooks'
import { CloseIcon, SearchIcon, ArrowRight } from './icons'

const GROUPS = ['Sections', 'Case studies', 'Elsewhere', 'Actions']

function buildItems() {
  return [
    ...nav.map((item) => ({
      group: 'Sections',
      label: item.label,
      hint: `Jump to ${item.label.toLowerCase()}`,
      keywords: `section ${item.id}`,
      run: () => {
        window.location.hash = `#${item.id}`
      },
    })),
    ...projects.map((project) => ({
      group: 'Case studies',
      label: project.title,
      hint: project.tagline,
      keywords: `${project.stack.join(' ')} ${project.listNote}`,
      run: () => {
        window.location.hash = `#case-${project.id}`
      },
    })),
    {
      group: 'Elsewhere',
      label: `github/${site.links.githubHandle}`,
      hint: 'Repositories and open-source work',
      keywords: 'code source git',
      run: () => window.open(site.links.github, '_blank', 'noopener,noreferrer'),
    },
    {
      group: 'Elsewhere',
      label: 'LinkedIn',
      hint: 'Work history and contact',
      keywords: 'professional profile',
      run: () => window.open(site.links.linkedin, '_blank', 'noopener,noreferrer'),
    },
    ...site.elsewhere.map((link) => ({
      group: 'Elsewhere',
      label: link.label,
      hint: 'Coding profile',
      keywords: 'practice problems competitive programming',
      run: () => window.open(link.href, '_blank', 'noopener,noreferrer'),
    })),
    {
      group: 'Actions',
      label: 'Email Ganesh',
      hint: site.email,
      keywords: 'contact hire mail message',
      run: () => {
        window.location.href = `mailto:${site.email}`
      },
    },
    {
      group: 'Actions',
      label: 'Back to top',
      hint: 'Return to the introduction',
      keywords: 'home start',
      run: () => {
        window.location.hash = '#home'
      },
    },
  ]
}

function score(item, query) {
  if (!query) return 1
  const label = item.label.toLowerCase()
  const haystack = `${label} ${item.hint} ${item.keywords}`.toLowerCase()
  if (label.startsWith(query)) return 3
  if (label.includes(query)) return 2
  return haystack.includes(query) ? 1 : 0
}

export function CommandPalette({ open, onClose }) {
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const shortcut = useShortcutLabel()

  const groups = useMemo(() => {
    const all = buildItems()
    const q = query.trim().toLowerCase()
    return GROUPS.map((group) => ({
      group,
      items: all
        .filter((item) => item.group === group)
        .map((item) => ({ item, rank: score(item, q) }))
        .filter((entry) => entry.rank > 0)
        .sort((a, b) => b.rank - a.rank)
        .map((entry) => entry.item),
    })).filter((section) => section.items.length)
  }, [query])

  const flat = useMemo(() => groups.flatMap((section) => section.items), [groups])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      setQuery('')
      setActive(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  useEffect(() => {
    const item = listRef.current?.querySelector('[data-active="true"]')
    item?.scrollIntoView({ block: 'nearest' })
  }, [active, query])

  const choose = (item) => {
    if (!item) return
    dialogRef.current?.close()
    item.run()
  }

  /* Keep Tab inside: input → close → empty-state actions. Options are reached
     with arrow keys through aria-activedescendant, not sequential focus. */
  const trapTab = (event) => {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusables = [
      ...dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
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

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || (event.key === 'n' && event.ctrlKey)) {
      event.preventDefault()
      setActive((current) => (current + 1) % Math.max(flat.length, 1))
    } else if (event.key === 'ArrowUp' || (event.key === 'p' && event.ctrlKey)) {
      event.preventDefault()
      setActive((current) => (current - 1 + Math.max(flat.length, 1)) % Math.max(flat.length, 1))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActive(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActive(Math.max(flat.length - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choose(flat[active])
    }
  }

  let cursor = -1

  return (
    <dialog
      className="palette"
      ref={dialogRef}
      aria-label="Search this site"
      onClose={onClose}
      onKeyDown={trapTab}
      onPointerDown={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
    >
      <div className="palette-box">
        <div className="palette-field">
          <SearchIcon size={18} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search work, sections, and links"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-describedby="palette-help"
            aria-autocomplete="list"
            aria-activedescendant={flat[active] ? `palette-option-${active}` : undefined}
            placeholder="Search work, sections, links…"
            autoComplete="off"
            spellCheck="false"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <kbd>esc</kbd>
          <button
            className="palette-close"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close search"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div
          className="palette-results"
          id="palette-results"
          role="listbox"
          ref={listRef}
          tabIndex={-1}
        >
          {groups.map((section) => (
            <div className="palette-group" key={section.group}>
              <p className="meta" aria-hidden="true">
                {section.group}
              </p>
              {section.items.map((item) => {
                cursor += 1
                const index = cursor
                return (
                  <button
                    key={`${section.group}-${item.label}`}
                    id={`palette-option-${index}`}
                    type="button"
                    role="option"
                    aria-selected={index === active}
                    tabIndex={-1}
                    data-active={index === active ? 'true' : 'false'}
                    className="palette-option"
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(item)}
                  >
                    <span className="palette-copy">
                      <span className="palette-label">{item.label}</span>
                      <span className="palette-hint">{item.hint}</span>
                    </span>
                    {index === active ? <ArrowRight size={16} /> : null}
                  </button>
                )
              })}
            </div>
          ))}
        </div>

        {!flat.length ? (
          <p className="palette-empty">
            Nothing matches “{query}”. Try <button type="button" onClick={() => setQuery('roadmap')}>roadmap</button>,{' '}
            <button type="button" onClick={() => setQuery('email')}>email</button>, or{' '}
            <button type="button" onClick={() => setQuery('')}>clear the search</button>.
          </p>
        ) : null}

        <div className="palette-foot" id="palette-help">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>{shortcut}</kbd> anywhere
          </span>
        </div>
      </div>
    </dialog>
  )
}
