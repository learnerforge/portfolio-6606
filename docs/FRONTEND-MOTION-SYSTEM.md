# Frontend motion and line-art system

## Visual contract

The portfolio uses a strict monochrome palette: white, black, and neutral greys only. Do not introduce chromatic accents, coloured gradients, tinted shadows, or coloured selection/focus states. Visual hierarchy comes from type scale, whitespace, line weight, inverse surfaces, and composition.

## Motion principles

- Motion explains structure or confirms an interaction; it does not compete with project content.
- Keep entrance motion short (roughly 450–750 ms) and stagger only where sequence communicates hierarchy.
- Prefer transform and opacity for interface transitions. SVG stroke drawing is reserved for static line illustrations and architecture traces.
- Do not animate content into a permanently hidden state. Base HTML/SVG remains legible without animation support.
- Respect `prefers-reduced-motion`; reduced-motion users receive fully drawn static artwork.
- Scroll-linked effects are progressive enhancement. The site remains complete without scroll-driven animation support.

## Line-art grammar

- SVG viewBoxes define stable coordinate systems; drawings scale with their containers.
- Decorative drawings use `aria-hidden="true"` and `focusable="false"`.
- Use one principal stroke, neutral grey for secondary construction lines, round joins/caps, and no chromatic fills.
- Use `pathLength="1"` with `stroke-dasharray: 1` / `stroke-dashoffset: 1` for predictable draw-on effects without measuring path geometry in JavaScript.
- Architecture traces are generated from the same ordered architecture data shown in the semantic HTML list. The SVG is decorative; the ordered list remains authoritative.

## Animation inventory

| Surface | Motion | Trigger | Static/reduced-motion state |
| --- | --- | --- | --- |
| Hero system map | Route draws, then nodes resolve | Initial render | Fully drawn map |
| Case-study architecture | Connector draws | First viewport intersection | Fully drawn connector |
| Project rows | Existing underline/inverse/arrow feedback | Hover and keyboard focus | Strong outline and static arrow |
| Sections | Existing view-timeline reveals | Scroll, when supported | Content is visible |
| Dialogs and palette | Existing opacity/translate entrance | Native dialog opens | Immediate display |

## Performance and accessibility checks

- No animation library or canvas runtime is added.
- No continuous autoplay loop is introduced.
- Test with reduced motion enabled and with CSS scroll-driven animation disabled.
- Test keyboard-only navigation, 200% zoom, narrow mobile widths, and touch input.
- Keep decorative SVGs out of the accessibility tree; preserve semantic headings, lists, links, and dialog behaviour.
