import { useEffect, useRef, useState } from 'react'
import { site, nav } from '../content/portfolio'
import { useScrollSpy, useShortcutLabel } from './hooks'
import { CloseIcon, MenuIcon, SearchIcon } from './icons'

/* Defined once: a fresh array each render would rebuild the IntersectionObserver. */
const SPY_IDS = ['home', ...nav.map((item) => item.id)]

export function Nav({ onSearch }) {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SPY_IDS)
  const shortcut = useShortcutLabel()
  const panelRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (event) => {
      if (!panelRef.current?.contains(event.target) && !buttonRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    panelRef.current?.querySelector('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header className="nav enter-fade" style={{ '--enter-delay': '20ms' }}>
      <div className="page nav-inner">
        <a className="brand enter-right" style={{ '--enter-delay': '40ms' }} href="#home">
          <span className="brand-mark" aria-hidden="true">
            {site.monogram}
          </span>
          <span className="brand-name">{site.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {nav.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              className="enter-right"
              style={{ '--enter-delay': `${80 + index * 40}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-tools">
          <div className="search-control enter-left" style={{ '--enter-delay': '200ms' }}>
            <button
              className="search-trigger"
              type="button"
              onClick={onSearch}
              aria-label="Search this site"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <SearchIcon />
              <span className="search-trigger-label" aria-hidden="true">
                Search
              </span>
            </button>
            <kbd className="search-kbd" aria-hidden="true">
              {shortcut}
            </kbd>
          </div>
          <a className="nav-email enter-left" style={{ '--enter-delay': '240ms' }} href={`mailto:${site.email}`}>
            Email
          </a>
          <button
            ref={buttonRef}
            className="menu-trigger enter-left"
            style={{ '--enter-delay': '280ms' }}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="site-menu" id="site-menu" ref={panelRef}>
          <nav className="page" aria-label="Mobile">
            {nav.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className="enter-right" style={{ '--enter-delay': `${60 + index * 40}ms` }}>
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`} onClick={() => setOpen(false)} className="enter-right" style={{ '--enter-delay': '280ms' }}>
              <span aria-hidden="true">05</span>
              Email
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
