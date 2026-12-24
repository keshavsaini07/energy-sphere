# Changelog — v1.6 (Stage 3: Equipment, Safety, Energy Transition)

## New routes
| Route | Purpose |
|---|---|
| `/equipment` | Encyclopedia hub with interactive search and filters |
| `/equipment/[slug]` | 18 statically generated asset pages |
| `/safety` | Process safety, major-incident lessons, barriers, PSM, permits |
| `/transition` | Emissions, methane, flaring, decarbonisation levers, CCS, hydrogen |

## Equipment covered (18)
- **Upstream (6):** Drilling rig, Blowout preventer, Wellhead & Christmas tree, Artificial lift, Three-phase separator, FPSO
- **Midstream (4):** Centrifugal compressor, Pipeline & pigging, Floating-roof tank, LNG liquefaction train
- **Refining (5):** Crude distillation column, Fired heater, FCC unit, Hydrotreater, Flare system
- **Distribution (2):** Loading gantry, Road tanker
- **Marketing (1):** Fuel dispenser & underground tank

Each page includes: how it works, components, operating window, failure modes + detection, maintenance, safety, cost drivers, downtime impact, sensors, digital use cases, standards, related equipment and an Academy link.

## New diagrams (inline SVG, 8)
BOP stack · Three-phase separator · Floating-roof tank · Compressor train with anti-surge loop · Bow-tie · Layers of protection · Hierarchy of controls · CCS chain
Plus 2 data charts: share of energy-related emissions, and methane by fuel.

## New files
```
public/images/stage3/            6 WebP images (AI-generated)
src/types/equipment.ts
src/data/equipment/              index.ts, upstream.ts, midstream.ts, downstream.ts
src/data/knowledge/              media.ts, segments.ts, safety.ts, transition.ts
src/components/knowledge/        KnowledgeHubNav, KnowledgeHero, Section, DiagramFrame
src/features/equipment/          components/ (EquipmentCard, EquipmentExplorer), schematics/
src/features/safety/diagrams/
src/features/transition/diagrams/
src/app/equipment/, src/app/safety/, src/app/transition/
```

## Modified files
None. Navigation changes are a manual edit (see INSTALL).

## Data sources (checked December 2026)
- IEA, *Emissions from Oil and Gas Operations in Net Zero Transitions* (2023): 5.1 Gt CO₂-eq, just under 15% of energy-related GHG; product use ~40%
- IEA, *Global Methane Tracker 2026*: 124 Mt fossil methane (oil 45, coal 43, gas 36)
- World Bank, *Global Gas Flaring Tracker* (June 2026): 167 bcm flared in 2025, ~US$54 bn, ~429 Mt CO₂-eq; top 9 countries 83%
- IEA (2025): just over 50 Mt CO₂ capture capacity in operation (Q1 2025); ~430 Mt/yr pipeline by 2030

## Validation done
- Strict TypeScript check passed against stub Next.js/React types (real `npm run build` still required)
- All 18 slugs unique; all related-equipment links resolve
- All 8 SVG diagrams rendered to PNG and visually checked; label collisions fixed
