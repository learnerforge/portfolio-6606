# Ganesh Bakkera — portfolio

Personal site for **Ganesh Bakkera**, an AI / ML engineer in Hyderabad. It is a
single-page React app with six case studies, a real command palette, and
deep-linkable dialogs. No CMS, no analytics, no chat widget pretending to be me.

> The site is deliberately not a template. It is a strict black-and-white editorial layout
> with neutral grey construction lines, self-hosted type, and purposeful native
> CSS/SVG motion.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI | React 19 + Vite 6 | One page, six dialogs. A server runtime would add deployment surface with nothing visible to show for it. |
| Styles | Hand-written CSS in `src/styles/global.css` | The spacing scale, type ramp, and radii are decisions, not library defaults. |
| Dialogs | Native `<dialog>` | Focus trap, Escape, inert background, and `::backdrop` are browser behaviour. No modal package. |
| Motion | CSS animations + `animation-timeline: view()` | Reveals run off the main thread. Browsers without support simply show the content. |
| Palette | Hand-written | ~200 lines, keyboard-navigable, no `cmdk` dependency. |
| Type | Fraunces, Geist, Geist Mono | Self-hosted WOFF2, Latin subset, ~140 KB total. All three are OFL-1.1. |

There is no Tailwind, no component library, no animation runtime, and no icon
package. The entire icon set is a dozen inline SVG paths in `src/site/icons.jsx`.

## Commands

```bash
npm install     # dependencies
npm run dev     # http://localhost:5173
npm run build   # production build -> dist/
npm run preview # serve the production build locally
```

Node 22 is the development baseline (see `.nvmrc`).

## Where things live

```
src/
├── App.jsx                  # composition, hash routing, palette shortcut, dialogs
├── main.jsx                 # entry
├── content/portfolio.js     # ALL site content: profile, projects, decisions, contact
├── site/
│   ├── Nav.jsx              # sticky nav, scroll-spy, mobile disclosure
│   ├── Hero.jsx             # headline, current work, IST clock, linked figures
│   ├── Work.jsx             # the six build rows
│   ├── CaseStudy.jsx        # native dialog + copy-link
│   ├── Approach.jsx         # "what I chose / what I turned down"
│   ├── About.jsx            # background, certifications, capabilities
│   ├── Contact.jsx          # email, clipboard fallback, links
│   ├── CommandPalette.jsx   # Ctrl/⌘ K search across sections, cases, links
│   ├── Footer.jsx           # build date, source, back to top
│   ├── icons.jsx            # the whole icon set
│   ├── LineArt.jsx          # animated hero route illustration
│   ├── HumanPresenter.jsx   # pose library, scroll timeline, seated companion bot
│   ├── SystemDiagram.jsx   # validated SVG architecture graph + semantic relationships
│   ├── architecture.js     # graph validation and linear legacy-data adapter
│   ├── hooks.js             # scroll-spy, clock, clipboard, OS shortcut label
│   └── ui.jsx               # Eyebrow, SectionHead
└── styles/global.css        # tokens, layout, components, motion, print, responsive
```

## Editing content

Everything a reader sees comes from `src/content/portfolio.js`. Components never
hard-code copy. To add a project, append an object to `projects` with the same
shape as the others:

```js
{
  id: 'my-project',              // used for #case-my-project
  index: '07',
  title: 'My Project',
  tagline: 'One sentence a reader can repeat.',
  listNote: 'The detail that earns the row.',
  status: 'Open source',
  stack: ['Python', 'FastAPI'],
  repo: 'https://github.com/learnerforge/...',
  context: 'What was missing before this existed.',
  role: 'What you personally built.',
  built: ['Concrete thing', 'Concrete thing'],
  decision: { title: 'The trade-off', body: 'Why this and not the obvious alternative.' },
  outcomes: [{ value: '9', label: 'what the number measures' }],
  architecture: [{ label: 'API', tech: 'FastAPI' }],
}
```

Rules for this file:

- **Every number must be checkable.** If it is not in a repository, a README, or
  a running interface, it does not go in.
- **No invented clients, testimonials, credentials, or live demos.** There is no
  AI chat demo on this site because there is no deployed endpoint behind one.
- **Outcome labels say what is being measured.** "9 audit dimensions" is a fact;
  "10× faster" without a baseline is not.

Nav labels, hero copy, the approach rows, and contact details live in the same
file.

## Design system

Tokens are defined once at the top of `global.css`:

- White `#FFFFFF`, raised white `#FFFFFF`, neutral surface `#F3F3F3`
- Ink `#080808`, soft ink `#303030`, muted `#555555`
- Neutral rules `#D6D6D6` / `#A8A8A8`; no chromatic accent
- Type: Fraunces display, Geist text, Geist Mono metadata
- Spacing on a 4px base; content max `1240px`; nav `68px`
- Two radii: `2px` for controls, `6px` for dialogs
- Easing `cubic-bezier(0.22, 1, 0.36, 1)` for entrances,
  `cubic-bezier(0.4, 0, 0.2, 1)` for state changes

Text hierarchy uses black and dark neutral greys on white. Borders and construction lines use lighter neutral greys and are not relied on as the sole means of conveying information.

### Motion conventions

- Hero copy enters with a 60–80 ms stagger; the technical line-art map draws once on load.
- Section items use `.reveal`, driven by `view()` and `entry 0% → entry 38%`.
- Hover moves the arrow 3px and increases monochrome contrast; cards do not scale.
- Buttons press down 1px and keep a visible `:focus-visible` ring.
- Under `prefers-reduced-motion: reduce`, animation durations collapse and the
  scroll timeline is removed. The content is never hidden behind motion.

## Line art and motion

- The hero system map is a scalable SVG with a staged route-draw and node reveal.
- Each case-study architecture trace is generated from validated node/edge data; its semantic node and relationship lists expose the same structure to assistive technology.
- The human presenter uses a reusable SVG pose library and a finite, reversible native scroll timeline that progresses from explaining to framing, thinking, and a connected network; the seated bot remains decorative and static.
- Reduced-motion users receive one complete, static presenter pose; no autoplay loop or animation runtime is introduced.
- SVG drawings are decorative and hidden from assistive technology; the HTML architecture list remains authoritative.
- Stroke drawing uses `pathLength="1"` and CSS dash offsets; no animation runtime or path-length measurement is added.
- Reduced-motion users receive the fully drawn static artwork. No continuous autoplay loop is introduced.
- See `docs/FRONTEND-MOTION-SYSTEM.md` for the animation inventory and QA checklist. See [`docs/PORTFOLIO-COMPONENT-RD.md`](docs/PORTFOLIO-COMPONENT-RD.md) for the full component audit, project cases, presenter / companion-bot direction, animation contracts, and implementation roadmap.

## Accessibility notes

- Skip link, `header` / `main` / `nav` / `footer` landmarks, one `h1`.
- Native dialogs trap focus and restore it; Escape closes without leaving a hash.
- The palette is a `combobox` + `listbox` with `aria-activedescendant`; arrow
  keys, Home, End, Enter, and Escape work without a mouse.
- `aria-current="location"` marks the section under the reading line.
- Copy actions report success and a clipboard-blocked fallback in a live region.
- All text colours meet 4.5:1 on their surface.

## Social preview and 404

- `public/og.png` is a hand-composed 1200×630 card using the same type, tokens,
  and facts as the hero. It is not a screenshot of the live page, so it stays
  stable across viewports. Replace it whenever the headline or tokens change.
- `public/404.html` is a static page in the same visual language for unknown
  paths. Hash routes (`/#case-…`) do not need server rewrites.

`og:image` is written as `/og.png` because the deployment domain is not fixed in
this repository. Once the site has a canonical URL, make the `og:image` and
`twitter:image` values absolute so social scrapers do not have to resolve them.

## Deploy

The build is static. `vercel.json` sets the Vite framework and `dist` output, so
importing the repository into Vercel is enough. Netlify and GitHub Pages work
with build command `npm run build` and publish directory `dist`.

## Licences

Fraunces and Geist (including Geist Mono) are SIL Open Font License 1.1; the
licence texts are kept beside the font files in `public/fonts/`. React is MIT.
Everything else in this repository is hand-written.
