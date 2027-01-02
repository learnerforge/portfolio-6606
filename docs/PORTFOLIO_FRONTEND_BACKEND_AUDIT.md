# Portfolio Frontend & Backend Audit

**Repository:** https://github.com/learnerforge/portfolio-6606  
**Audit date:** 2027-01-02  
**Scope:** Current source structure, public content model, UI sections, 3D asset delivery, automation, accessibility and deployment pipeline. This is a source-and-CI audit, not a claim that every browser/device behaviour was manually tested.

## 1. Executive assessment

The repository already has a useful static-site foundation. The next development phase should **not** begin with a framework rewrite or a new database. It should make the site more useful as a hiring / research / project-verification surface by improving content architecture, case-study depth, navigation and proof.

The highest-priority blockers are:

1. The portfolio has no professional experience, courses, achievements or event timeline section despite now having verified evidence for these records.
2. The latest observed UI source does not mount the master road or master car components, while the E2E suite expects them. The most recent observed workflow run failed in eight E2E tests.
3. The accessibility suite reports serious colour-contrast violations in the principles section.
4. The hero loads a 12.75 MB GLB model on idle; this needs a measured asset budget and progressive loading.
5. The project cards are useful summaries but do not yet provide full case-study detail, contribution scope, outcomes, limitations or proof links.

## 2. Existing architecture — verified from source

### Frontend

- Astro 7 with TypeScript.
- Static output (output: 'static') deployed through GitHub Pages under /portfolio-6606.
- GSAP 3.15.1 and Three.js 0.188.0 are installed.
- Current page imports seven sections: Hero, About, Featured Projects, Lab Builds, Collaborations, Capabilities and Contact.
- Data is maintained in TypeScript modules: src/data/profile.ts, src/data/projects.ts and src/data/capabilities.ts.
- Project cards render title, repository name, summary, license / collaboration badge, technology list, highlights for non-compact cards, repository link and optional live link.
- The hero includes an interactive Three.js car stage with a static image fallback.

### Backend / data layer

There is **no application backend** in the current portfolio. There is no database, authentication system, CMS, server API or server-side contact handler. The site is a static portfolio assembled at build time from local data.

This is currently a sensible architecture. A portfolio does not need a database just to display projects, experience, events or certificates. Introducing a backend now would increase maintenance and security surface without a demonstrated requirement.

### Automation and tests

The GitHub Actions workflow runs:

1. npm ci
2. Astro and TypeScript checks
3. Standalone typecheck
4. Unit tests
5. Production build
6. Playwright E2E and axe-core accessibility tests
7. GitHub Pages deployment (only if verification passes)

This is a good deployment gate in principle. It must be treated as a real gate: do not bypass or soften failing tests just to publish.

## 3. Current content and information architecture

The current page has these sections:

| Current section | Existing purpose | Missing information |
|---|---|---|
| Hero | Name, role tagline, 3D car, selected-work and contact links | Clear target roles, concise value proposition, optional verified résumé download |
| About | Education, approach, principles and current focus | Professional experience summary and evidence-backed career narrative |
| Selected Engineering Work | Five featured projects | Individual case studies with problem, role, architecture, outcomes and limitations |
| Lab Builds & Foundations | Four smaller projects / study records | Clear distinction between completed builds, ongoing learning and experiments |
| Collaborative & Forked Repositories | Four collaborative/forked projects | Specific contribution evidence, PR links and exact ownership boundaries |
| Technical Evidence | Four skill groups with repository links | Skill proficiency is not measured; show implementation evidence rather than unsupported skill levels |
| Finish Line & Links | GitHub, LinkedIn and profile links | Résumé / contact route and clear next action |

There is no Experience, Education detail, Courses, Certifications, Achievements, Hackathons or Events section.

The current curated grid contains 13 records: 5 featured, 4 lab/foundation and 4 collaborative/forked entries. This is a selected showcase, not a complete mirror of all public repositories.

## 4. Content model changes required

Do not overload projects.ts with employment and event records. Create separate, typed content domains:

- src/data/experience.ts: employment and internship records.
- src/data/achievements.ts: certificates, verified build challenges, hackathon participation and awards.
- src/data/education.ts: degree and formal education records.
- src/data/learning.ts: completed courses and upcoming training.
- src/data/projects.ts: project catalogue only.

Every public record should carry:

- Stable id
- kind (employment, internship, course, hackathon, event, contributor-program, award)
- title, organization, concise public summary
- startDate, nullable endDate, datePrecision
- status (registered, applied, selected, in-progress, attended, completed, verified, awarded)
- evidenceStatus and private evidence reference
- Optional public credential, project, PR or event URL
- publish boolean and lastVerifiedAt
- Confidentiality / publication notes

Use strict runtime validation at build time (for example, Astro content collections or a small Zod schema if the dependency is justified). Fail the build for invalid dates, duplicate IDs, missing source URLs on public claims, or impossible status combinations.

**Important:** Private Gmail evidence must not be linked from the public website. Keep evidence references in the private working notes or owner-controlled records. Public credentials should be linked only when their verification URLs are safe and actually work.

## 5. Recommended frontend changes

### P0 — Evidence-backed professional timeline

Add an **Experience & Milestones** section between About and Selected Engineering Work.

Use a vertical chronological timeline with two visual lanes or filters:

- **Experience:** VRITTIFY AI — AI/ML Intern, 27 Sep–27 Dec 2026.
- **Verified programs and technical activity:** Honeywell Future Skills Edge completion, Google Cloud Arcade Build-a-thon verification (7 points), ISRO Bharatiya Antariksh Hackathon participation, Hacktoberfest Hack Day attendance, SWOC contributor selection and TCS iON course completion.
- **Upcoming:** IIRS–ISRO Course 197, scheduled 18–29 Jan 2027.

Status labels must be literal. Do not label registration as participation, selection as completed contribution, a points award as a hackathon win, or an upcoming course as completed.

### P0 — Restore the intended visual system and make CI truthful

- The current src/pages/index.astro imports Hero, About, Projects, Lab, Collaborations, Capabilities and Contact. It does not import MasterRoad.astro or MasterCar.astro.
- The current scrollExperience.ts queries .master-road-layer, but the page source does not mount that component.
- The E2E suite expects #master-car, #journey-car and a connected road. The latest observed run (2 Jan 2027, commit 856802e) failed eight E2E tests; five viewport tests failed because #master-car was absent. The bidirectional-scroll and reduced-motion car tests also failed.
- The axe-core test reported serious colour-contrast violations in the About principles section. Examples in the job log include text colours #d4d1d0 and #c7c5c4 against #f7f5f4, with contrast ratios of 1.39 and 1.58 rather than the required 4.5:1.
- Fix the component integration and contrast system before adding more scroll-linked animation. Keep the reduced-motion alternative fully readable and static.

### P1 — Project case-study pages

Add a route such as /projects/[slug] generated statically from the project dataset. Each featured project should have:

1. Problem and target user.
2. Why the problem matters.
3. Your exact role and ownership.
4. Architecture diagram and data flow.
5. Main engineering decisions and trade-offs.
6. Testing and reproducibility.
7. Measured outcomes, only where re-run or independently verified.
8. Known limitations and next steps.
9. Repository, live demo and relevant PR / commit links.

Project cards should remain concise; the case-study page carries the depth. Add filters for project type, stack and status only after the catalogue has enough structured records to justify them.

### P1 — Education and research

Add a compact education entry for the B.Tech CSE (AI & ML) programme at MGIT, without publishing student identifiers. Add research as a separate category from production projects. The current GeoKG research work should only be presented as a research project / work in progress until the paper is submitted or accepted; do not imply publication.

### P1 — Navigation and conversion

- Add Experience and Research anchors to the header.
- Add a verified résumé PDF only after it is current and checked.
- Keep LinkedIn and GitHub links visible.
- Provide one clear contact action. A simple mailto link is enough initially.
- Add a “Back to top” control only if the page length and usability tests justify it.

### P2 — Search, filters and accessibility

- Add accessible project filters only if the project archive grows.
- Ensure filters are keyboard-operable and expose active state.
- Provide visible focus, skip navigation, semantic landmarks and descriptive link names.
- The draggable 3D car must have a keyboard-operable alternative or be explicitly decorative with a separate accessible interaction-free representation.
- Test 320 px mobile width, 200% zoom, keyboard-only navigation, screen readers and reduced motion.

## 6. 3D and performance findings

- HeroGlassFan.astro loads /models/shotgun-mustang.glb and displays /images/hero-mustang-fallback.webp.
- The GLB in public/models/shotgun-mustang.glb is 12,751,208 bytes (~12.75 MB). The fallback WebP is 17,370 bytes.
- The repository also contains public/models/master-car.glb at 578,008 bytes. Inspect its visual fidelity and licensing before deciding whether it is the preferred production asset.
- The 3d-model/ directory contains additional source exports and binary assets. Avoid shipping duplicate source assets in the production bundle.
- The current hero boot path uses requestIdleCallback with a 600 ms timeout (or a short timer fallback), so the large GLB may begin loading soon after page idle. The static fallback helps first paint but does not remove transfer cost.
- The model source is licensed CC-BY-NC-SA-4.0. The footer currently credits Ddiaz Design and links the license, satisfying the visible attribution requirement. The license prohibits commercial use and requires share-alike treatment for adaptations; reassess rights before any commercial use or replacement / modification of the asset.

Recommendations:

1. Establish a production model budget; target a compressed hero model well below the current 12.75 MB, ideally around 1–2 MB if visual quality permits.
2. Use meshopt or Draco geometry compression and KTX2/Basis texture compression where appropriate.
3. Remove unused meshes, materials, animations and high-resolution textures.
4. Use a low-detail model for the initial interactive state and load the higher-detail model only after explicit interaction or intersection.
5. Keep a poster image and a non-WebGL fallback.
6. Do not load Three.js or the GLB for reduced-motion users or devices that cannot support WebGL.
7. Measure LCP, INP, CLS, total transfer size and GPU memory on desktop and mid-range mobile hardware.

The currently stored 12.75 MB GLB and 578 KB alternate GLB should be compared visually and technically before changing the hero asset. Confirm that any replacement has explicit portfolio/commercial-use rights and retain visible attribution where required.

## 7. Visual identity consistency

The current hero image and GLB are labelled as a 2022 Shotgun '67 Mustang Fastback. The master-car SVG and road components are separate assets, and the page currently does not mount the road/car components expected by the E2E tests.

The approved design direction is a vintage endurance-racing car inspired by the Porsche 917, rendered with restrained monochrome line art and one continuous road. Reconcile the hero model, fallback, master-car SVG, road geometry and motion path around one canonical vehicle. Do not keep multiple unrelated vehicle identities in the same experience.

## 8. Backend decision

### Do not build a full backend now

The current static Astro model is sufficient for:

- Project catalogue and detailed case studies
- Experience and event timeline
- Courses and certificates
- Research summaries
- Résumé and contact links
- SEO and structured data

A backend should be introduced only when a concrete feature requires it.

### If a contact form becomes necessary

Use one serverless endpoint, not a database-backed user system:

- Validate and length-limit all fields server-side.
- Use a honeypot and rate limiting; add a CAPTCHA only if abuse warrants it.
- Send the message through an email provider.
- Do not store message bodies unless required.
- Never expose provider API keys in client-side JavaScript.
- Add privacy disclosure and clear success / error states.

### If content editing becomes frequent

Use Git-based Markdown / Astro content collections first. A headless CMS is only justified if non-developers need to update content regularly. Avoid authentication, user accounts, a database, and an admin dashboard for a single-owner portfolio.

## 9. SEO, metadata and discoverability

The current base layout includes title, description, canonical URL, theme colour, favicon and basic Open Graph / Twitter metadata. Recommended additions:

- Open Graph image and Twitter large-image metadata.
- Person structured data (JSON-LD) with verified public profile links.
- CreativeWork / SoftwareSourceCode structured data on project case studies.
- Sitemap generation and a verified robots.txt policy.
- Unique title and description for each project route.
- Stable canonical URLs and correct GitHub Pages base-path handling.
- Meaningful preview images for shared project links.

Do not expose private email, phone number, institutional IDs or private certificate data in structured metadata.

## 10. Prioritized implementation roadmap

| Priority | Work package | Acceptance criteria |
|---|---|---|
| P0 | Evidence-backed content schema | Experience, courses, events and achievements have explicit statuses, provenance and publish flags; invalid data fails validation. |
| P0 | Experience & Milestones section | Timeline renders all approved public records chronologically and labels upcoming / selected / completed correctly. |
| P0 | Restore road + car integration | Exactly one master car and one road are mounted; E2E passes across desktop, laptop, tablet and mobile. |
| P0 | Accessibility repair | Axe-core has zero serious / critical violations; text contrast meets WCAG AA. |
| P1 | Project detail pages | Each flagship project has a complete case study with role, architecture, evidence, tests and limitations. |
| P1 | Project archive and filters | Search/filter works without client-heavy libraries and remains keyboard accessible. |
| P1 | Asset optimization | Hero model is compressed, lazy-loaded by visibility/interaction, and has a reliable fallback. |
| P1 | SEO enhancement | Sitemap, social preview image, JSON-LD and unique case-study metadata validate. |
| P2 | Resume/contact enhancements | Current downloadable résumé and accessible contact action; serverless form only if needed. |
| P2 | Content operations | One documented update workflow, automated schema checks and an evidence review date. |

## 11. Verification required before declaring the portfolio production-ready

**Workflow observation:** The code-changing commit 856802e (2 Jan 2027) passed Astro/TypeScript checks, standalone typecheck, unit tests and production build, but its Playwright E2E / axe-core step failed (8 failed, 1 passed). The primary failures were the absent #master-car element across five viewport checks, failed car-scroll / reduced-motion checks, and serious About-section contrast violations. Documentation-only runs 9 and 10 were cancelled by subsequent pushes; run 11 was pending at the time of this audit. Verify the latest run before treating this status as current.

- [ ] Confirm the latest workflow run after the documentation commits.
- [ ] Fix the missing master car / road integration and rerun all E2E tests.
- [ ] Fix the About-section colour contrast and rerun axe-core.
- [ ] Verify hero GLB loading, fallback, interaction and mobile GPU behaviour.
- [ ] Run Lighthouse on the deployed site and capture LCP, INP, CLS and transfer size.
- [ ] Verify all external repository, certificate and LinkedIn links.
- [ ] Test GitHub Pages base paths on every internal asset and route.
- [ ] Confirm no private or confidential information is published.
- [ ] Reconcile all public experience and achievement records against the evidence register.

**Current recommendation:** Build the evidence-backed content layer and repair the current CI / accessibility blockers before adding more animation or any backend.
