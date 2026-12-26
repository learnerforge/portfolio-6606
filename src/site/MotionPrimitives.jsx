import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return undefined }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } }, { threshold: options.threshold ?? 0.2, rootMargin: options.rootMargin ?? '0px 0px -8% 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])
  return [ref, visible]
}

export function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, visible] = useInView()
  return <Tag ref={ref} className={`motion-reveal${visible ? ' is-visible' : ''} ${className}`.trim()} {...props}>{children}</Tag>
}