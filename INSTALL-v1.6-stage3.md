# EnergySphere v1.6 — Stage 3 install guide

Stage 3 adds the **Equipment Encyclopedia**, **Safety** and **Energy Transition** sections.
It is additive: **no existing files are overwritten** and **no new npm packages** are needed.

## 1. Extract
```bash
git checkout -b feature/stage3-knowledge
# from the project root (the folder containing package.json and src/)
unzip -n energysphere-v1.6-stage3.zip -d .
```
`-n` = never overwrite. Every path in this ZIP is new, so nothing from Stage 1/2 is touched.

## 2. Add navigation (2 small manual edits)
Your Header already shows 8 links, so add **one** header link and put the rest in the footer.

**`src/components/layout/navLinks.ts`** — add one entry, copying the shape of the existing objects
(e.g. `{ href: "/equipment", label: "Equipment" }`).

**Footer** — add links to `/safety` ("Safety") and `/transition` ("Energy Transition").

All four knowledge areas are also cross-linked by the new `KnowledgeHubNav` strip on every Stage 3 page.

### Optional: show the hub strip on Academy pages too
In `src/app/academy/page.tsx` and `src/app/academy/[topic]/page.tsx`:
```tsx
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
// …place <KnowledgeHubNav /> directly under the hero section
```

## 3. Run and verify
```bash
npm run dev
npm run lint
npm run build
```

### Test checklist
- [ ] `/equipment` — search ("valve", "catalyst"), segment chips, category dropdown, "Safety-critical only", Reset on empty results
- [ ] All 18 detail pages build statically (check `npm run build` output for `/equipment/[slug]`)
- [ ] Schematics render on: `/equipment/blowout-preventer`, `/equipment/three-phase-separator`, `/equipment/centrifugal-compressor`, `/equipment/floating-roof-tank`
- [ ] `/equipment/does-not-exist` → 404
- [ ] `/safety` — sticky section nav, bow-tie, layers of protection and hierarchy diagrams scroll horizontally on a phone
- [ ] `/transition` — stat cards link to sources, charts render, lever table scrolls on mobile
- [ ] "Learn the … process" links go to the matching `/academy/<segment>` module
- [ ] Sticky sub-nav sits just under the header (`top-14` = 56px; adjust if your header height changed)

## 4. If something fails
| Symptom | Likely fix |
|---|---|
| `Cannot find module '@/…'` | Confirm `tsconfig.json` has `"paths": { "@/*": ["./src/*"] }` |
| Images 404 | Confirm files exist in `public/images/stage3/` |
| Tailwind classes missing (v3 only) | Ensure `content` in `tailwind.config` includes `./src/**/*.{ts,tsx}` |
| Type error on `params` | Pages use Next 15 async `params` (same pattern as Stage 2) |

## 5. Before a formal demo
- Re-check the four transition statistics against their linked sources (IEA, World Bank).
- Incident summaries (Piper Alpha, Texas City, Deepwater Horizon) are condensed from public investigations — skim the linked CSB reports to confirm wording.
- Equipment "operating window" values are typical orientation figures and are labelled as such on the page.
- All six photos are AI-generated illustrations (credited in the hero caption).
