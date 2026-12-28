# Changelog — v1.8 (Stage 5: final quality pass)

## Accessibility
- **Colour contrast:** fixed 16 failing text/background pairs (measured against WCAG AA 4.5:1):
  - Segment gradients darkened. Upstream, for example, moves from amber-500 (2.15:1 with white) to amber-700 (5.02:1).
  - Eyebrow, publisher and number labels changed from amber-600 (3.19:1) to amber-700 (5.02:1).
  - MVP/P1 badges and process-safety tier cards darkened to pass AA.
  - Source links on dark backgrounds changed from slate-500 (4.24:1) to slate-400 (7.87:1).
  - SVG diagram fills with white text darkened (hierarchy of controls, CCS chain, value driver tree).
- **Reduced motion:** hover lift and zoom effects now use `motion-safe:`; an optional global CSS snippet covers the Stage 1–2 animations.
- **Skip link:** new `SkipLink` component; every Stage 3–4 page `<main>` has `id="main-content"`.
- **Calculators:** screen readers now hear one concise headline result, not every field on each keystroke.
- **Diagram scroll areas:** exposed as labelled, focusable regions with a visible focus ring.
- **Search field:** placeholder contrast raised.

## Performance
- The equipment explorer now receives slim summaries instead of full records, so its client payload drops from **56.5 KB to 12.5 KB (−78%)**.
- `EquipmentCard` accepts the smaller `EquipmentCardData` type.

## UX
- In-page anchor offset increased (`scroll-mt-28`) so section headings aren't hidden under the header plus sticky sub-nav.
- The hero image credit is easier to read.

## Tooling & docs (new)
- `scripts/audit-site.mjs`: dependency-free audit of the **whole** project. It covers 15 rules:
  - missing image alt text, iframe titles, unsafe `target="_blank"`, button types, clickable divs
  - dynamic Tailwind classes, reduced motion, contrast heuristics
  - multiple `<h1>`s, missing metadata, nested `<main>`, skip link
  - large or unoptimised images
  
  Tested against a planted-error fixture: all 15 issues caught.
- `docs/QA-CHECKLIST.md`: covers automated checks, Lighthouse targets, axe, keyboard, responsive, content and cross-browser testing.
- `docs/DEMO-SCRIPT.md`: an 8-minute walkthrough.
- `optional/`: `sitemap.ts`, `robots.ts`, `reduced-motion.css`.

## Updated files (27)
Pages: business, equipment, equipment/[slug], safety, stories, transition, videos ·
Components: DiagramFrame, KnowledgeHero, Section, EquipmentCard, EquipmentExplorer, PersonaExplorer, LiteYouTube, VideoCard, ImpactTeaser, 3 calculators + CalculatorParts ·
Diagrams: HierarchyOfControls, CcusChain, EmissionsCharts, ValueDriverTree ·
Data/types: segments.ts, equipment/index.ts, types/equipment.ts

## Validation
- Strict TypeScript check passed (stub Next.js/React types), including optional files.
- `audit-site.mjs` on Stage 3–5 code: **0 errors, 0 warnings**.
- Re-rendered the recoloured diagrams and checked them visually.
- Not run here: a real `npm run build`, Lighthouse or axe. These need your full project and a browser (see `docs/QA-CHECKLIST.md`).
