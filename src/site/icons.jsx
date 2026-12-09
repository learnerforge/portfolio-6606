/* A deliberately small icon set. One stroke weight, one 24px box, currentColor.
   Anything more decorative than these has to earn its place. */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function ArrowUpRight({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function ArrowRight({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUp({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </svg>
  )
}

export function SearchIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function CopyIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="9" y="9" width="11" height="11" rx="1" />
      <path d="M15 5H5v10" />
    </svg>
  )
}

export function CheckIcon({ size = 16 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m4 12 5 5L20 6" />
    </svg>
  )
}

export function GitHubIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.44 20h-3.38v-6.06c0-1.53-.55-2.57-1.9-2.57-1.04 0-1.66.7-1.93 1.38-.1.24-.13.58-.13.92V20H9.72s.05-10.16 0-11.5h3.38v1.63c.45-.7 1.25-1.7 3.05-1.7 2.23 0 3.9 1.46 3.9 4.59V20Z" />
    </svg>
  )
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}
