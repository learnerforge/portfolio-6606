# 05 — Engineering Case-Study Project Card Redesign

> **Goal:** Upgrade `DEF-04` — transform generic bordered text boxes into distinctive, museum-grade **engineering case studies** while keeping the strict monochrome Swiss editorial aesthetic.

---

## 1. Case-Study Card Anatomy

```text
+----------------------------------------------------------------------+
|  [01 / PUSH-TO-GITHUB]                                [MIT]  [2026]  |
+----------------------------------------------------------------------+
|  +----------------------------------------------------------------+  |
|  |   PROJECT-SPECIFIC MONOCHROME TECHNICAL VISUAL (16:7 SVG)      |  |
|  |   Crisp architectural schematic / pipeline / system diagram    |  |
|  +----------------------------------------------------------------+  |
|                                                                      |
|  URGithub                                                            |
|  PROBLEM  Local repos drift, risk secret leaks, & lose sync state.  |
|  SOLUTION Zero-dep Python safety layer enforcing scan → fast-fwd →   |
|           exact-SHA push → remote verify → journaled HTML report.    |
|                                                                      |
|  KEY ENGINEERING                                                     |
|  · Fail-closed outgoing binary & secret history checks               |
|  · Credentialed URL stripping & CI/CodeQL automation                 |
|  ------------------------------------------------------------------  |
|  [Python] [Git CLI] [GitHub Actions]               Repository ↗      |
+----------------------------------------------------------------------+
```

### Mandatory Elements
1. **Identity & Sector Index** (`01 / repo-name`, license badge, verified push year).
2. **Project-Specific Visual** (lightweight inline monochrome `<svg>` schematic — **unique to every project**, zero generic stock photos, crisp at `1x`–`3x` DPR, `≤ 2 KB` each!).
3. **Name + Problem / Solution Pair** (concise factual engineering framing using only `VERIFIED` claims from `docs/developer-profile/`).
4. **Key Implementation Achievements** (2–3 concrete bullets, zero fabricated metrics!).
5. **Tech Stack Row + Repo / Live Links** (`rel="noopener noreferrer"`).

---

## 2. Project-Specific Visual Blueprints (Tier 1 Featured & Key Builds)

| Project | Bespoke Monochrome Schematic Concept (Inline SVG) |
| --- | --- |
| **URGithub (`push-to-github`)** | Minimal horizontal safety-gate pipeline diagram: `SCAN → VALIDATE → FF-SYNC → SHA-PUSH → VERIFY → REPORT` with lock/check nodes |
| **ANIME-MIND (`Anime-AI`)** | Isometric-free **stacked 2.5D depth-layer plane diagram**: `KEYS → DEPTH → MATTE → PLATES → PARALLAX → QC → MP4` with clean layer bars |
| **OPP-Track** | Split data-pipeline & filterable UI wireframe: `SCRAPERS → CANONICAL JSON → AUDIT GATE → CATALOGUE UI` with subtle node counts |
| **AI GitHub Repo Analyzer** | Minimal 9-spoke **monochrome radar/dimension ring** representing the 9 deterministic scoring dimensions (no fake numbers!) |
| **PathForge AI (`Roadmaps-generator`)** | Clean directed **prerequisite node graph** (8–10 crisp nodes & curved edges symbolizing interactive roadmap.sh paths) |
| **Regain (`research-regain-windows`, collab)** | Minimal **focus-shield / policy enforcement flow diagram** (`POLICY → HOSTS/APPLOCKER → RECOVERY`) clearly marked `Collaborative Fork` |
| **Remote Mouse (`Remote_Mouse`)** | Minimal phone-outline touchpad + WebSocket wave ticks connecting to laptop outline |
| **Responsive 2D Character** | Minimal **spring-damper curve & state-machine cycle** (`IDLE ↔ TRACK ↔ HOP`) honoring the C++17 codebase |
| **CampX Replica (`CAMPUS_WEBSITE`)** | Crisp monochrome multi-role wireframe grid (`ADMIN / FACULTY / STUDENT`) labeled `Mock UI Replica` |
| **GATE DA 2027** | Minimal **structured study matrix** (grid of probability / linear algebra / ML topic tiles) |

---

## 3. Interaction & Hover/Focus States (Zero Heavy Effects)

- **Rest:** `#FFFFFF` surface, `1px solid #D8D8D4` hairline border, zero drop shadow.
- **Hover / `:focus-within`:** Crisp border darkening (`#111111`), ultra-subtle `1px` line stroke shift inside the SVG schematic (disabled under `prefers-reduced-motion`).
- **Road Clearance:** Cards never allow `#journey-car` to float diagonally across titles or interactive link rows — road transitions weave **between** card bands and along outer safe margins.
