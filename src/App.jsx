import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from './content/portfolio'
import { About } from './site/About'
import { Approach } from './site/Approach'
import { CaseStudy } from './site/CaseStudy'
import { CommandPalette } from './site/CommandPalette'
import { Contact } from './site/Contact'
import { Footer } from './site/Footer'
import { Hero } from './site/Hero'
import { PresenterMotionStudy } from './site/HumanPresenter'
import { Nav } from './site/Nav'
import { Work } from './site/Work'

function caseFromHash() {
  const match = window.location.hash.match(/^#case-([a-z0-9-]+)$/i)
  return match ? match[1] : null
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [caseId, setCaseId] = useState(caseFromHash)
  const pushed = useRef(false)
  const wasOpen = useRef(Boolean(caseId))
  const initial = useRef(true)

  const project = projects.find((item) => item.id === caseId) ?? null
  const next = project ? projects[(projects.indexOf(project) + 1) % projects.length] : null

  /* The URL is part of the case study: every one is deep-linkable, and closing
     returns to the section the reader came from instead of dumping them on a
     blank history entry. */
  useEffect(() => {
    const target = caseId ? `#case-${caseId}` : ''
    const alreadyOpen = wasOpen.current
    const onInitialLoad = initial.current
    wasOpen.current = Boolean(caseId)
    initial.current = false

    if (caseId) {
      if (alreadyOpen) {
        window.history.replaceState({ caseId }, '', target)
      } else if (window.location.hash === target) {
        /* The browser already created this entry (anchor click or a hash the
           reader pasted). Only a first-load deep link has no entry to go back
           to; everything else closes with history.back(). */
        if (onInitialLoad) {
          window.history.replaceState({ caseId }, '', target)
        } else {
          pushed.current = true
        }
      } else {
        window.history.pushState({ caseId }, '', target)
        pushed.current = true
      }
      return
    }

    if (window.location.hash.startsWith('#case-')) {
      if (pushed.current) {
        pushed.current = false
        window.history.back()
      } else {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }
  }, [caseId])

  useEffect(() => {
    const onHash = () => setCaseId(caseFromHash())
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
    }
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      const command = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      if (command) {
        event.preventDefault()
        setPaletteOpen((value) => !value)
        return
      }
      const target = event.target
      const typing =
        target instanceof HTMLElement &&
        (target.closest('input, textarea, select, [contenteditable="true"]') !== null)
      const dialogOpen = document.querySelector('dialog[open]') !== null
      if (event.key === '/' && !typing && !dialogOpen && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeCase = useCallback(() => setCaseId(null), [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Nav onSearch={() => setPaletteOpen(true)} />

      <main id="main" tabIndex={-1}>
        <Hero />
        <PresenterMotionStudy />
        <Work />
        <Approach />
        <About />
        <Contact />
      </main>

      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <CaseStudy project={project} next={next} onClose={closeCase} onNext={setCaseId} />
    </>
  )
}
