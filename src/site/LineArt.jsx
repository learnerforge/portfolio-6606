import { useEffect, useRef, useState } from 'react'

/** Decorative system map; SVG-only, scalable, and outside the reading order. */
export function HeroLineArt() {
  return (
    <div className="hero-drawing" aria-hidden="true">
      <svg viewBox="0 0 1200 132" role="presentation" focusable="false">
        <path className="drawing-grid" d="M0 16H1200M0 116H1200M120 0V132M360 0V132M600 0V132M840 0V132M1080 0V132" />
        <path className="drawing-crosshair" d="M0 66h18m-9-9v18M1182 66h18m-9-9v18" />
        <path className="drawing-route" pathLength="1" d="M0 66H145C190 66 190 28 235 28H390C430 28 430 100 475 100H725C770 100 770 36 815 36H965C1010 36 1010 66 1055 66H1200" />
        <path className="drawing-route drawing-route--secondary" pathLength="1" d="M120 116V92C120 74 138 66 156 66M360 16V28M600 100V116M840 16V36M1080 66V116" />
        <circle className="drawing-node" cx="235" cy="28" r="5" />
        <circle className="drawing-node" cx="475" cy="100" r="5" />
        <circle className="drawing-node" cx="600" cy="100" r="5" />
        <circle className="drawing-node" cx="815" cy="36" r="5" />
        <circle className="drawing-node" cx="1055" cy="66" r="5" />
      </svg>
    </div>
  )
}
