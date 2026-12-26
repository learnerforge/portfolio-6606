# Portfolio component R&D: product, motion, presenter and line-art system

**Repository:** \`learnerforge/portfolio-6606\`  
**Research date:** 26 December 2026  
**Scope:** Full component audit, experience cases, animation architecture, human presenter figure, seated companion-bot motif, implementation sequence and quality gates.  
**Decision status:** R&D baseline for development. This document does not claim that proposed visuals have already been implemented.

---

## 0. Executive direction

Build a portfolio that behaves like a carefully directed technical presentation.

The site should introduce the person, establish the strongest evidence, let a visitor inspect real engineering decisions, and finish with a clear contact path. Line art and animation should make those ideas easier to understand—not become a separate attraction.

The intended signature is:

1. A technical line enters the hero.
2. It turns into a human gesture / line of action.
3. A human figure is constructed from anatomical landmarks.
4. The figure demonstrates a small set of purposeful presenter gestures.
5. A small seated companion bot supports the scene with restrained reactions.
6. The human pose resolves into nodes, edges and a technical system diagram.
7. The visitor reaches the real portfolio work and can inspect each case study.

The visual contract remains the existing portfolio language: white paper, near-black ink, neutral grey construction lines, editorial typography, restrained spacing, and no decorative colour system.

**Do not build a chatbot disguised as an illustration.** The small bot described here is an optional visual character, not a fake AI agent, not a support widget and not a claim that the portfolio has a live assistant.

## 1. Current repository reality

### 1.1 Verified stack and structure

The current \`main\` branch is a single-page React application. The source and project configuration show:

| Area | Current implementation |
| --- | --- |
| UI | React 19 + Vite 6 |
| Language | JavaScript / JSX |
| Styling | One hand-written global stylesheet at \`src/styles/global.css\` |
| Content | \`src/content/portfolio.js\` is the single source of visible portfolio copy and project data |
| Dialogs | Native HTML \`<dialog>\` for case studies and command palette |
| Line art | Inline SVG in \`src/site/LineArt.jsx\` |
| Motion | CSS keyframes, SVG stroke-dash drawing, CSS view timelines, small IntersectionObserver use |
| Routing | Hash-based navigation and deep-linkable \`#case-…\` dialogs |
| Icons | Hand-authored inline SVG paths in \`src/site/icons.jsx\` |
| Tests | Node test runner, portfolio content contracts and visual-system contracts |
| CI | GitHub Actions runs \`npm ci\`, \`npm test\`, and \`npm run build\` |
| Deployment | Static Vite output, configured for Vercel |

There is no active dependency on GSAP, Three.js, Motion, Rive, Lottie or a component library in the current \`package.json\`.

### 1.2 Existing page composition

The actual composition in \`src/App.jsx\` is:

~~~text
App
├── Skip link
├── Nav
│   ├── Brand
│   ├── Desktop navigation
│   ├── Search trigger
│   └── Mobile disclosure
├── main
│   ├── Hero
│   │   ├── Copy / headline / CTAs
│   │   ├── Current-work aside
│   │   ├── HeroLineArt
│   │   └── Selected figures
│   ├── Work
│   │   └── Six project rows
│   ├── Approach
│   │   └── Decision rows
│   ├── About
│   │   ├── Biography
│   │   ├── Background / education / certifications
│   │   └── Capabilities
│   └── Contact
├── Footer
├── CommandPalette
└── CaseStudy dialog
~~~

A new visual-study / presenter section does not exist yet. It must be deliberately inserted into the page flow, rather than hidden in the hero or mounted as an unrelated floating widget.

### 1.3 Existing motion inventory

| Component | Verified current behavior | Trigger |
| --- | --- | --- |
| Hero copy | Staggered entrance classes | Initial render |
| HeroLineArt | SVG route draws; nodes arrive after the route begins | Initial render |
| ArchitectureLineArt | Data-derived connector and node trace | First intersection |
| Section content | \`.reveal\`, \`.reveal-left\`, \`.reveal-right\`, and stagger classes | View timeline when supported |
| Work rows | Horizontal emphasis / arrow feedback | Hover and keyboard focus |
| Buttons and text links | Small transform and colour/rule feedback | Hover, active, focus |
| Nav | Active-section state and mobile disclosure | Scroll position / user input |
| Case study | Native dialog open/close and next-project flow | Explicit activation |
| Command palette | Native dialog, keyboard navigation, search filtering | Shortcut / button |
| Contact copy action | Copy state then timed reset | Explicit activation |

The base site already has a usable motion vocabulary. The next version should make the visual story richer while reducing duplicate animation logic.

### 1.4 Documentation conflict that must be resolved

Some files in \`Agents/\` describe a different product: Vue 3, GSAP / ScrollTrigger, Three.js, \`App.vue\`, and an older neon-to-Apple migration. Those instructions do not match the live React repository. They must not be treated as current implementation instructions.

The current source of truth is:

1. \`package.json\` and \`package-lock.json\`
2. \`src/App.jsx\` and the imported React components
3. \`src/content/portfolio.js\`
4. \`src/styles/global.css\`
5. Current tests and GitHub Actions workflow
6. Current README and \`docs/FRONTEND-MOTION-SYSTEM.md\`

Before any dependency or architecture migration, either rewrite the stale \`Agents/\` documents to describe the actual stack or clearly label them as historical research. Do not install GSAP or Three.js merely because an old note recommends them.

## 2. Product principles and quality bar

### 2.1 Five rules

1. **Evidence before decoration.** Every project metric, certification, job title, outcome, and claim must be verifiable from a public source or user-confirmed fact.
2. **One visual thesis.** Human figure, companion bot, construction geometry, route drawing and project diagrams share one line grammar.
3. **Animation must explain something.** Each animation has a purpose, trigger, start state, end state, reversal behavior and reduced-motion state.
4. **The page must work without motion.** No project content, navigation, contact detail or meaningful information is revealed only by animation.
5. **One system, many authored cases.** Components may have different data and layouts, but they should not each invent their own motion engine.

### 2.2 Visitor outcomes

A visitor should be able to answer these questions quickly:

- Who is this person, and what do they build?
- What is the strongest proof of engineering ability?
- What did they personally implement?
- Which design or architecture decision mattered?
- Can I inspect the repository?
- How do I make contact?

The page should not require the visitor to watch every animation or understand the visual metaphor to find those answers.

### 2.3 Experience cases to design and test

| Visitor case | Likely behavior | Required outcome | Design response |
| --- | --- | --- | --- |
| First-time visitor | Reads hero and scans the first project | Understand identity and speciality | Strong headline, concise intro, one primary action, calm line-art |
| Recruiter / hiring manager | Skims sections and opens one flagship project | Find role, skills, proof and contact | Clear project hierarchy, verified outcomes, short case-study summary |
| Technical reviewer | Opens multiple case studies | Inspect implementation choices and architecture | Structured case-study template, evidence-linked diagrams, honest trade-offs |
| Project visitor from a direct link | Opens \`#case-project-id\` directly | See the correct project immediately | Deep-link routing, modal history, stable close behavior |
| Mobile visitor | Scrolls with one hand and taps links | Read and navigate without tiny controls | Responsive layout, no hover dependency, no scroll hijack |
| Keyboard-only visitor | Tabs, searches, opens and closes dialogs | Reach every action and preserve focus | Visible focus, keyboard-operable palette, dialog focus behavior |
| Screen-reader visitor | Reads headings, lists and links | Understand content without decorative drawings | Semantic HTML remains authoritative; SVGs are decorative unless described |
| Reduced-motion visitor | Has reduced motion enabled | Read the same complete content | Static final artwork; no forced scroll animation |
| Slow-device visitor | Uses a low-power phone or throttled browser | Read without animation jank | Few SVG paths, no continuous loops, avoid WebGL and heavy filters |

## 3. Component-by-component R&D

This section is the component backlog. Each item states what exists, what should improve, which behavior belongs there, and how it should be verified.

### 3.1 App.jsx — page composition and route state

**Current job:** Compose the page, manage the case-study hash, open/close the command palette, and expose keyboard shortcuts.

**R&D direction**
- Keep \`App.jsx\` as the composition root, not the home of SVG geometry or animation math.
- Add a visual-study section between Hero and Work only after its standalone component and static state are complete.
- Keep case-study state and URL history separate from scroll-story progress.
- Ensure a visual section does not change the behavior of \`#case-…\` links or browser Back / Forward.
- Do not put pointer tracking, animation frame loops, pose calculations or project content inside App.

**Development cases**
- First page load with no hash.
- First page load with a valid case-study hash.
- Open project A, switch to project B, close, then use Back and Forward.
- Open command palette, choose a section, then open a case study.
- Open a case study from the Work section, close it, and verify the page returns to the expected reading position.

**Acceptance:** no route or history regression when a new section is added.

### 3.2 Nav.jsx — orientation and access

**Current job:** Sticky navigation, scroll-spy, search entry point and mobile menu disclosure.

**R&D direction**
- Add a nav item for the new visual study only if it has enough editorial value to deserve a destination.
- Do not add a nav item just to expose an animation.
- Use one stable section ID and update the scroll-spy list and navigation contract test together.
- Ensure the mobile menu closes after selection and focus returns sensibly.
- Avoid an animated nav indicator that competes with the active link underline.

**Animation cases**
- Initial nav entrance: once, small opacity / position change.
- Active section: state change, no bouncing or pulsing.
- Mobile menu: short disclosure transition; no oversized slide.
- Search: trigger palette; palette owns its own dialog transition.

**Acceptance:** nav state is correct for direct hashes, reverse scrolling, mobile disclosure and keyboard activation.

### 3.3 Hero.jsx — identity and first impression

**Current job:** Name, role, headline, intro, actions, current-work aside, time-zone clock and selected figures.

**R&D direction**
- Keep the headline and proof points more prominent than the artwork.
- Let the hero's existing technical route lead the eye toward the human visual study.
- Do not crowd the hero with a full-size human body, a bot, floating tags and several animated elements at once.
- Consider a very small line-art head/shoulder construction at the edge of the hero only after the complete visual study works.
- Keep the location clock informational; do not animate the digits or make it a hero focal point.
- Verify every displayed figure and role with its source before polishing the motion.

**Animation cases**
- Copy entrance: short, staggered, one-time.
- CTA hover / focus: small feedback only.
- Hero route: draw once on load, ending fully drawn.
- Selected figures: minimal reveal; no count-up unless the number is meaningful and sourced.

**Acceptance:** the headline, primary action and first project remain the first reading path.

### 3.4 LineArt.jsx — reusable SVG drawing primitives

**Current job:** Render the hero route and data-derived architecture trace.

**R&D direction**
- Preserve the existing named exports while adding new human-figure primitives in a separate module.
- Keep the SVG viewBox stable and independent of the rendered pixel size.
- Keep semantic data outside decorative SVG; architecture lists remain available as HTML.
- Add explicit classes / groups for primary contour, structural anatomy, construction guides, joints and technical edges.
- Add a static completed SVG state as the default, then progressively enhance it with motion.
- Avoid arbitrary SVG path-string morphing.

**Candidate components**
- \`HumanFigure\`: a reusable figure composed of named anatomy groups.
- \`PresenterGesture\`: one small authored gesture overlay or pose.
- \`SeatedCompanionBot\`: optional seated line-art character.
- \`HumanLineArtStory\`: the sticky stage and scroll narrative.
- \`SystemDiagram\`: a data-driven diagram renderer for case-study architectures.

**Acceptance:** existing hero and architecture art continue to work while new drawings can be independently tested.

### 3.5 Work.jsx — project discovery

**Current job:** Show six build rows using data from \`projects\`.

**R&D direction**
- Keep Work editorial and easy to scan.
- Do not turn all six rows into cards that auto-play videos.
- Consider one subtle inline diagram preview only for the flagship project, with the other rows staying typographic.
- Keep project order based on the best verified story, not on animation novelty.
- Add small, consistent visual markers only when they have a semantic meaning (for example, project type or status).

**Acceptance:** every row remains keyboard-accessible and links to the matching dialog.

### 3.6 CaseStudy.jsx — the technical evidence layer

**Current job:** Native dialog containing context, build details, decision, outcomes, architecture, stack, repository link and next case.

**R&D direction**
- Retain a common reading structure and common dialog controls.
- Extend architecture data from a simple ordered list to a schema capable of representing branches, groups, and optional edge labels.
- Keep a linear architecture trace when the actual architecture is linear; do not invent branching for visual interest.
- Provide a diagram caption or short textual explanation when the diagram adds information.
- Keep outcomes and numbers adjacent to definitions; no number should be an unlabelled vanity statistic.
- A project screenshot or demo video should be used only when it is a real artifact and can be maintained.

**Potential architecture schema**
~~~js
{
  id: 'api',
  label: 'API',
  detail: 'FastAPI request handling',
  kind: 'service',
  group: 'backend',
  position: { x: 0.5, y: 0.35 }
}
~~~

Edges should explicitly describe \`from\`, \`to\`, and optional \`label\`. The diagram renderer can support linear, branched and grouped layouts without hard-coded animation per project.

**Animation cases**
- Dialog opens: short opacity / small transform.
- Architecture drawing: one trace when the dialog opens or when the selected project changes.
- Next case: update content and replay only the architecture trace, not the whole page.
- Close: immediate enough to preserve a sense of control; no delayed focus restoration.

**Acceptance:** native dialog semantics, deep linking, keyboard focus, project switching and reduced-motion behavior all remain correct.

### 3.7 Approach.jsx — engineering judgement

**Current job:** Show technology choices, rejected alternatives and the reason for each decision.

**R&D direction**
- Use a restrained comparison layout, not a flashy timeline.
- Add a visual only where it clarifies a trade-off, such as native CSS motion versus a large animation runtime.
- Each row should answer: chosen approach, alternative, constraint, consequence.
- Keep the existing monochrome band as a visual pause between Work and About.

**Animation:** one low-distance reveal per row when it enters view. Avoid animating each word or every comparison label separately.

**Acceptance:** a reviewer can understand each decision without motion.

### 3.8 About.jsx — person, background and capability

**Current job:** Biography, work and education context, certifications, capabilities.

**R&D direction**
- This is the natural home for personal presence, but not for an invented portrait or fabricated story.
- Consider a static profile gesture drawing or seated figure beside the biography.
- Keep capabilities grouped by domain, not animated as an infinite ticker.
- Verify current role, period, certifications and education before adding more claims.
- Avoid duplicating the exact same profile facts in Hero, About and Contact unless the repetition has a clear purpose.

**Presenter-art possibility:** a quiet seated pose at a desk, with one hand resting and one hand explaining an idea. The figure is a visual signature, not a substitute for a real photograph or real biography.

**Acceptance:** About remains a meaningful biography when the drawing is removed.

### 3.9 Contact.jsx — next action

**Current job:** Contact statement, email link, clipboard action and professional links.

**R&D direction**
- Keep the contact action obvious.
- Do not place a bot over the email link or hide contact behind a conversational interface.
- A final line may travel toward the contact arrow, but this is optional and should not delay the CTA.
- Preserve the live-region copy feedback and manual-copy fallback.

**Acceptance:** email can be opened or copied in one action without animation.

### 3.10 Footer.jsx — closure

**Current job:** Project links, external profiles, source, email, back-to-top and build metadata.

**R&D direction**
- Let the signature line terminate here only if it improves page continuity.
- Keep footer links as plain links and avoid an animated social wall.
- No perpetual motion or moving ticker.
- Verify build date and no-tracking claims continue to reflect the actual build configuration.

**Acceptance:** static footer is complete, all destinations work, print view remains usable.

### 3.11 CommandPalette.jsx — fast navigation

**Current job:** Keyboard-first search over sections, case studies, profiles and actions.

**R&D direction**
- Keep it functional and fast rather than visually expressive.
- Add the new visual-study section as a searchable destination only if it receives a real section ID.
- Preserve arrows, Home, End, Enter, Escape, focus trap and active descendant behavior.
- Do not add conversational AI to the palette.

**Animation:** brief fade / slight translate; no animated result-by-result entrance on every query.

**Acceptance:** the palette is fully usable without a mouse or animation.

### 3.12 hooks.js — browser behavior

**Current job:** Scroll-spy, fixed-zone clock, clipboard feedback, shortcut label.

**R&D direction**
- Do not create a generic \`useScrollAnimation\` hook until a real shared requirement exists.
- Prefer CSS scroll timelines for simple progress-linked visuals.
- If pose data needs interpolation, put pure functions in a testable geometry module, not a React hook.
- If JavaScript scroll progress becomes necessary, isolate it in one hook with listener cleanup, requestAnimationFrame scheduling and clear reduced-motion behavior.
- Avoid repeated observers or event listeners on each individual SVG path.

**Acceptance:** no leaked event listeners, timers or observers across component unmount / remount.

### 3.13 icons.jsx and ui.jsx — primitives

**Current job:** Small SVG icon set, eyebrow and section-head primitives.

**R&D direction**
- Retain the one-stroke monochrome icon grammar.
- Do not turn the icon set into a large illustration library.
- Add a new drawing primitive only if it has a reusable role across more than one section.
- Keep labels semantic and avoid using icon-only interaction without accessible names.

**Acceptance:** icon size and stroke remain consistent, UI primitives do not become animation containers.

### 3.14 global.css — design tokens and motion contract

**Current job:** Typography, tokens, layout, section styles, SVG drawing, interactions, motion, responsive behavior, reduced-motion and print.

**R&D direction**
- Keep global tokens and shared primitives here.
- Move large human-figure-specific styling to \`src/site/line-art/human-line-art.css\` when that module is added.
- Define shared motion tokens for duration, easing, distance and stagger.
- Keep static styles outside \`prefers-reduced-motion: no-preference\`; progressive enhancement adds the motion.
- Use \`@supports\` for scroll-timeline features and ensure unsupported browsers show the final composition.
- Test the order of \`animation\` and \`animation-timeline\`; the animation shorthand can reset timeline properties, so declare timeline settings after the shorthand.
- Avoid animating dimensions, layout positions, large blur filters or hundreds of path properties.

**Acceptance:** one source of truth for tokens, responsive design and reduced-motion behavior.

### 3.15 portfolio.js — content and diagram data

**Current job:** Site identity, hero, project case studies, approach decisions, about, contact and nav data.

**R&D direction**
- Continue treating this file as the content source of truth.
- Do not mix geometry coordinates into project text fields.
- Add structured diagram data only when a case needs more than a linear chain.
- Add source / evidence references for quantitative claims where the source is public.
- Use explicit variants for diagram type rather than inferring a diagram from project title.
- Keep pose and presenter data in a separate module.

**Acceptance:** contract tests cover every required field, every project ID is unique, and all links resolve.

### 3.16 Tests, CI, metadata and fallback assets

**Current job:** Portfolio contract tests, visual-system tests, CI quality gate, social preview, favicon, 404 page and static deploy.

**R&D direction**
- Add source-level tests for pose structure and anatomy geometry helpers.
- Add motion contract tests for reduced-motion static states.
- Preserve one production build gate.
- Add browser-based visual regression tests only when a deterministic browser test environment is available.
- Ensure the 404 page, favicon and Open Graph artwork remain visually consistent with the primary site.
- Avoid making the static fallback dependent on React mounting.

**Acceptance:** no visual feature is considered finished until tests, production build and real viewport review pass.

## 4. Project-specific development cases

The six existing projects should use one reusable case-study architecture system. Each project can have its own data shape and visual emphasis, but it should not have a one-off animation engine.

| Project | Core story to communicate | Diagram / visual case | Animation idea | Evidence to verify |
| --- | --- | --- | --- | --- |
| PathForge AI | Roadmap ingestion, normalized topic graph, API and AI learning surfaces | Import → normalize → database → graph UI → explain / quiz / plan branches | Routes branch from a central dataset; selected branch draws on demand | Repository importer, actual imported totals, API, graph interface and AI endpoints |
| Repository Analyzer | A GitHub repository becomes a reproducible evidence-backed audit | URL → metadata / tree → NLP analysis → dimension scores → report; tuner is a separate optional stage | Sequential pipeline draw; score nodes settle after evidence | Analysis functions, nine dimensions, timing measurement methodology and Q-learning role |
| Remote Mouse | A phone browser controls a desktop through a local service and transport | Phone browser → Socket.IO → Flask → OS input; tunnel is a separate access path | A small cursor path follows the request route; no fake real-time demo | Actual client protocol, server, desktop input calls, HTTPS / tunnel setup and security constraints |
| JS Components | A library of reusable visual components and procedural rendering techniques | Component inputs → geometry / shaders → WebGL render; one example preview per verified component | A still-to-live transition only for a real demo; avoid WebGL in the portfolio shell | Component count, public APIs, real demos, shader sources, licence |
| push-to-github | Safe automation that stops before destructive actions | Discover → scan → policy gate → review / approve → commit → push → verify → report | Gate node appears before commit; failed path terminates visibly | Secret checks, staging behavior, push logic, verification and report output |
| NexaSite | Reusable page structure with shared design tokens and theme variants | Tokens → component tree → theme modes → form validation | Token lines distribute to a few interface elements; no decorative theme carousel | Current stack, actual theme behavior, form validation, accessibility |

### 4.1 Shared case-study diagram schema

Proposed data model:

~~~js
{
  diagram: {
    type: 'pipeline', // pipeline | branching | grouped | sequence
    direction: 'horizontal',
    nodes: [
      {
        id: 'input',
        label: 'Input',
        detail: 'Verified description',
        kind: 'source',
        group: 'request',
      },
      {
        id: 'service',
        label: 'Service',
        detail: 'Verified processing step',
        kind: 'process',
        group: 'backend',
      },
    ],
    edges: [
      { from: 'input', to: 'service', label: 'request' },
    ],
  },
}
~~~

**Rules**
- IDs are stable and unique.
- Every edge endpoint must exist.
- A graph is only branched if the actual project architecture branches.
- A node label must be understandable without animation.
- Details explain actual components; they are not marketing claims.
- The HTML list or structured summary remains available to assistive technology.
- The renderer decides layout; the project data describes the architecture.

### 4.2 Visual variants

- **Pipeline:** linear systems, such as an API request or build pipeline.
- **Branching:** ingestion and multiple output surfaces, such as PathForge AI.
- **Gate / validation:** workflows with security checks and explicit stops, such as push-to-github.
- **Client-server:** interaction between devices, transport and host systems, such as Remote Mouse.
- **Rendering stack:** reusable components, geometry and render output, such as JS Components.
- **Token map:** shared rules flowing into multiple UI surfaces, such as NexaSite.

Do not animate all diagram edges at once. Reveal the main route first, then secondary branches, then endpoints. Keep motion duration bounded and let the reader select a branch when an architecture is sufficiently complex.

## 5. Human presenter and line-art R&D

### 5.1 Art direction

The presenter figure should be a minimal, human-readable, two-dimensional figure—not an emoji, stock avatar, stick figure or hyper-detailed anatomy drawing.

Preferred visual treatment:
- Three-quarter view for the main presenter.
- Clear head, neck, rib cage, pelvis and limb shapes.
- A deliberate line of action.
- Round, clean strokes and restrained construction guides.
- White background, near-black contour, neutral-grey secondary anatomy.
- No skin-tone fill, gradients or cartoon facial details.
- Enough negative space between arm and torso to read gestures at phone width.

The figure should communicate posture and intent through pose, not rely on facial expression or identity.

### 5.2 Human anatomy and line-art skills

| Skill area | Work to do | Pass condition |
| --- | --- | --- |
| Gesture drawing | Draw line of action, torso tilt, hip tilt and weight direction | Pose reads at thumbnail size |
| Proportion | Establish head-to-body scale, shoulder width, pelvis width and segment lengths | Figure is consistent across poses |
| Anatomy construction | Build rib cage, pelvis, shoulders, elbows, wrists, hips, knees and ankles as landmarks | Joints connect naturally; body has volume |
| Silhouette | Simplify contour while preserving arm / torso / leg gaps | Pose remains recognisable at 320px width |
| Perspective | Draw front, side and three-quarter views without changing the figure's identity | Pose changes remain coherent |
| Balance | Track support foot, centre of mass and foot contact | Standing and walking poses look physically supported |
| SVG geometry | Use stable viewBox, cubic curves, groups, pivots, pathLength and stroke hierarchy | Paths are editable and predictable |
| Rigging | Rotate limbs around named joints; preserve segment lengths | No stretching, detached limbs or impossible bends |
| Motion design | Stage key poses, anticipation, follow-through and settle | Motion looks intentional rather than mechanical |
| Scroll choreography | Map story progress to scroll progress and allow reverse playback | Forward and reverse scroll are deterministic |

### 5.3 Figure construction model

Use named SVG groups and local transforms:

~~~text
HumanFigure
├── construction
│   ├── axis
│   ├── gesture-line
│   └── landmarks
├── head
├── neck-spine
├── rib-cage
├── pelvis
├── left-arm
│   ├── upper-arm
│   ├── elbow-pivot
│   └── forearm-hand
├── right-arm
│   ├── upper-arm
│   ├── elbow-pivot
│   └── forearm-hand
├── left-leg
│   ├── thigh
│   ├── knee-pivot
│   └── calf-foot
├── right-leg
│   ├── thigh
│   ├── knee-pivot
│   └── calf-foot
└── outer-contour
~~~

Use a consistent coordinate system. A first version can use a small authored subset of body landmarks; expand only when the pose design needs more detail. Google's MediaPipe Pose Landmarker defines 33 body landmarks and exposes normalized and world-coordinate outputs. This is useful as a reference vocabulary for body-part naming, but **do not add MediaPipe, webcam access or live pose inference to the portfolio** for this visual-only feature.

### 5.4 Pose library

Start with a small authored pose library:

| Pose ID | Purpose | Gesture / posture | Required detail |
| --- | --- | --- | --- |
| \`seated-neutral\` | Calm resting state | Seated, shoulders relaxed, feet grounded | Stable pelvis, spine and hands |
| \`seated-explaining\` | Presenter / About scene | One palm open near torso, other hand resting | Gesture remains within comfortable reach |
| \`seated-pointing\` | Direct attention to a diagram | Forearm extends toward a node or label | Clear elbow pivot and line of sight |
| \`standing-neutral\` | Main presenter baseline | Balanced stance, arms relaxed | Visible weight-bearing leg |
| \`open-palm\` | Welcome / introduction | Palm turned slightly upward | Open hand; no aggressive pointing |
| \`framing\` | Explain a system boundary | Both hands shape a small conceptual space | Symmetric but not robotic |
| \`thinking\` | Trade-off / decision section | One hand near chin, head slightly tilted | Small, readable motion |
| \`walk-contact\` | Transition between sections | Heel touches down, opposite arm moves forward | Planted foot |
| \`walk-passing\` | Centre-of-mass transfer | Body travels over support foot | Plausible joint angles |
| \`reach-forward\` | Point to architecture node | Shoulder, elbow and wrist coordinate | No torso dislocation |
| \`closing-open-hand\` | Contact / invitation | Arms return to a relaxed open position | End on calm neutral state |

**P0:** seated-neutral, seated-explaining, standing-neutral, open-palm, framing, thinking.  
**P1:** seated-pointing, walk-contact, walk-passing, reach-forward, closing-open-hand.

Do not animate eleven poses before the first six look credible.

### 5.5 Presenter gesture grammar

A gesture must explain a point, not simply keep the avatar moving.

| Presentation moment | Human gesture | Portfolio use |
| --- | --- | --- |
| Introduction | Relaxed open palm | Introduce identity and technical focus |
| Explain a system | One hand frames a small area | Highlight an architecture boundary |
| Show a project | Open hand directs attention toward the project | Connect figure to project diagram |
| Compare two choices | Hands indicate two separate areas, then settle | Explain the decision / trade-off |
| Describe a sequence | Hand traces a short path | Support the pipeline drawing |
| Pause / reflect | Head tilt and hand near chin | Present a technical constraint |
| Closing / contact | Open hand, then return to neutral | Invite the next action |

Avoid continuous hand-waving, repeated finger-pointing, random head bobbing and gestures unrelated to the content.

### 5.6 The small seated companion bot

The proposed bot is a secondary visual accent. It should be small enough that the human figure remains the primary subject.

**Design**
- Simple seated silhouette with a rounded rectangular head or compact geometric body.
- Two small eye marks, one short antenna or a single top detail at most.
- A clear seat / stool baseline so the pose reads as seated.
- One or two articulated arms; no mechanical detail explosion.
- Same neutral stroke and no bright eyes, glow or coloured status lights.

**Bot state library**
- \`bot-seated-idle\`: default still pose.
- \`bot-look-up\`: small head tilt toward the presenter.
- \`bot-nod\`: one short nod at a completed statement.
- \`bot-point\`: a short arm gesture toward a selected diagram node.
- \`bot-type\`: one brief typing gesture in a work vignette.

**Rules**
- Default is static. Never loop gestures continuously.
- React only to a meaningful chapter transition or explicit interaction.
- Do not display chat bubbles, fake typing indicators, live status or invented AI answers.
- Do not let the bot cover project text or a CTA.
- Keep the bot hidden or simplified on narrow screens if the scene becomes crowded.
- Reduced motion shows the bot seated in the final pose.

This provides personality and visual contrast without falsely representing a working assistant.

## 6. Presenter development: how the portfolio should communicate confidence

The avatar is a metaphor for presentation, not a replacement for real speaking ability. The real portfolio should make it easy for the person to explain work clearly in an interview, demo or technical presentation.

### 6.1 A repeatable technical story

For each project, practise a 60–120 second explanation in this sequence:

1. **Problem:** What was difficult or missing?
2. **Constraint:** What made the problem non-trivial?
3. **Decision:** Which design or architecture choice mattered?
4. **Evidence:** What was implemented and how can it be checked?
5. **Result:** What works now, and what remains incomplete?

Do not begin with a list of frameworks. Begin with the problem and why it mattered.

### 6.2 Body-language practice

- Stand with a stable, comfortable base; avoid locking the knees or rocking continuously.
- Keep hands visible and use an open palm when introducing an idea.
- Use a pointing gesture only when directing attention to a specific diagram, result or screen region.
- Use both hands to frame a comparison or system boundary, then return them to rest.
- Keep gestures near the torso and within a comfortable range.
- Pause after an important statement instead of filling every silence with movement.
- Shift gaze between the listener and the relevant visual; do not stare only at the screen.
- For seated presentations, sit upright without becoming rigid, keep feet supported, and make smaller gestures from the elbow and wrist.
- Record a short explanation and watch it once for clarity, once for pacing and once for distracting movement.

Research note: a meta-analysis of 63 samples found that gestures can provide a moderate benefit to communication. The effect varied by gesture type and context; gestures that depict actions were more communicative, and gestures that add information beyond the spoken words were more useful than redundant motion. Use this as support for purposeful gestures, not as a claim that more gestures are always better.

### 6.3 Presenter rehearsal plan

| Rehearsal | Exercise | Review |
| --- | --- | --- |
| 1 | 30-second introduction without slides | Is the identity and technical focus clear? |
| 2 | 90-second explanation of PathForge AI | Can the listener repeat the problem and the key decision? |
| 3 | Explain one architecture diagram in 60 seconds | Does the hand gesture direct attention without obscuring the diagram? |
| 4 | Explain a failed approach / trade-off | Does the explanation stay honest and specific? |
| 5 | Record a two-minute project walkthrough | Check pace, filler words, posture and gaze |
| 6 | Repeat without notes | Check whether the story is understood, not memorised |

### 6.4 Presenter-related portfolio proof

The future portfolio can include:
- One short, genuine project walkthrough video if the person is comfortable appearing on camera.
- One static portrait or original line-art avatar, with no claim that the art is a photograph.
- A small set of project diagrams that help the presenter point to real decisions.
- A concise downloadable resume / profile link only if the document is current.
- A direct contact action that is visible without opening a bot or dialog.

Do not create fake testimonials, fake speaking engagements, fabricated awards, or a fictional AI assistant.

## 7. Animation architecture: how each animation starts and ends

### 7.1 Animation must be specified as a contract

Every animation gets these properties before implementation:

~~~js
{
  id: 'hero-route-draw',
  target: 'HeroLineArt route path',
  purpose: 'Lead the eye from identity toward the visual study',
  trigger: 'initial-render',
  replay: 'never',
  duration: '1.4s',
  startState: 'stroke-dashoffset: 1',
  endState: 'stroke-dashoffset: 0',
  reverse: false,
  reducedMotion: 'fully-drawn static path',
  fallback: 'fully-drawn static path',
  owner: 'HeroLineArt',
}
~~~

This prevents a situation where components independently animate the same object or leave users with incomplete artwork.

### 7.2 Trigger taxonomy

| Trigger | Meaning | Use it for | Do not use it for |
| --- | --- | --- | --- |
| Initial render | Begins once the page appears | Hero copy and the first route draw | Long autonomous scenes |
| View entry | Starts when a section enters the viewport | One-time section illustration or small reveal | A continuous scroll-driven pose timeline |
| Scroll progress | Progress maps directly to scroll position | Human line-art story, route-to-figure transition | Every paragraph and every icon |
| User interaction | Pointer, keyboard or button activates a state | Hover / focus feedback, bot pointing, play / pause | Hidden interaction-only information |
| Dialog state | Native dialog opens or switches content | Case architecture trace and dialog entrance | Global page-scrolling effects |
| Data state | Real application state changes | A diagram's selected node or a project status | Decorative pretend system telemetry |
| Time-based autoplay | Runs independently after start | Avoid by default; use only for short, bounded sequences | Idle movement and infinite loops |

### 7.3 Animation inventory for this portfolio

| ID | Surface | Trigger | Start → end | Replay | Priority |
| --- | --- | --- | --- | --- | --- |
| A01 | Hero copy | Initial render | Small offset / transparent → final position / visible | Once | P0 |
| A02 | Hero route | Initial render | Undrawn path → complete path | Once | P0 |
| A03 | Hero nodes | After route begins | Small / transparent → final nodes | Once | P1 |
| A04 | Human gesture line | Scroll chapter | Technical route → gesture curve | Scroll reversible | P0 |
| A05 | Human landmarks | Scroll chapter | Hidden construction points → visible joints | Scroll reversible | P0 |
| A06 | Human body construction | Scroll chapter | Gesture + landmarks → rib cage, pelvis and limbs | Scroll reversible | P0 |
| A07 | Human contour | Scroll chapter | Construction drawing → clean figure | Scroll reversible | P0 |
| A08 | Presenter poses | Scroll chapter | Neutral → explain / frame / point / return to neutral | Scroll reversible | P0 |
| A09 | Bot micro-gesture | Chapter state / intentional focus | Seated idle → one nod / look / point → idle | Once per meaningful event | P1 |
| A10 | Figure-to-network | Scroll chapter | Human joints / contour → network nodes and edges | Scroll reversible | P0 |
| A11 | Case diagram | Dialog open / project change | Base diagram → trace → stable complete diagram | On project change | P1 |
| A12 | Project row | Hover / focus | Static row → slight emphasis | Reversible | P1 |
| A13 | Dialog | Open / close | Hidden → small fade / settle; reverse on close | Each open | P1 |
| A14 | Command palette | Open / close | Hidden → quick fade / settle | Each open | P1 |
| A15 | Contact line | View entry or static | Line approaches contact endpoint | Once or static | P2 |
| A16 | Footer | None | No autonomous movement | Never | P2 |

### 7.4 Motion hierarchy

Use a three-level budget:

- **Level 1 — primary narrative:** one signature human line-art sequence.
- **Level 2 — explanatory motion:** hero route and case-study diagrams.
- **Level 3 — interface feedback:** nav, buttons, dialog and menu transitions.

Never run two Level 1 sequences at the same time. Level 2 must not compete with body text. Level 3 should be short and nearly invisible.

### 7.5 Starting, sequencing and stopping rules

- The human sequence starts when the user scrolls into the dedicated visual-study section.
- Each chapter has an explicit progress range and a stable final frame.
- Scroll progress is reversible: scrolling upward reconstructs the previous state.
- The bot's reactions are event-based and short, not a continuous idle loop.
- When the section leaves the page, no JavaScript animation loop continues running.
- Dialog art begins when a new case study opens or the project changes; it does not replay every time a component rerenders.
- Hover motion is only an enhancement; keyboard focus gets an equivalent state.
- The full finished figure is the default static state and is available if timelines are unsupported.

### 7.6 Technology decision

| Technology | Fit for this project | Decision |
| --- | --- | --- |
| Inline SVG + CSS | Ideal for crisp monochrome line work, scalable paths, static output and a small runtime | **Default** |
| CSS scroll-driven animations | Reversible scroll progress and view progress without a per-frame JavaScript scroll handler | **Preferred for the signature story**, behind feature detection |
| CSS keyframes | Short one-time entrances and simple feedback | **Use** |
| IntersectionObserver | One-time visibility detection where needed | **Use sparingly** |
| Web Animations API | Useful if a small number of imperative sequences need cancellation / orchestration | Defer until a concrete need appears |
| GSAP / ScrollTrigger | Powerful for timelines and pinning but adds another animation owner and dependency | Not required for first implementation |
| Motion for React | Useful if application state needs coordinated React motion | Not required for authored SVG path choreography |
| Rive / Lottie | Useful for externally authored motion assets, but less direct control over editable SVG geometry | Not needed for first implementation |
| Canvas / Three.js | Better for dense particle or 3D work than for a small 2D figure | Avoid in this design |

MDN's scroll-driven animation guidance explains the direct link between scroll position and keyframe progress, including reverse progress when a reader scrolls backward. It also notes that the \`animation-timeline\` property must be declared after the \`animation\` shorthand because the shorthand can reset it. Treat support as progressive enhancement; keep the completed static illustration as the fallback.

### 7.7 CSS implementation guardrails

~~~css
/* Fully drawn is the base state. */
.line-art__path {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  vector-effect: non-scaling-stroke;
}

/* pathLength="1" is authored on SVG paths. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .line-art__draw {
      stroke-dashoffset: 1;
      animation: line-draw 1ms linear both;
      animation-timeline: view(block);
      animation-range: entry 12% cover 76%;
    }
  }
}

@keyframes line-draw {
  to { stroke-dashoffset: 0; }
}
~~~

This is a pattern sketch, not a drop-in implementation. Each chapter must be tuned against the actual container and viewport. The base state intentionally shows the completed path if the browser does not support the timeline or the user requests reduced motion.

**Performance warning:** CSS scroll-driven does not mean every property is free. Opacity and transform are generally safer than animating complex geometry. SVG stroke changes can repaint. Keep animated path count small and profile on mobile.

## 8. Human-to-network storyboard

The first signature sequence should be one coherent story, not a collection of independent effects.

| Progress | Scene | Main visual | Supporting behavior |
| --- | --- | --- | --- |
| 0–10% | Arrival | Thin technical line | Grid / guide marks establish the drawing space |
| 10–22% | Gesture | Line bends into the spine / line of action | Bot remains seated and static at the edge of the baseline |
| 22–36% | Landmarks | Head, shoulders, elbows, hips, knees, ankles appear | Construction marks show joints |
| 36–52% | Construction | Rib cage, pelvis and limb contours develop | Human anatomy becomes legible |
| 52–64% | Presenter | Clean contour remains; figure uses an open-palm gesture | Bot performs one short look or nod only if tied to this chapter |
| 64–76% | Explanation | Figure frames a system / points to a stage | Diagram nodes appear in a meaningful order |
| 76–90% | Transformation | Body contours simplify into joints and edges | Figure silhouette recedes |
| 90–100% | Resolution | Network / architecture map remains | Transition leads visually toward Work |

These percentages are a storyboard starting point. They are not measured final scroll ranges. Tune the section length after the illustration and page layout exist.

### 8.1 Scene composition

- One figure is the main silhouette.
- Bot is a secondary scale element, positioned below or beside the main action.
- One or two diagram nodes may sit in front of the presenter.
- The main line enters and exits through the same composition axis as the current hero route.
- Text appears outside the drawing's important negative space.
- On phone widths, simplify to the figure and main line; hide secondary construction and bot details when needed.

### 8.2 Avoid

- A large pinned scene that traps a visitor.
- Scroll hijacking or custom wheel handling.
- Multiple layers moving at different scroll speeds.
- Infinite walking or breathing loops.
- A bot that follows the cursor across the page.
- A chat bubble that pretends to answer questions.
- A full-screen whiteboard / HUD that obscures the project list.

## 9. Proposed code architecture

Keep current exports stable and split the new system into a small, testable module.

~~~text
src/site/
  LineArt.jsx                  # existing hero / architecture exports
  HumanLineArtStory.jsx        # new visual-study section
  line-art/
    HumanFigure.jsx            # SVG figure groups
    SeatedCompanionBot.jsx     # small seated bot figure
    SystemDiagram.jsx          # data-driven project diagrams
    human-poses.js             # authored pose keyframes
    presenter-gestures.js      # gesture-to-story mapping
    geometry.js                # pure coordinate / constraint helpers
    human-line-art.css         # art-specific styles
~~~

**Ownership**
- \`human-poses.js\`: authored keyframe data only.
- \`presenter-gestures.js\`: semantic pose / gesture names and intended content moment.
- \`geometry.js\`: pure functions for transforms, interpolated landmarks and segment constraints.
- \`HumanFigure.jsx\`: draws a figure from a pose; no global scroll listener.
- \`SeatedCompanionBot.jsx\`: static and discrete bot states; no autonomous loop.
- \`SystemDiagram.jsx\`: renders diagram nodes and edges from validated project data.
- \`HumanLineArtStory.jsx\`: owns section layout and chapter structure.
- \`global.css\`: shared tokens, global reduced-motion contract and site layout.

Keep the new visual section out of \`Hero.jsx\` and the diagram renderer out of \`CaseStudy.jsx\`. Those components should compose primitives, not own their geometry.

## 10. Data model for authored poses

Start with a small normalized landmark set. Keep coordinates independent of viewport pixels.

~~~js
export const humanPoses = {
  'seated-neutral': {
    label: 'Seated, neutral',
    landmarks: {
      head: [0.52, 0.13],
      neck: [0.52, 0.25],
      shoulderLeft: [0.42, 0.29],
      shoulderRight: [0.62, 0.29],
      elbowLeft: [0.39, 0.45],
      elbowRight: [0.66, 0.43],
      wristLeft: [0.41, 0.54],
      wristRight: [0.62, 0.53],
      hipLeft: [0.45, 0.57],
      hipRight: [0.59, 0.57],
      kneeLeft: [0.42, 0.78],
      kneeRight: [0.63, 0.78],
      ankleLeft: [0.40, 0.94],
      ankleRight: [0.65, 0.94],
    },
  },
}
~~~

These coordinates demonstrate the data shape only. They are not validated anatomical coordinates and must not be shipped as a final figure without drawing and proportion review.

### 10.1 Geometry constraints

- Preserve segment lengths when interpolating an arm or leg.
- Use explicit pivots for shoulders, elbows, hips and knees.
- Avoid moving the wrist independently if the elbow-to-wrist segment becomes implausible.
- Keep planted feet fixed during contact phases.
- Allow the pelvis and rib cage to have slightly different timing and tilt.
- The head may follow the torso with a small delay, but it should not wobble.
- If arbitrary source and target SVGs have different path topology, use cross-fade or a mask instead of a broken path morph.
- Never interpolate SVG path strings character by character.

## 11. Component and content test matrix

| Area | Unit / contract test | Browser / visual check |
| --- | --- | --- |
| App routing | Hash parser returns valid project IDs only | Deep link, Back / Forward, modal close |
| Nav | Nav IDs map to rendered section IDs | Desktop, mobile, keyboard focus, reverse scroll |
| Hero | Hero links resolve to real project IDs | 320px / 375px / tablet / desktop |
| HumanFigure | Required landmarks exist; coordinates finite and bounded | Silhouette readability at small sizes |
| Geometry | Segment lengths stay within tolerance; no NaN / Infinity | Compare key poses at 25%, 50%, 75% progress |
| Bot | State names valid; default is seated-neutral | Bot does not overlap figure or text |
| Story | Chapter progress ranges are ordered and non-overlapping where intended | Down-scroll, up-scroll, quick scroll and pause |
| SystemDiagram | Unique node IDs; every edge endpoint exists | Linear, branching, grouped and narrow layouts |
| CaseStudy | Required case fields / repository URLs | Open, next, copy, close, direct hash |
| CommandPalette | Search items / active index valid | Keyboard only, empty state and dialog focus |
| Reduced motion | Static final state is present by default | OS reduce-motion and browser unsupported path |
| Global CSS | Monochrome tokens and fallback rules exist | High contrast, 200% zoom, print |
| CI | \`npm test\` and \`npm run build\` | GitHub Actions green |

## 12. Accessibility, safety and motion comfort

### 12.1 Reduced motion

The \`prefers-reduced-motion\` media feature signals a user preference to remove, reduce or replace non-essential movement. For this portfolio, reduce means:

- No scroll-controlled figure interpolation.
- No bot nod / head turn.
- No parallax.
- No scale-based entrances.
- No automatic route draw.
- Render the complete static human figure and final network state.
- Keep content, links and dialogs fully available.

A site-level motion toggle may be added later if there are multiple non-essential animation surfaces. Do not create it before the motion system exists.

### 12.2 Pause and stop

WCAG 2.2.2 requires a way to pause, stop or hide some automatically starting moving / blinking / scrolling content when it lasts more than five seconds and appears alongside other content, subject to the criterion's exceptions. The safest design for this portfolio is to avoid long autonomous loops altogether. Scroll-scrubbed content remains under the reader's control; the bot uses only short, finite states.

WCAG 2.3.3 Animation from Interactions is a Level AAA criterion. It explains that non-essential motion triggered by an interaction should be disableable. The operating-system reduced-motion preference is a key mechanism, and a site-level option may be warranted if substantial interaction-triggered motion is added.

### 12.3 Semantic content

- Decorative SVG uses \`aria-hidden="true"\` and \`focusable="false"\`.
- Do not add hundreds of landmarks to the screen-reader reading order.
- Provide a short HTML description when the scene communicates a meaningful sequence.
- Keep project architecture, labels and explanations in semantic HTML.
- Do not rely on colour or motion alone to show a success / failure / active state.
- All interactive controls keep clear names and keyboard focus.

### 12.4 Performance

- Animate transform / opacity for UI transitions where possible.
- Keep path drawing to a small number of SVG paths.
- Do not animate CSS layout dimensions or large blur filters.
- Do not add a per-frame React state update for scroll.
- Prefer native CSS scroll timelines behind \`@supports\`.
- If JS progress is eventually unavoidable, isolate it, schedule work with requestAnimationFrame, clean listeners, and avoid layout reads in the hot path.
- Do not permanently apply \`will-change\` to every SVG group.
- Test on a mobile device and CPU throttling; inspect paint flashing and long frames.

## 13. Delivery roadmap

### Phase 0 — Baseline and art direction

- [ ] Reconcile the stale \`Agents/\` documents with current React + Vite implementation.
- [ ] Verify all project metrics, role dates, credentials and case-study claims.
- [ ] Draw the whole human-to-network sequence as a static storyboard.
- [ ] Approve a single figure direction and a small seated bot direction.
- [ ] Define viewBox, stroke widths, group names and pose IDs.
- [ ] Review the six existing project cases and determine which need diagram variants.

**Exit:** visual direction is approved before animation implementation begins.

### Phase 1 — Human SVG figure

- [ ] Build \`HumanFigure.jsx\` for seated-neutral and standing-neutral.
- [ ] Author the first six P0 poses.
- [ ] Add normalized pose data and pure geometry helpers.
- [ ] Test landmarks, segment constraints and missing / invalid data.
- [ ] Keep a complete static fallback.

**Exit:** the figure is recognisably human at 320px and desktop sizes before motion is added.

### Phase 2 — Motion and presenter gestures

- [ ] Add gesture-line draw and landmark reveal.
- [ ] Add rib-cage / pelvis / limb construction.
- [ ] Add one open-palm pose, one framing pose and one thinking pose.
- [ ] Add seated presenter variant.
- [ ] Add bot as a static seated companion.
- [ ] Implement only short event-based bot reactions after the human motion is stable.

**Exit:** each pose has coherent anatomy and the bot remains secondary.

### Phase 3 — Scroll narrative

- [ ] Add the visual-study section to App and the page order.
- [ ] Implement sticky SVG stage without scroll locking.
- [ ] Map the storyboard chapters to CSS scroll progress.
- [ ] Add feature detection and reduced-motion state.
- [ ] Verify forward and reverse scrubbing.
- [ ] Verify mobile simplification and unsupported-browser fallback.

**Exit:** the full technical-line → human → system sequence is deterministic and reversible.

### Phase 4 — Case-study diagrams

- [ ] Validate a generic node / edge schema.
- [ ] Build pipeline, branching and gate variants.
- [ ] Migrate one flagship project first (PathForge AI).
- [ ] Add the other project diagrams only after their actual architecture is verified.
- [ ] Keep the HTML architecture summary in sync with the visual graph.

**Exit:** a single diagram engine can render all six truthful project stories.

### Phase 5 — Whole-site refinement and presenter testing

- [ ] Tune hero / section hierarchy after the new visual study lands.
- [ ] Remove duplicate or low-value motion.
- [ ] Recheck dialogs, command palette, keyboard and deep links.
- [ ] Review static and reduced-motion states.
- [ ] Rehearse a real 30-second intro and two project explanations using the same story structure.
- [ ] Capture a genuine video only if the user is comfortable and the recording quality is good.
- [ ] Update README and motion inventory.
- [ ] Run tests, production build and browser QA before merge.

**Exit:** the portfolio feels coherent, loads quickly, communicates real work, and can be presented live without explaining away unfinished animations.

## 14. Prioritization: what to build first

| Priority | Deliverable | Why first / later |
| --- | --- | --- |
| P0 | Reconcile stale docs and fact-check current copy | Prevents development against the wrong stack or incorrect claims |
| P0 | Static human figure and six core poses | Visual quality must be proven before motion |
| P0 | Human-to-network scroll story | This is the signature experience |
| P0 | Reduced-motion and static behavior | Required architecture, not a late polish task |
| P1 | Seated presenter + seated bot | Adds personality after the main figure works |
| P1 | Data-driven diagram renderer | Gives all case studies a consistent visual system |
| P1 | PathForge branching diagram | Best first test of non-linear architecture data |
| P2 | Other project-specific diagrams | Build only where the data genuinely benefits |
| P2 | Presenter video / personal portrait | Only with genuine source material and user approval |
| P2 | Any advanced runtime / 3D scene | Only after a measured requirement proves the need |

## 15. Out-of-scope / do not build

- No full-page redesign that replaces the editorial layout with cards.
- No GSAP / Three.js migration based on stale documentation.
- No fake AI chatbot or bot conversation panel.
- No live webcam pose estimation or personal camera access.
- No endless marquee or animated technology ticker.
- No cursor follower, mouse-tracking avatar or scroll hijacking.
- No invented statistics, testimonials, employers, awards or project outcomes.
- No per-project one-off animation framework.
- No forced video, sound or autoplay presentation.
- No animation that hides the final illustration from reduced-motion users.

## 16. Research references

Research checked on 26 December 2026. Prefer platform documentation, accessibility standards and peer-reviewed research.

1. **MDN — Scroll-driven animation timelines.** Explains scroll progress and view progress timelines, reverse playback, named timelines and the order of \`animation\` / \`animation-timeline\`.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines
2. **MDN — CSS scroll-driven animations.** Overview of using scroll rather than the default time-based document timeline.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations
3. **MDN — View timeline and timeline ranges.** Visibility-based progress and range tuning.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timeline_range_names
4. **Chrome for Developers — Scroll entry / exit effects.** Feature detection, reduced-motion handling and performance guidance.  
   https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects
5. **Google AI Edge — MediaPipe Pose Landmarker.** Body-landmark vocabulary, normalized coordinates and world landmarks. Used as a drawing reference only, not as a proposed runtime.  
   https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker
6. **MDN — prefers-reduced-motion.** User preference for reducing or removing non-essential movement.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
7. **W3C WAI — WCAG 2.2 SC 2.2.2, Pause, Stop, Hide.** Requirements for certain automatically moving / blinking / scrolling content.  
   https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
8. **W3C WAI — WCAG 2.2 SC 2.3.3, Animation from Interactions.** Level AAA criterion for disableable non-essential interaction-triggered animation.  
   https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
9. **Hostetter, A. B. (2011), Psychological Bulletin — “When do gestures communicate? A meta-analysis.”** Meta-analysis across 63 samples; gestures showed a moderate communication benefit with meaningful variation by gesture type and context.  
   https://pubmed.ncbi.nlm.nih.gov/21355631/

---

## Final decision

The strongest first implementation is not a giant animation library. It is:

1. One excellent, anatomically legible human SVG figure.
2. Six carefully authored poses.
3. One reversible line-to-human-to-network scroll story.
4. One small seated bot with only a few meaningful reactions.
5. One data-driven architecture renderer shared by all six case studies.
6. A complete static / reduced-motion experience.

Build and validate those foundations before adding more animation surfaces. The finished portfolio should be memorable because its work and visual storytelling are clear—not because every component moves.
