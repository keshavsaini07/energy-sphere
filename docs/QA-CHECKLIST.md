# EnergySphere — final QA checklist (v1.8)

Run in this order. Tick every box before a formal demo.

## 1. Automated (5 min)
```bash
node scripts/audit-site.mjs      # 0 errors required; review warnings
npm run lint
npm run build                    # must finish with no type errors
npm run start                    # test the production build, not dev mode
```
- [ ] Audit: **0 errors** (it scans Stage 1 & 2 code too — fix anything it reports there)
- [ ] Build output lists `/equipment/[slug]` as static (●/SSG) with 18 paths

## 2. Lighthouse (Chrome DevTools → Lighthouse, mode "Navigation", device "Mobile")
Run on: `/`, `/academy/refining`, `/equipment/blowout-preventer`, `/business`, `/videos`.

| Category | Target |
|---|---|
| Performance | ≥ 85 on mobile |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |

If Performance is low, the usual cause is a hero image without `priority`/`sizes`, or a large PNG — the audit's `asset-size` rule lists them.

## 3. Accessibility (axe DevTools browser extension, free)
- [ ] 0 "critical" or "serious" issues on the 5 pages above
- [ ] **Keyboard only** (unplug the mouse): Tab from the top of `/business`
  - first Tab shows "Skip to main content"
  - every link, chip, tab, calculator field and button shows a visible focus ring
  - persona tabs on `/stories` move with ← → Home End
  - video plays with Enter/Space
- [ ] Screen reader (Windows Narrator: Win + Ctrl + Enter): change a calculator value — only the headline result is announced
- [ ] Windows Settings → Accessibility → Visual effects → Animation effects **off**: cards no longer lift on hover

## 4. Responsive (DevTools device toolbar)
Check widths **320, 375, 768, 1024, 1440 px** on every main page:
- [ ] No horizontal page scroll (only diagrams/tables scroll inside their own box)
- [ ] Sticky sub-navs sit directly under the header and don't cover section headings when you click an in-page link
- [ ] Hero text readable over images; stat tiles wrap cleanly
- [ ] Calculators stack inputs above results on phones

## 5. Content
- [ ] Spot-check 5 external source links (IEA, World Bank, CSB) open correctly
- [ ] Calculator examples: downtime **$1.9M**, crack spread **$25.20/bbl**, PdM payback **22.5 months**
- [ ] Every AI-generated hero image shows the "Illustration generated with Microsoft Copilot" credit
- [ ] Personas are labelled as illustrative / fictional

## 6. Cross-browser
- [ ] Edge, Chrome, Firefox (desktop) · Safari on iPhone or Chrome on Android
