import { useCallback, useEffect, useRef, useState } from 'react'

/** Which section is under the reading line. One observer, no scroll handler. */
export function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const visible = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top)
          else visible.delete(entry.target.id)
        }
        const next = ids.find((id) => visible.has(id))
        if (next) setActive(next)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    sections.forEach((section) => io.observe(section))
    return () => io.disconnect()
  }, [ids])

  return active
}

/** Local time in a fixed zone, refreshed on the minute. */
export function useClock(timeZone) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = () => {
      const now = new Date()
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone,
        }).format(now)
      )
      return now
    }
    format()
    const id = setInterval(format, 30_000)
    return () => clearInterval(id)
  }, [timeZone])

  return time
}

/** Clipboard with a real success/failure state and a timeout that cleans up. */
export function useCopy() {
  const [state, setState] = useState('idle')
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(async (text) => {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    timer.current = setTimeout(() => setState('idle'), 2600)
  }, [])

  return [state, copy]
}

/** Mac shows ⌘, everywhere else shows Ctrl. Resolved after mount only. */
export function useShortcutLabel() {
  const [label, setLabel] = useState('Ctrl K')

  useEffect(() => {
    const isMac = /mac|iphone|ipad/i.test(navigator.userAgent)
    setLabel(isMac ? '⌘ K' : 'Ctrl K')
  }, [])

  return label
}
