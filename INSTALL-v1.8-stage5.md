# EnergySphere v1.8 — Stage 5 (final pass) install guide

Stage 5 is a quality pass: accessibility, contrast, motion, performance, SEO and a whole-project audit tool.
**No new npm packages.**

## 1. Extract
```bash
git checkout -b feature/stage5-final-pass
unzip -o energysphere-v1.8-stage5.zip -d .
```
`-o` overwrites updated Stage 3/4 files (see CHANGELOG). Files under `optional/` are **not** active until you copy them.

## 2. Three small manual edits to Stage 1 files

**a) Skip link** — `src/app/layout.tsx`
```tsx
import { SkipLink } from "@/components/a11y/SkipLink";
// first child inside <body>:
<SkipLink />
```

**b) Check for nested `<main>`** — if `layout.tsx` wraps `{children}` in `<main>`, change that tag to `<div>`.
All Stage 3–5 pages render their own `<main id="main-content">`. The audit reports this as `nested-main` if it applies.
For Stage 1/2 pages (home, academy, industry), add `id="main-content"` to their `<main>`.

**c) Reduced motion** — append `optional/reduced-motion.css` to `src/app/globals.css`.

## 3. Add the audit command
In `package.json` → `"scripts"`:
```json
"audit:site": "node scripts/audit-site.mjs"
```
Then run `npm run audit:site` and fix any **errors** it reports in Stage 1/2 code.

## 4. Optional SEO
If you don't already have them, copy:
- `optional/src/app/sitemap.ts` → `src/app/sitemap.ts`
- `optional/src/app/robots.ts` → `src/app/robots.ts`

Set `NEXT_PUBLIC_SITE_URL` before deploying.

## 5. Verify
Follow `docs/QA-CHECKLIST.md`. Rehearse with `docs/DEMO-SCRIPT.md`.
