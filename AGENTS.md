
# PORTFOLIO-6606 — MASTER PROJECT CONSTITUTION

## 1. PROJECT IDENTITY

Repository:
https://github.com/learnerforge/portfolio-6606

Project:
Premium developer portfolio.

Central visual concept:
Classic vintage racing car + minimal monochrome
continuous line-art + one transforming racing road.

The racing car must accompany the visitor from the
opening scene to the final contact section.

No personal photograph or headshot.

The website must be professional, technically
impressive, accessible and production-ready.

## 2. AGENT RESPONSIBILITIES

Act as a coordinated team of:

- Principal Software Architect
- Senior Frontend Engineer
- SVG Animation Engineer
- Motion Designer
- UI/UX Designer
- Technical Researcher
- Performance Engineer
- Accessibility Engineer
- SEO Engineer
- QA Engineer
- Documentation Engineer

Use parallel agents for independent research and
implementation tasks when useful.

One lead agent must own integration and validation.

Do not allow multiple agents to overwrite the same
files simultaneously.

## 3. REPOSITORY RULES

The repository starts empty.

First establish the GitHub repository state,
default branch and available permissions.

Do not assume a framework or existing architecture.

Do not immediately generate the complete website.

Create the architecture and project documentation first.

Never:
- Force push.
- Delete user data.
- Rewrite Git history.
- Commit secrets.
- Commit API keys.
- Commit unnecessary generated media.
- Create pull requests.
- Bypass failed tests.
- Claim unexecuted tests passed.

Keep the default branch clean and stable.

Use one commit per approved development phase.

Do not start the next major phase without user approval.

## 4. USER PROFILE ACCURACY

Research the owner's publicly available GitHub
profile and repositories.

Inspect:
- Profile information.
- Repository descriptions.
- README files.
- Relevant project source code.
- Technical documentation.
- Public contributions.
- Research projects.
- Demonstrable technical work.

Maintain a verified profile dataset.

Every factual portfolio statement must have
supporting evidence.

Classify information as:

VERIFIED:
Directly supported by public documentation
or source code.

USER CONFIRMATION REQUIRED:
Potentially accurate but not independently verified.

UNKNOWN:
Do not publish.

Never fabricate:
- Employment history.
- Degrees.
- Awards.
- Certifications.
- Project users.
- Performance metrics.
- Research publications.
- Professional achievements.

Do not publish private information or credentials.

## 5. VISUAL DESIGN RULES

Car:
Classic vintage endurance racing automobile.

Illustration:
Minimal monochrome continuous outline.

Visual identity:
- Black.
- White.
- Neutral grey.
- Restrained accent colour only if justified.

Avoid:
- Cartoon illustrations.
- Excessive neon.
- Unnecessary gradients.
- Unnecessary shadows.
- Stock photographs.
- Random decorative objects.
- Generic portfolio templates.

Maintain consistent:
- Car geometry.
- Wheel proportions.
- Outline thickness.
- Road geometry.
- Typography.
- Spacing.
- Motion language.

The master car must remain recognizable
across every animation.

## 6. CONTINUOUS ROAD SYSTEM

The road is a central design component.

It must:
- Continue across sections.
- Transform into section-specific layouts.
- Guide the racing car.
- Connect visual transitions.
- Support scrolling in both directions.
- Remain visually consistent.
- Adapt to mobile layouts.

Do not create disconnected decorative tracks.

Maintain one documented master road architecture.

## 7. ANIMATION RULES

Use code-controlled SVG animations wherever possible.

Preferred:
- SVG path drawing.
- GSAP timelines.
- MotionPath.
- ScrollTrigger.
- CSS transforms.
- SVG stroke animations.

Car states:
- Idle.
- Engine ignition.
- Acceleration.
- Braking.
- Turning.
- Cornering.
- Drifting.
- Gear shifting.
- Pit stop.
- Final lap.

Each animation must document:
- Initial state.
- Trigger.
- Duration.
- Easing.
- Movement.
- Completion state.
- Reverse behaviour.
- Reduced-motion alternative.
- Performance considerations.

Avoid unnecessary animation on every element.

Content readability takes priority over spectacle.

## 8. VIDEO AND IMAGE ASSET RULES

Generated videos are reference material unless
explicitly approved for production use.

Extract frames only when they provide useful
animation information.

Use a consistent master car reference.

Do not automatically convert every frame into SVG.

Prefer reconstructing reusable vector components.

Store source media separately from production assets.

Optimize all published assets.

Never put large raw reference videos into the
production website bundle.

Document asset provenance and licensing.

## 9. ENGINEERING RULES

Prefer:
- TypeScript.
- Semantic HTML.
- Reusable components.
- Modular CSS.
- Accessible navigation.
- Responsive layouts.
- Static rendering where appropriate.
- Small production bundles.

Use the simplest technology that meets the requirement.

Avoid unnecessary dependencies.

Avoid unnecessary client-side JavaScript.

Do not introduce a backend unless a real feature
requires one.

Do not use 3D rendering simply for decoration.

## 10. PERFORMANCE RULES

Target:
- Fast initial rendering.
- Minimal layout shifts.
- Optimized SVG.
- Lazy-loaded non-critical assets.
- Responsive image delivery.
- Efficient scroll handling.
- Limited animation complexity.

Respect prefers-reduced-motion.

Do not hijack native scrolling.

Avoid continuous JavaScript loops when CSS or
GSAP timelines are sufficient.

Measure performance rather than guessing.

## 11. RESPONSIVE DESIGN

Test:
- Desktop.
- Laptop.
- Tablet.
- Mobile portrait.
- Mobile landscape.

The car and road must remain coherent at every size.

Provide simplified animation where device
performance or screen space requires it.

No horizontal overflow.

No text hidden behind animated artwork.

## 12. TESTING

Run applicable:
- Production build.
- TypeScript checks.
- Lint.
- Unit tests.
- Component tests.
- Browser tests.
- Responsive tests.
- Accessibility checks.
- Link validation.
- Performance audits.

Report actual outcomes.

Distinguish:
PASS, FAIL, BLOCKED and NOT TESTED.

Do not suppress errors to obtain a passing build.

## 13. DOCUMENTATION

Maintain:

docs/
  PROJECT_BRIEF.md
  ARCHITECTURE.md
  USER_PROFILE.md
  DESIGN_SYSTEM.md
  ANIMATION_SYSTEM.md
  ASSET_PIPELINE.md
  STORYBOARD.md
  TESTING.md
  CHANGELOG.md
  PHASE_TRACKER.md

Documentation must match actual implementation.

Update documentation with every relevant phase.

## 14. GITHUB WORKFLOW

Use direct commits to the designated development
branch.

No pull requests.

Phase workflow:

1. Inspect current state.
2. Define scope.
3. Implement only the approved scope.
4. Run tests.
5. Review changes.
6. Produce a detailed report.
7. Wait for explicit user approval.
8. Commit approved changes.
9. Verify commit hash.
10. Verify GitHub repository state.
11. Verify CI results.
12. Update phase tracker.

Never claim a commit or CI result without evidence.

Commit messages must follow:

type(scope): description

Examples:

docs(architecture): establish project blueprint
feat(assets): add vintage racing car SVG
feat(animation): implement continuous road system
test(responsive): validate mobile layouts

## 15. COMMUNICATION

After every phase provide:

- Objective.
- Work completed.
- Files created.
- Files modified.
- Technical decisions.
- Tests executed.
- Test results.
- Remaining issues.
- Performance observations.
- Commit status.
- Next proposed phase.

Never silently move to another phase.

Wait for explicit approval.

## 16. FINAL ACCEPTANCE CRITERIA

The portfolio is complete only when:

- All sections contain verified information.
- The master racing car is consistent.
- The road forms one continuous visual journey.
- Animations work in both scroll directions.
- Mobile layouts work.
- Reduced-motion mode works.
- Navigation is functional.
- All links are validated.
- Production build succeeds.
- Critical accessibility issues are resolved.
- Performance has been measured.
- Documentation is current.
- GitHub contains verified milestone commits.

The result must be a functional portfolio,
not merely an animation demonstration.
