# Changelog — v1.7 (Stage 4: People, Business Impact, Video)

## New routes
| Route | Purpose |
|---|---|
| `/stories` | 6 personas, day-in-the-life timelines, before/after, 16 user stories with acceptance criteria, story map |
| `/business` | Segment business models, value driver tree, 3 calculators, 10-KPI glossary |
| `/videos` | 6 curated videos from official channels, filter by topic, click-to-load embeds |

## Personas & stories
| Persona (fictional) | Role | Segment | Stories |
|---|---|---|---|
| Ravi | Field Production Operator | Upstream | UP-01…03 |
| Aisha | Reliability Engineer | Midstream | MS-01…03 |
| Daniel | Refinery Planner & Economist | Refining | RF-01…03 |
| Meera | Terminal Supervisor | Distribution | DS-01…02 |
| Carlos | Retail Network Manager | Marketing | MK-01…02 |
| Grace | HSE & Process Safety Manager | Cross-cutting | HS-01…03 |

Releases: MVP 6 stories · P1 7 · P2 3.

## Calculators (pure functions in `calc.ts`, unit-tested)
1. **Cost of unplanned downtime** = lost bbl × (price − variable cost) + repair
2. **3-2-1 crack spread** = (2 × gasoline + 1 × diesel − 3 × crude) ÷ 3, in $/bbl (gasoline/diesel converted at 42 gal/bbl)
3. **Predictive-maintenance ROI**: failures avoided, net annual benefit, payback months, 3-year ROI

## Videos (official publishers)
USCSB: Deepwater Horizon Blowout Animation · Updated BP Texas City Animation · Anatomy of a Disaster
Shell: LNG process explained · How Refining Works (archive film)
Kinder Morgan: How are pipelines constructed?

## New diagram
Value driver tree (profit → 3 drivers → 9 operational levers → 9 digital levers).

## New files
```
public/images/stage4/                      3 WebP images (AI-generated)
src/types/impact.ts
src/data/knowledge/personas.ts, business.ts, videos.ts
src/features/stories/components/           PersonaExplorer, StoryMap
src/features/business/calculators/         calc.ts, CalculatorParts, 3 calculators
src/features/business/diagrams/            ValueDriverTree
src/features/videos/components/            LiteYouTube, VideoCard, VideoLibrary
src/features/home/ImpactTeaser.tsx          (optional home section)
src/app/stories/, src/app/business/, src/app/videos/
```

## Validation done
- Strict TypeScript check passed against stub Next.js/React types (run a real `npm run build`)
- Calculator unit tests pass, including zero/negative edge cases (no divide-by-zero)
- 16 unique story IDs; all story and video equipment links resolve; all YouTube IDs well-formed
- Value driver tree rendered and visually checked
