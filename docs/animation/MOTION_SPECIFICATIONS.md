# Motion Specifications — portfolio-6606

> **Purpose:** Complete engineering specification for all 10 required racing car states from [`AGENTS.md`](../../AGENTS.md) §7.  
> **Rule:** Every state defines all 9 mandatory properties: Initial state, Trigger, Duration, Easing, Movement, Completion state, Reverse behaviour, Reduced-motion alternative, and Performance considerations.  
> **Phase 00 Note:** Specification only — no animation code exists yet.

---

## 1. `Idle`
- **Initial state:** Car resting cleanly on starting grid (`hero`) or parked at finish line (`contact`), wheels stationary, exhaust strokes hidden (`opacity: 0`).
- **Trigger:** Default initial render prior to scroll interaction, or scroll settled at `progress === 0` / `progress === 1`.
- **Duration:** Static (no infinite idle loop). Optional ultra-subtle breathing suspension cue strictly omitted unless empirically lightweight and approved.
- **Easing:** `none` (static resting state).
- **Movement:** Zero horizontal/vertical displacement; `0deg` pitch.
- **Completion state:** Remains crisply aligned with starting grid or finish bay.
- **Reverse behaviour:** Returns deterministically when scrolling back to `progress === 0` (or down to `1`).
- **Reduced-motion alternative:** Identical static state.
- **Performance considerations:** Zero CPU/GPU draw when stationary.

## 2. `Engine ignition`
- **Initial state:** Car parked in `Idle`; exhaust stroke lines dashed out (`stroke-dashoffset: 100%`), optional brake/indicator cue dim.
- **Trigger:** One-shot on initial DOM load (runs once only, never loops).
- **Duration:** `0.65s`–`0.9s` total sequence.
- **Easing:** `power2.out` for chassis settle; crisp short pulse (`power1.inOut`) for exhaust line draw.
- **Movement:** Subtle `1px`–`1.5px` vertical chassis micro-tremor (2 damped cycles) + brief exhaust stroke flick drawing backward + settle back to `0px`.
- **Completion state:** Returns cleanly to settled `Idle` ready for scroll launch.
- **Reverse behaviour:** Non-scroll one-shot; does not replay erratically on minor scroll bounces.
- **Reduced-motion alternative:** Skipped completely; car mounts immediately in calm settled `Idle`.
- **Performance considerations:** Transform + opacity + tiny `stroke-dashoffset` only; zero layout shifts; completes in < 1s and stops.

## 3. `Acceleration`
- **Initial state:** Exiting starting grid (`hero` → `about`) or entering telemetry straight (`capabilities`).
- **Trigger:** Native scroll advancing downward through designated `ScrollTrigger` range (`scrub: 0.4`–`0.6` or `true`).
- **Duration:** Scroll-progress coupled (proportional to section height).
- **Easing:** Linear under scroll scrub (feel sculpted via subtle nose-lift curve `power2.out` entering the zone).
- **Movement:** Car follows road tangent forward; subtle rearward weight transfer (`rotate` pitch `-0.8deg` to `-1.4deg` relative to chassis tangent); wheels rotate forward proportional to arc length; faint speed-stroke accent trails appear (`opacity: 0.35`).
- **Completion state:** Levels smoothly (`0deg` relative pitch) into steady cruising stride.
- **Reverse behaviour:** Scrubs cleanly backward; wheels reverse identically, pitch levels/inverts symmetrically.
- **Reduced-motion alternative:** No pitch/trail animation; static road & car anchor.
- **Performance considerations:** Composited `transform` and `opacity` only; wheels coupled to arc length without idle loops.

## 4. `Braking`
- **Initial state:** Moving at cruising/acceleration stride approaching `featured-work` sector bays or `contact` finish line.
- **Trigger:** Scroll entering braking zone before a major anchor/sector stop.
- **Duration:** Scroll-progress coupled.
- **Easing:** Smooth deceleration nose-dive envelope (`power2.inOut`) mapped across zone progress.
- **Movement:** Subtle forward weight transfer (`rotate` pitch `+1.0deg` to `+1.6deg`); exhaust strokes fade to `0`; optional minimal tail/brake stroke brightens (`opacity: 1`).
- **Completion state:** Pitch returns to `0deg` upon entering `Cornering`, `Pit stop`, or finish `Idle`.
- **Reverse behaviour:** Reverses seamlessly when scrolling back up toward open straightaway.
- **Reduced-motion alternative:** Static indicator/car position; zero pitch motion.
- **Performance considerations:** Single SVG transform + opacity toggle.

## 5. `Turning`
- **Initial state:** Straightaway approaching the sweeping `about` S-curve.
- **Trigger:** Scroll entering curve segment on `MotionPathPlugin` track.
- **Duration:** Scroll-progress coupled over S-curve arc.
- **Easing:** Tangent smoothness derived from `C1`-continuous cubic Bezier road geometry (`autoRotate: true` with calibrated angle damping).
- **Movement:** Car body smoothly rotates to follow road tangent; gentle lateral offset stays strictly centered on `--road-center`.
- **Completion state:** Aligned cleanly with outgoing straightaway heading.
- **Reverse behaviour:** Follows exact tangent curve backward with mirrored orientation.
- **Reduced-motion alternative:** Car remains upright statically; full S-curve road still renders as calm graphic structure.
- **Performance considerations:** Native `MotionPathPlugin` matrix transform; zero DOM reads per scroll tick.

## 6. `Cornering`
- **Initial state:** Exiting `Braking` into alternating `featured-work` sector bays.
- **Trigger:** Scroll progressing through wider curved sector-bay arcs around Tier 1 project cards.
- **Duration:** Scroll-progress coupled across each bay arc.
- **Easing:** Smooth continuous Bezier tangent transition; subtle damped chassis lean (`±1deg` max).
- **Movement:** Tracks the curved sector bay precisely while maintaining safe clearance from card text boxes.
- **Completion state:** Exits tangent cleanly into next transition straight or `Gear shifting` zone.
- **Reverse behaviour:** Smooth exact rollback through each bay in reverse order.
- **Reduced-motion alternative:** Static sector layout with zero motion; cards remain framed cleanly by static road.
- **Performance considerations:** On mobile (`< 768px`), collapses to straight rail progression to minimize transforms and preserve reading width.

## 7. `Drifting`
- **Initial state:** Entering the `lab-builds` tight chicane on desktop viewports (`≥ 1024px` only).
- **Trigger:** Scroll progressing through chicane apex segments.
- **Duration:** Scroll-progress coupled through short apex band.
- **Easing:** Symmetric `sine.inOut` slip-angle envelope peaking at curve apex and decaying smoothly to `0` on exit.
- **Movement:** Restrained controlled rear slip angle (`+4deg` to `+7deg` off road tangent — subtle, editorial, never cartoonish) + hairline rear skid-mark stroke revealing momentarily behind rear wheel (`opacity: 0.25`–`0.35`, fading gracefully).
- **Completion state:** Re-aligns cleanly to `0deg` slip angle on straight exit.
- **Reverse behaviour:** Slip envelope and skid stroke fade unwind symmetrically when scrolling upward.
- **Reduced-motion alternative:** Completely omitted; car and chicane render statically.
- **Performance considerations:** Disabled on tablet/mobile (`< 1024px`) for both clarity and GPU simplicity.

## 8. `Gear shifting`
- **Initial state:** Accelerating cleanly between `featured-work` sector bays.
- **Trigger:** Discrete normalized progress thresholds separating consecutive flagship cards.
- **Duration:** Tight micro-envelope mapped over a short scroll span (equivalent to `~0.18s`–`0.25s` visual crispness).
- **Easing:** Sharp dip-and-release (`power3.out`).
- **Movement:** Barely perceptible `0.6deg` forward-then-rearward pitch nod + crisp momentary exhaust stroke break evoking a classic manual shift.
- **Completion state:** Settles back to clean `Acceleration` stride.
- **Reverse behaviour:** Subtle nod resolves cleanly in reverse without jarring snapping.
- **Reduced-motion alternative:** Omitted.
- **Performance considerations:** Purely scrubbed transform on `#car-chassis`; zero audio, zero layout cost.

## 9. `Pit stop`
- **Initial state:** Approaching the `#collaborations` parallel pit-lane merge.
- **Trigger:** Scroll entering the pit-lane zone (`data-road-anchor="collaborations"`).
- **Duration:** Scroll-progress coupled dwell feel along the parallel straight (no scroll locking or hijacking!).
- **Easing:** Gentle `power1.inOut` deceleration into parallel lane and smooth exit merge back to main line.
- **Movement:** Car shifts smoothly into the parallel lane alongside the upstream/collaborative attribution marker, pauses relative visual pitch (`0deg`), displays subtle hairline bay alignment tick, then merges cleanly back onto main centerline.
- **Completion state:** Rejoins primary track heading toward `#capabilities`.
- **Reverse behaviour:** Unmerges back through pit lane cleanly when scrolling upward.
- **Reduced-motion alternative:** Static parallel bracket lane visually connects collaborative cards with zero car motion.
- **Performance considerations:** Achieved via smooth road path branching + scrubbed motion — **never** traps user scroll position.

## 10. `Final lap`
- **Initial state:** Exiting `#capabilities` telemetry straight toward `#contact`.
- **Trigger:** Scroll entering final ~15% of document height.
- **Duration:** Scroll-progress coupled down to `progress === 1`.
- **Easing:** Clean steady cruise transitioning smoothly into `Braking` deceleration right before the checkered finish bar.
- **Movement:** Road straightens decisively; car aligns horizontally/vertically beside finish bay, slows wheel rotation proportionally to bottom of page, and executes a dignified final settle at `Idle`.
- **Completion state:** Parked cleanly beside contact links and colophon; zero infinite loops running at footer.
- **Reverse behaviour:** Scrolling upward cleanly launches back up the telemetry straight in reverse.
- **Reduced-motion alternative:** Car displayed parked statically at finish/hero anchor; checkered finish line crisp and still.
- **Performance considerations:** Final rest state consumes zero CPU/GPU resources.
