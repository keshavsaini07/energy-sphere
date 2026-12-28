# EnergySphere v1.7 — Stage 4 install guide

Stage 4 adds **People & User Stories**, **Business Impact** (with 3 calculators) and a **Video Library**,
and connects them into the Stage 3 pages. **No new npm packages.**

## 1. Extract (overwrite mode)
```bash
git checkout -b feature/stage4-impact
unzip -o energysphere-v1.7-stage4.zip -d .
```
`-o` is needed because 4 **Stage 3** files are updated (listed below). No Stage 1 or Stage 2 files are touched.

| Updated Stage 3 file | Change |
|---|---|
| `src/data/knowledge/media.ts` | +3 Stage 4 images |
| `src/components/knowledge/KnowledgeHubNav.tsx` | +3 links: Videos, People & Stories, Business Impact |
| `src/app/safety/page.tsx` | New "Watch" section with 3 CSB investigation videos |
| `src/app/equipment/[slug]/page.tsx` | "Watch it in action" section on 9 equipment pages |

## 2. Navigation (manual)
- Header: consider replacing a lower-priority link with **Business Impact** (`/business`) — it is the strongest demo page.
- Footer: add `/stories` ("People & Stories") and `/videos` ("Videos").

## 3. Optional: home-page upgrade
In `src/app/page.tsx`:
```tsx
import { ImpactTeaser } from "@/features/home/ImpactTeaser";
// …place <ImpactTeaser /> between two existing sections
```

## 4. Run and verify
```bash
npm run dev
npm run lint
npm run build
```

### Test checklist
- [ ] `/stories` — persona tabs work by click **and** keyboard (← → Home End); acceptance criteria expand; equipment links open
- [ ] `/stories` story map scrolls horizontally on a phone
- [ ] `/business` — all 3 calculators update live; empty / negative / huge values show an error message, never `NaN`
- [ ] Crack spread example values → **$25.20/bbl**; downtime example → **$1.9M**; PdM example → **22.5 months** payback
- [ ] "Reset to example values" works on each calculator
- [ ] `/videos` — topic filters; thumbnail shows; video plays only after clicking
- [ ] `/equipment/blowout-preventer` and `/equipment/lng-liquefaction-train` show a "Watch it in action" section
- [ ] `/safety` shows the new Watch section in the sticky nav

## 5. Notes
- **Lint:** `LiteYouTube.tsx` uses a plain `<img>` for YouTube thumbnails, with an inline `eslint-disable` comment, so no `next.config` change is needed.
  If you prefer `next/image`, add `i.ytimg.com` to `images.remotePatterns`.
- **Content-Security-Policy:** if you have one, allow `img-src i.ytimg.com` and `frame-src www.youtube-nocookie.com`.
- **Releases:** stories are tagged MVP / P1 / P2. If your roadmap uses different labels, change the `Release` type in `src/types/impact.ts` and the tags in `src/data/knowledge/personas.ts`.
- **Personas** use fictional names and are labelled as illustrative.
- **Calculator defaults** are example values, not live prices — the page says so.
