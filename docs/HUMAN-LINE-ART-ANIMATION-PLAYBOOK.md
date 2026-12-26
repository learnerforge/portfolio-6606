# Human line art and motion playbook

**Repository:** learnerforge/portfolio-6606  
**Research snapshot:** 26 December 2026  
**Status:** Design and implementation specification; no runtime or visual dependencies are introduced by this document.

## 1. Direction in one sentence

Build a restrained, original human figure from a continuous line: a technical route becomes a gesture line, the gesture becomes an anatomically believable articulated person, the person moves through a small sequence of purposeful poses, and the drawing resolves back into a network/system diagram.

The human figure should be the portfolio's signature visual—not a stock illustration, mascot, loading animation, or decorative animation pasted into every section. The visual identity remains white, black, and neutral grey, with generous whitespace and a small number of carefully choreographed movements.

## 2. Repository audit

The recommendations below are grounded in the current main branch rather than a generic React animation template.

| Existing area | Current implementation | What it gives us | Gap to close |
| --- | --- | --- | --- |
| Stack | React 19, Vite 6, hand-written CSS; no animation runtime | Fast static delivery and a clear ownership model | Keep new visual systems dependency-free until a specific requirement justifies a runtime |
| Hero | HeroLineArt in src/site/LineArt.jsx | A 1200 × 132 SVG route, grid, crosshairs, and staged nodes | The line language is technical, not yet human or anatomical |
| Case-study diagrams | ArchitectureLineArt in the same module | SVG trace generated from the same data as the semantic architecture list | The trace is a straight connector; it does not yet tell a richer visual story |
| Motion | CSS keyframes and view() timelines in src/styles/global.css | Route draw, node arrival, view-based reveals, hover feedback | No articulated figure, pose library, or multi-chapter scroll sequence |
| Accessibility | prefers-reduced-motion rules and static SVG states | A foundation for a safe motion system | New figure and scroll effects must have an equally complete static state |
| Tests | tests/visual-system.test.js | Contract checks for monochrome tokens and SVG/reduced-motion behavior | Add figure, timeline, pose-data, and accessibility contracts when implementation begins |
| Documentation | docs/FRONTEND-MOTION-SYSTEM.md | Established visual and motion constraints | Needs a detailed human-figure and scrollytelling specification |

**Important existing constraints to preserve**

- The README defines a deliberate monochrome editorial style and says there is no animation runtime.
- The current hero route uses normalized path drawing with pathLength and stroke dash offsets.
- Architecture art is decorative; the semantic architecture list remains the source of truth.
- Section reveals use progressive enhancement around CSS view timelines.
- The global stylesheet already collapses or removes motion under reduced-motion preferences.
- Keep the current component/data separation. Do not put project content or personal claims inside decorative SVG components.

The repository has one unrelated open pull request for hero iconography. This playbook is based on the current main branch and does not depend on that branch.

## 3. Visual contract

### 3.1 The line-art language

Use a consistent drawing grammar:

- **Primary ink:** near-black, for the figure's outer contour and the principal gesture.
- **Secondary ink:** dark neutral grey, for internal anatomy, limbs behind the torso, and technical links.
- **Construction ink:** pale neutral grey, for axes, alignment guides, and temporary landmark hints.
- **Fills:** none or paper white only. Do not fill the body with gradients, coloured skin, shadows, or textures.
- **Caps and joins:** round for organic body strokes; use restrained square/precise joins only for technical geometry.
- **Stroke hierarchy:** approximately 1.4–1.8 units for the outer contour, 0.9–1.2 for structural anatomy, and 0.6–0.8 for construction marks in the chosen viewBox. Adjust after viewing at the actual rendered size.
- **Scaling:** use vector-effect: non-scaling-stroke where the stroke should remain visually stable as the SVG scales.
- **Negative space:** preserve visible gaps between arm and torso, between legs, and around the neck. Those spaces make a pose readable.
- **Density:** the human figure should have fewer than roughly 25 visibly active strokes at one time. Add detail only when it improves anatomy or motion readability.

Avoid a generic stick figure. A convincing minimal figure needs a clear head shape, torso mass, pelvis mass, joint direction, limb taper, balance, and contact with the ground.

### 3.2 Signature visual

The preferred signature sequence is:

1. A thin route enters the composition and draws across the page.
2. The route curves into the spine / line of action.
3. Landmark points appear at the head, shoulders, elbows, hips, knees, and ankles.
4. Rib cage, pelvis, and limb contours are constructed around those anchors.
5. Construction marks recede, leaving a clean human contour.
6. The figure changes pose—standing, stepping, reaching, or turning—without looking like a rubber cut-out.
7. Selected joints and contour intersections become nodes and connections.
8. The drawing resolves into the existing technical route / architecture language.

This links the portfolio's AI/ML and systems identity with the human judgement behind the work. It also creates one coherent motif instead of unrelated animated illustrations.

## 4. Line-art skills to build and maintain in the repository

Treat these as a practical skill map for anyone drawing or implementing a new figure. Each skill should have a visible review criterion.

| Skill | What to learn / practise | Review criterion |
| --- | --- | --- |
| Gesture drawing | Line of action, C-curves, S-curves, tilt, rhythm, centre of gravity, weight-bearing leg | A pose reads in a one-second silhouette test |
| Figure construction | Head, rib cage, pelvis, shoulder girdle, spine, limb cylinders and joint placement | The body has believable volume rather than disconnected lines |
| Proportion and anatomy | Head-to-body scale, shoulder/hip relationship, elbow and knee placement, limb segment ratios | The figure remains recognisable across standing, seated, and moving poses |
| Balance and biomechanics | Support polygon, foot contact, weight shift, joint limits, contrapposto, overlap | The pose looks physically supported; knees and elbows bend in plausible directions |
| Silhouette and negative space | Foreground/background separation, foreshortening, overlap, contour economy | Arms and legs remain distinguishable at mobile size |
| SVG craft | viewBox, path commands, cubic Bézier curves, groups, transforms, pathLength, linecap/linejoin | Paths are editable, scalable, compact, and visually consistent |
| Articulation and rigging | Parent-child pivots, local joint rotations, bone lengths, pose anchors, 2D inverse kinematics | Limbs rotate around joints without stretching or detaching |
| Motion design | Key poses, timing, spacing, anticipation, follow-through, easing, arcs | Movement feels intentional and settles cleanly |
| Shape transitions | Matching path topology, landmark interpolation, cross-fades, mask reveals | Transitions do not produce spikes, inversions, or accidental topology changes |
| Scroll choreography | Scroll progress, view progress, sticky scene, chapter timing, reverse playback | Scrolling forwards and backwards gives the same deterministic result |
| Inclusive motion | Reduced-motion state, pause/stop strategy for long autoplay, semantic fallback | The portfolio remains complete when all decorative movement is removed |
| Performance review | Stroke complexity, paint flashing, asset size, device throttling, frame pacing | No scroll-linked JavaScript loop or high-cost filter is needed for the core experience |

### Drawing workflow

1. Start with a photographed or hand-drawn pose reference for the intended action. Use it to understand gesture and anatomy; do not copy a copyrighted illustration into the repository.
2. Draw a line of action and the major landmarks before drawing contours.
3. Block the rib cage and pelvis as separate masses. Establish their tilt and the spine curve.
4. Place shoulders, elbows, wrists, hips, knees, ankles, hands, and feet.
5. Draw the outer contour and preserve the negative spaces that make the pose readable.
6. Convert the clean drawing into a small number of SVG paths. Name each group by anatomical purpose.
7. Test the drawing at desktop, tablet, and phone sizes before animating it.
8. Animate the simplest possible rig first. Add contour detail only after the pose reads in motion.

Suggested authoring tools are Figma, Inkscape, or Illustrator for vector cleanup, plus a paper gesture sketch for the initial pose. These are authoring tools, not runtime dependencies. Keep source SVGs in the repository and retain editable path structure.

## 5. Human figure model

### 5.1 Use a layered figure, not a single stick path

The reusable figure should be composed from named SVG groups:

| Layer | Geometry | Purpose |
| --- | --- | --- |
| Gesture | One expressive spine / action curve | Gives the pose direction and energy |
| Head | Skull ellipse plus jaw / face-direction hint | Establishes orientation and scale |
| Neck and spine | Short connecting curves and a flexible centre line | Connects head, torso, and pelvis |
| Rib cage | Tapered oval / curved enclosure | Gives the upper torso volume |
| Pelvis | Compact bowl or wedge | Gives the lower torso a distinct mass |
| Arms | Upper-arm and forearm segments with elbow and wrist pivots | Supports reaching, typing, holding, and walking |
| Legs | Thigh and calf segments with knee and ankle pivots | Supports stance, stride, and sitting |
| Hands and feet | Simplified silhouettes with directional cues | Prevents the figure ending in blunt sticks |
| Contour | Selected outer silhouette paths | Produces the finished minimal line-art figure |
| Construction | Faint axes, landmark dots, and alignment guides | Appears only when it helps explain a transition |

Keep each side of the body separately addressable. Use a stable naming convention such as shoulder-left, elbow-left, wrist-left, hip-left, knee-left, and ankle-left.

### 5.2 Landmark schema

Use normalized coordinates in the range 0–1 inside a fixed viewBox. This makes the pose independent of viewport width and allows the same data to drive different SVG sizes.

Begin with a compact 17-point body rig: nose/head centre, left and right shoulders, elbows, wrists, hips, knees, and ankles, plus a neck or sternum anchor. Add ears, face, hands, heels, and toes only when the composition needs them.

Google MediaPipe Pose Landmarker documents a 33-landmark model and provides both normalized and world landmark outputs. Use that documented topology as a reference vocabulary if a more detailed pose is needed; the initial portfolio implementation should use authored static keyframes and should **not** load a pose-estimation model into the public page.

Example authored data shape:

~~~js
export const poseFrames = [
  {
    id: 'stand-neutral',
    label: 'Standing, neutral',
    progress: 0,
    landmarks: {
      head: [0.50, 0.12],
      shoulderLeft: [0.41, 0.27],
      shoulderRight: [0.59, 0.27],
      elbowLeft: [0.34, 0.43],
      elbowRight: [0.66, 0.43],
      wristLeft: [0.31, 0.58],
      wristRight: [0.69, 0.58],
      hipLeft: [0.45, 0.55],
      hipRight: [0.55, 0.55],
      kneeLeft: [0.44, 0.77],
      kneeRight: [0.56, 0.77],
      ankleLeft: [0.43, 0.96],
      ankleRight: [0.57, 0.96],
    },
  },
]
~~~

The coordinates above are an illustrative schema, not anatomically validated production poses. Final coordinates must be drawn and reviewed from pose references.

### 5.3 Pose library to author

Build a small, reusable pose set instead of making each animation from scratch.

| Pose ID | Figure action | What it demonstrates | Priority |
| --- | --- | --- | --- |
| stand-neutral | Upright, relaxed, slight three-quarter turn | Baseline proportions and contour | P0 |
| stand-weight-shift | Pelvis and shoulder tilt in opposite directions | Balance and contrapposto | P0 |
| walk-contact | Heel / foot contact and opposite arm swing | Grounded gait | P0 |
| walk-passing | Legs cross in projection; body passes over support foot | Weight transfer | P0 |
| walk-push-off | Rear foot leaves the ground | Follow-through and stride | P1 |
| seated-focus | Seated, torso inclined, forearms near a desk | Work / study context | P1 |
| reach-forward | Shoulder, elbow, wrist, and torso coordinate | Joint articulation | P1 |
| turn-profile | Head and rib cage rotate before the pelvis | Overlap and orientation | P1 |
| thinking | Head angle, hand near chin, supported stance | Small gesture with clear silhouette | P2 |
| run-stride | Stronger extension and centre-of-mass travel | More dynamic movement | P2 |
| hand-detail | Minimal hand opening / pointing / holding | A controlled close-up asset | P2 |

Minimum viable pose library: neutral, weight shift, walk-contact, walk-passing, seated-focus, and reach-forward. Do not create 20 poses before the first six look convincing.

### 5.4 Movement rules

- Preserve segment lengths. Do not interpolate shoulder-to-elbow and elbow-to-wrist points independently if it makes the arm stretch.
- Prefer joint-local rotations for a rigged arm or leg. Use two-segment inverse kinematics if the endpoint must reach a target.
- If using point interpolation, apply a constraint pass after interpolation to restore plausible bone lengths and joint directions.
- Keep the centre of mass over the support foot during standing and walking. A foot must not slide during a planted phase.
- Move the pelvis and rib cage with slightly different timing; they should not behave as one rigid rectangle.
- The head usually follows the chest with a small delay. Hands and feet may settle after the torso.
- Use anticipation and follow-through sparingly. Avoid exaggerated squash-and-stretch for an editorial portfolio.
- A walk cycle needs recognisable contact, passing, and push-off phases. A four-pose cycle can be enough when the timing is clean; do not repeat a two-frame leg swap.

## 6. Animation library

Use a limited set of animation primitives that can be combined consistently.

| Primitive | Technique | Good use |
| --- | --- | --- |
| Line draw | SVG stroke dash offset from hidden to fully drawn | Hero route, spine, architecture traces |
| Landmark reveal | Small opacity / scale transition on joint anchors | Explaining how a figure is constructed |
| Group articulation | Rotate nested SVG groups around explicit pivots | Arms, legs, head, rib cage, pelvis |
| Pose interpolation | Interpolate normalized landmark data between named key poses | Standing → walking → reaching |
| Contour reveal | Draw contour paths after the skeleton is established | Skeleton → clean human silhouette |
| Construction fade | Fade axes and guide lines once the contour is readable | Technical-to-editorial transition |
| Node conversion | Joint / contour intersections become small circles and edges | Human figure → network diagram |
| Chapter reveal | View timeline for one scene or section | Small supporting illustrations |
| Sticky scrollytelling | A restrained sticky SVG stage controlled by the section's scroll progress | One signature story sequence |

### Recommended motion language

- First draw: 1.2–1.8 seconds for the hero's one-time initial route, matching the current 1.65-second route draw.
- Small node arrival: approximately 250–450 ms, with low travel distance.
- Figure construction: approximately 700–1200 ms per stage when time-driven.
- Pose changes: approximately 500–900 ms for a single transition; a longer sequence should be controlled by scroll rather than forced autoplay.
- Use the existing entrance easing token for arrival. Use linear progress for scroll scrubbing so the art follows the user's scroll reversibly.
- Avoid continuous floating, breathing, cursor-following, and parallax by default. A static figure is more consistent with the site's current restraint.
- Animate one primary figure and at most one supporting construction layer at a time. The writing and project evidence must remain the focus.

## 7. Signature scroll timeline

### 7.1 Storyboard

Create one dedicated section between the hero and selected work. The section should feel like a quiet visual study, not a full-screen animation demo.

Use a sticky SVG stage with a generous scroll track. The stage should remain within the page's existing maximum width and keep a stable aspect ratio. A starting section length of roughly 180–220 svh is a reasonable prototype range; tune it by testing the complete sequence on a real page.

| Scroll progress | Visual event | Implementation note |
| --- | --- | --- |
| 0–12% | A faint coordinate line appears | Reuse the hero's grid and route vocabulary |
| 12–26% | The route curves into a gesture / spine | One primary path; no body detail yet |
| 26–40% | Head, shoulders, elbows, hips, knees, and ankles resolve | Reveal landmarks in a deliberate anatomical order |
| 40–56% | Rib cage, pelvis, arms, and legs are constructed | Use separate contour paths and local pivots |
| 56–68% | Construction lines recede; the clean figure remains | Keep the silhouette readable |
| 68–80% | The figure moves through a walk / reach transition | Use named pose keyframes and preserve foot contact |
| 80–91% | Selected joints become technical nodes and connections | Make the conversion visually motivated |
| 91–100% | The line resolves into a system map and leads to selected work | End on a calm, stable frame |

The exact scroll percentages are a starting storyboard, not a claim about final timing. Adjust after the section is implemented and reviewed on both a short and a tall viewport.

### 7.2 Interaction model

- The user's scroll is the playhead. Scrolling down advances; scrolling up reverses.
- The scene should not hijack wheel, touch, or trackpad input. Do not lock page scrolling.
- Do not pin the user in a section for longer than necessary. CSS sticky positioning is sufficient for the first implementation.
- The last frame should remain composed long enough for the visitor to understand the transition.
- On touch devices, keep the art legible at narrow widths and do not require pointer hover.
- Use a static complete composition when scroll-driven animation is unsupported or reduced motion is requested.

### 7.3 Native CSS timeline pattern

The project already uses view() for section reveals. Extend that native approach before considering a JavaScript scroll runtime.

~~~css
/* Base state is complete and visible. Unsupported browsers get this state. */
.human-scene__stroke {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  vector-effect: non-scaling-stroke;
}

/* pathLength="1" is set on each authored SVG path. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .human-scene__draw {
      stroke-dashoffset: 1;
      animation-name: line-draw;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: view(block);
      animation-range: entry 8% cover 78%;
    }
  }
}

@keyframes line-draw {
  to { stroke-dashoffset: 0; }
}
~~~

For a multi-chapter scene, place the artwork inside a named scroll container or use a named scroll timeline on the scene track. Use one timeline for the complete story and explicit animation ranges for each chapter. Avoid creating multiple competing page-level timelines.

Important CSS details:

- Declare animation-timeline after the animation shorthand; the shorthand resets animation-timeline.
- Use @supports so unsupported browsers keep the fully drawn base state.
- Use prefers-reduced-motion: no-preference around non-essential movement.
- Test animation-range boundaries carefully. A long path should not begin drawing before it is visible or remain half drawn after leaving the section.
- Do not assume that a scroll-linked SVG stroke is compositor-only. Stroke changes can repaint; keep the number of animated paths modest.

## 8. Shape morphing: choose the correct technique

A human figure changing pose is not best represented by morphing one complex silhouette path into another.

### Preferred order

1. **Articulated rig:** move head, rib cage, pelvis, upper arms, forearms, thighs, and calves around named pivots. This is the default for a human changing pose.
2. **Landmark interpolation:** interpolate a compact pose data structure, then regenerate a small set of curves. Add a constraint pass for bone lengths.
3. **Matched-path morph:** use only when both paths share compatible command topology and point correspondence. Keep the same number and order of subpaths and control points.
4. **Cross-fade / mask reveal:** use when two shapes have different topology or a literal morph would distort anatomy. A clean cross-fade is better than a broken morph.
5. **Dedicated morph library:** evaluate only after the above approaches are insufficient. Confirm bundle impact, browser behavior, maintenance, and licence before adding it.

Do not interpolate an arbitrary SVG path string character by character. It can produce broken geometry. Do not turn the figure into a blob just to demonstrate a morph. The body should remain anatomically legible throughout the transition.

A useful special transition is not person-to-person morphing: let the human figure resolve into a network. Preserve the shoulders, elbows, hips, and knees as connection nodes; replace contour segments with clean edges; then extend those edges into the system map. This provides a visual reason for the change.

## 9. Technology choices

| Option | Strength | Cost / risk | Decision for this repository |
| --- | --- | --- | --- |
| Hand-authored SVG + CSS | Native, small, editable, easy static fallback | Complex pose logic must be authored | **Default.** Use for almost all line art |
| CSS scroll-driven animations | Native scroll and view timelines, reversible scrubbing, no scroll listener | Requires fallback for older browsers; stroke changes still paint | **Preferred** for the signature scroll sequence |
| IntersectionObserver + CSS | Small, useful for one-shot reveal triggers | Not a continuous scroll playhead | Keep for simple enter-once scenes; do not use as a per-frame engine |
| Web Animations API | Precise time-based sequencing and cancellation without a framework | Manual lifecycle and reduced-motion handling | Optional for small interaction-triggered sequences |
| Motion for React | Declarative React orchestration, gestures, layout transitions | Adds runtime and overlaps with CSS capabilities | Defer unless React-driven state transitions become materially harder |
| GSAP + ScrollTrigger | Powerful timelines, scrub, pinning, labels, complex orchestration | Additional dependency, runtime ownership, more lifecycle and accessibility work | Defer. Consider only if native CSS cannot meet an evidenced requirement |
| Rive | Designed interactive state machines and authored animation timelines | Requires Rive assets/runtime; reduced-motion behavior must be explicitly wired | Not needed for this SVG-first portfolio |
| Lottie | Useful for exported motion-design compositions | Exported JSON/runtime and less direct path editing | Not recommended for hand-authored responsive SVG figures |
| Canvas / WebGL / Three.js | Thousands of objects, depth, simulation, 3D scenes | More code, rendering cost, harder semantic/accessibility fallback | Not justified for minimal 2D line art |

**Dependency policy:** no new dependency for the first human figure or scroll story. Revisit this only when a prototype proves that CSS and a small amount of local SVG/pose code cannot satisfy the required behavior.

## 10. Proposed component and data structure

Keep the existing LineArt.jsx exports stable while the new work is developed. Split the human system into small files when it is implemented.

~~~text
src/site/
  LineArt.jsx
  line-art/
    HumanFigure.jsx          # reusable SVG figure and named anatomy groups
    HumanLineArtStory.jsx    # sticky scene and story composition
    human-poses.js           # normalized authored keyframes
    human-rig.js             # pivot relationships and geometry helpers
    human-line-art.css       # component-specific styles, if global.css becomes noisy
~~~

Responsibilities:

- human-poses.js contains authored data only. No DOM references, animation loop, or React state.
- human-rig.js derives limb and contour geometry from the pose data. Keep math pure and testable.
- HumanFigure.jsx renders semantic SVG groups and receives a pose / progress value.
- HumanLineArtStory.jsx owns the section composition and feature detection. It should not own portfolio copy.
- global.css continues to own global tokens, the reduced-motion contract, and shared layout primitives.

Do not introduce a generic animation framework or a large collection of one-off hero components. The goal is one reusable human-art system.

## 11. Portfolio-wide placement plan

| Surface | Recommended visual treatment | Priority |
| --- | --- | --- |
| Hero | Keep the current technical route. Let its final direction visually anticipate the human study below; do not crowd the headline | P0 |
| New visual-study section | One human figure build + pose sequence + transition into a network | P0 |
| Selected work | Keep the rows typographic. Add a tiny project-specific SVG only if it explains a system idea better than the existing architecture trace | P1 |
| Case-study dialogs | Improve architecture traces with labelled stages / branching only when supported by the project architecture data | P1 |
| Approach | Consider a simple balance / decision path; no decorative human figure required | P2 |
| About | One static gesture portrait or profile contour may work, but only if the page has a real content reason | P2 |
| Contact / footer | Let one thin line settle into the contact arrow or endpoint; do not add a looping footer animation | P2 |

Keep at least one quiet section between significant animated moments. Avoid a different drawing style for every project. The same figure grammar, stroke scale, node size, and easing should be recognisable throughout the page.

## 12. Accessibility and performance requirements

### Accessibility

- Decorative SVGs use aria-hidden=true and focusable=false. If the figure communicates information, provide equivalent HTML text or a concise accessible description outside the decorative SVG.
- Do not make content appear only after an animation completes. The fully drawn state must be the default HTML/SVG state.
- Respect prefers-reduced-motion at the component and global levels. Under reduce, show the final static illustration and disable scroll-linked movement, pose transitions, and non-essential transforms.
- Do not automatically loop a decorative figure.
- If a future animation starts automatically, runs for more than five seconds, and sits alongside other content, assess WCAG 2.2.2 and provide a pause/stop/hide mechanism where required.
- User-triggered non-essential motion should be disableable; WCAG 2.3.3 Animation from Interactions is Level AAA. Treat the reduced-motion preference as the default mechanism, and consider a site-level motion control if the design adds substantial interaction-triggered motion.
- Keep all meaningful project content in HTML. SVG is not a replacement for headings, project explanations, metrics, or links.

### Performance

- Prefer transform and opacity for moving groups and interface transitions. Use stroke-dashoffset only for a small number of paths where the drawing effect materially improves the story.
- Avoid animating filters, blur, large masks, layout dimensions, and hundreds of individual landmark elements.
- Use a single SVG stage with grouped paths rather than many independent SVG files.
- Keep the SVG viewBox fixed and scale it with CSS. Simplify paths for small screens rather than adding more detail.
- Do not attach a high-frequency window scroll listener. Prefer CSS scroll timelines; if a JavaScript fallback is truly required, keep it isolated, schedule updates with requestAnimationFrame, and avoid layout reads in the update loop.
- Avoid permanent will-change declarations. Add them only after a measured issue.
- Profile at mobile CPU throttling and inspect paint flashing. A CSS animation is not automatically cheap just because it is CSS.

## 13. Implementation roadmap

### Phase 0 — Art direction and reference poses

- [ ] Sketch the signature line-to-human-to-network sequence.
- [ ] Approve a single 3/4-view neutral figure with readable silhouette and negative space.
- [ ] Establish viewBox, stroke hierarchy, and a named anatomical group structure.
- [ ] Create six key poses: neutral, weight shift, walk contact, walk passing, seated focus, and reach forward.
- [ ] Record which paths are primary contour, structural anatomy, and construction guides.

**Exit criterion:** every pose reads at thumbnail size and has plausible balance and limb direction before animation is added.

### Phase 1 — Reusable SVG figure

- [ ] Implement HumanFigure using named SVG groups and normalized pose data.
- [ ] Keep the original HeroLineArt and ArchitectureLineArt working.
- [ ] Derive the figure from authored keypoints; do not bundle a pose-estimation model.
- [ ] Add pure geometry tests for landmarks, segment lengths, and output paths.
- [ ] Add a fully drawn static state.

**Exit criterion:** the figure renders at desktop and mobile sizes with no dependency additions and no console warnings.

### Phase 2 — Motion fundamentals

- [ ] Draw the gesture line, reveal key landmarks, construct the torso, then reveal the contour.
- [ ] Implement group articulation around correct pivots.
- [ ] Add walk contact / passing / push-off and one reach transition.
- [ ] Verify foot planting, body balance, and smooth reversals.
- [ ] Do not add a looping idle animation.

**Exit criterion:** every movement remains anatomically readable in both directions and at a reduced playback speed.

### Phase 3 — Scroll story

- [ ] Add the dedicated visual-study section between Hero and Work.
- [ ] Build the sticky stage and scroll track without trapping the scroll input.
- [ ] Map the chapter storyboard to scroll progress.
- [ ] Use CSS view/scroll timelines behind feature queries.
- [ ] Verify a complete static fallback when the feature is unavailable.
- [ ] Verify reduced-motion mode shows the final illustration without scroll-driven movement.

**Exit criterion:** scrolling down and up deterministically scrubs the complete line-to-figure-to-network sequence.

### Phase 4 — Portfolio integration

- [ ] Review the hero spacing and visual hierarchy after adding the new section.
- [ ] Improve project architecture traces only where the data supports branching or stages.
- [ ] Add project-specific drawings only when they explain a real technical concept.
- [ ] Update the README motion inventory and this playbook after implementation decisions change.

**Exit criterion:** line art strengthens the portfolio's technical narrative without reducing the legibility of project evidence.

## 14. Verification checklist

### Visual

- [ ] The figure is recognisably human, not a stick icon or abstract blob.
- [ ] Head, rib cage, pelvis, limbs, joints, and feet have a coherent relationship.
- [ ] Weight-bearing foot contact is stable during gait.
- [ ] No limb crosses through the torso unexpectedly.
- [ ] The contour remains legible at 320 px width and 200% zoom.
- [ ] Stroke weights remain consistent with the existing monochrome design.
- [ ] No unrelated animation is competing with the primary figure.
- [ ] The final frame resolves cleanly into the system map.

### Interaction

- [ ] Forward and reverse scroll both work.
- [ ] Touch, trackpad, mouse wheel, and keyboard scrolling remain native.
- [ ] There is no scroll hijacking or forced page pinning.
- [ ] The final section remains readable if the user scrolls quickly.
- [ ] Mobile portrait and landscape layouts are checked.

### Accessibility

- [ ] Reduced motion renders the final static figure and disables decorative motion.
- [ ] Screen readers do not announce decorative SVG internals.
- [ ] Any information conveyed by the visual is also available in HTML.
- [ ] Keyboard focus order is unchanged.
- [ ] Any long-running autoplay added later is assessed against WCAG 2.2.2.

### Engineering

- [ ] npm test passes.
- [ ] npm run build passes.
- [ ] Existing visual-system tests still pass.
- [ ] New pose / geometry tests cover missing points, invalid coordinates, and segment constraints.
- [ ] No new dependency is added without a written reason and bundle-impact review.
- [ ] No high-frequency scroll listener or unbounded animation loop is introduced.
- [ ] Paint flashing and performance are checked on a mobile-sized viewport.

## 15. Research references

References consulted on 26 December 2026. Prefer standards and primary implementation documentation over animation showcase sites.

1. **MDN — SVG path element:** path data defines complex lines and curves; the d attribute is animatable.  
   https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path
2. **W3C — SVG 2 path data:** command families for move, line, Bézier curves, arcs, and close-path.  
   https://www.w3.org/TR/SVG/latest/paths.html
3. **MDN — pathLength:** author-defined path length calibrates browser distance calculations, including stroke-dasharray.  
   https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pathLength
4. **MDN — stroke-dasharray:** dash patterns for SVG strokes; broadly available across browsers.  
   https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-dasharray
5. **MDN — stroke-linejoin:** control over the geometry of stroked corners.  
   https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-linejoin
6. **MDN — CSS scroll-driven animation timelines:** scroll and view progress timelines connect CSS animation progress to scrolling, without a per-frame JavaScript scroll handler.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines
7. **MDN — view() timeline:** the view progress timeline tracks an element's visibility within its nearest scroll container; MDN marks view() Baseline 2026, newly available since October 2026.  
   https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/view
8. **Google Chrome for Developers — scroll-driven animations:** concepts and implementation patterns for scroll-progress and view-progress timelines.  
   https://developer.chrome.com/docs/css-ui/scroll-driven-animations/
9. **Google AI Edge — MediaPipe Pose Landmarker:** documented 33 body landmarks and normalized / world landmark outputs; used here as a reference schema, not a proposed runtime dependency.  
   https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker
10. **MDN — prefers-reduced-motion:** the user preference for removing or reducing non-essential movement.  
    https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
11. **W3C WAI — WCAG 2.2 SC 2.3.3, Animation from Interactions:** interaction-triggered motion can be disabled unless essential; this is a Level AAA criterion.  
    https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
12. **W3C WAI — WCAG 2.2 SC 2.2.2, Pause, Stop, Hide:** requirements for certain automatically moving or updating content that runs alongside other content.  
    https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
13. **web.dev — high-performance CSS animations:** use transform and opacity where possible, and profile paint work rather than assuming every animation is cheap.  
    https://web.dev/articles/animations-guide

---

## Final recommendation

Do not turn this portfolio into an animation playground. Build one excellent human figure system, one signature reversible scroll story, and a few diagrams that explain actual technical work. Let the existing route, human gesture, anatomical construction, pose sequence, and system map share the same line grammar. The result should feel carefully drawn, technically considered, and almost quiet.
