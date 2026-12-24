/**
 * Energy transition content (Stage 3). Figures checked December 2026.
 */

export interface SourcedStat {
  value: string;
  label: string;
  detail: string;
  source: { label: string; href: string };
}

export const transitionStats: SourcedStat[] = [
  {
    value: "5.1 Gt",
    label: "CO₂-eq from oil & gas operations (2022)",
    detail: "Producing, transporting and processing oil and gas — just under 15% of global energy-related GHG emissions.",
    source: { label: "IEA, Emissions from Oil and Gas Operations in Net Zero Transitions (2023)", href: "https://www.iea.org/reports/emissions-from-oil-and-gas-operations-in-net-zero-transitions" },
  },
  {
    value: "124 Mt",
    label: "Methane per year from fossil fuel operations",
    detail: "IEA estimate: oil 45 Mt, coal 43 Mt, natural gas 36 Mt.",
    source: { label: "IEA, Global Methane Tracker 2026 — Key findings", href: "https://www.iea.org/reports/global-methane-tracker-2026/key-findings" },
  },
  {
    value: "167 bcm",
    label: "Gas flared worldwide in 2025",
    detail: "Third consecutive annual rise; worth about US$54 billion and about 429 Mt CO₂-eq.",
    source: { label: "World Bank, Global Gas Flaring Tracker (June 2026)", href: "https://www.worldbank.org/en/programs/gasflaringreduction/publication/2026-global-gas-flaring-tracker-report" },
  },
  {
    value: "~50 Mt",
    label: "CO₂ capture capacity in operation (Q1 2025)",
    detail: "Project pipeline points to around 430 Mt per year of capture capacity by 2030.",
    source: { label: "IEA commentary, CCUS projects reaching new milestones (2025)", href: "https://www.iea.org/commentaries/ccus-projects-around-the-world-are-reaching-new-milestones" },
  },
];

/** Share of global energy-related GHG emissions (IEA, 2023 report on 2022 data). */
export const emissionsShare = [
  { label: "Oil & gas operations (Scope 1 & 2)", value: 15, note: "just under 15%" },
  { label: "Use of oil & gas products (Scope 3)", value: 40, note: "about 40%" },
];

/** IEA Global Methane Tracker 2026 — methane from fossil fuel operations, Mt/yr. */
export const methaneByFuel = [
  { fuel: "Oil", mt: 45 },
  { fuel: "Coal", mt: 43 },
  { fuel: "Natural gas", mt: 36 },
];

export const flaringFacts = {
  topCountriesShare: 83,
  topCountries: ["Russia", "Iran", "Iraq", "Venezuela", "Mexico", "Libya", "Algeria", "Nigeria", "United States"],
  source: { label: "World Bank, Global Gas Flaring Data", href: "https://www.worldbank.org/en/programs/gasflaringreduction/global-flaring-data" },
};

export interface DecarbLever {
  lever: string;
  how: string;
  scope: "Scope 1" | "Scope 1 & 2" | "Scope 3" | "Scope 1–3";
  maturity: "Proven" | "Scaling" | "Emerging";
  businessAngle: string;
}

export const decarbLevers: DecarbLever[] = [
  { lever: "Methane leak detection & repair (LDAR)", how: "Find and fix leaks with optical gas imaging, drones and satellites; replace gas-driven pneumatic devices.", scope: "Scope 1", maturity: "Proven", businessAngle: "Captured gas can be sold — many measures pay for themselves." },
  { lever: "Zero routine flaring", how: "Capture associated gas for sale, power or reinjection instead of burning it.", scope: "Scope 1", maturity: "Proven", businessAngle: "Monetises wasted gas; needs pipeline or processing infrastructure." },
  { lever: "Electrification of facilities", how: "Replace gas-turbine drivers with grid or renewable power, including power-from-shore offshore.", scope: "Scope 1 & 2", maturity: "Scaling", businessAngle: "High capex; cuts fuel gas use and carbon costs." },
  { lever: "Energy efficiency", how: "Heat integration, heater optimisation, steam-system and compressor upgrades.", scope: "Scope 1 & 2", maturity: "Proven", businessAngle: "Lower fuel bills — usually the cheapest tonnes to abate." },
  { lever: "Carbon capture & storage (CCS)", how: "Capture CO₂ from gas processing, hydrogen plants or heaters and inject it into deep formations.", scope: "Scope 1", maturity: "Scaling", businessAngle: "Uses subsurface skills; economics rely on carbon prices or incentives." },
  { lever: "Low-emission hydrogen in refineries", how: "Replace grey hydrogen used in hydrotreating with blue or green hydrogen.", scope: "Scope 1 & 2", maturity: "Emerging", businessAngle: "Refineries are already large hydrogen users — a ready demand anchor." },
  { lever: "Renewable fuels", how: "Produce renewable diesel and sustainable aviation fuel from waste oils, or co-process bio-feeds.", scope: "Scope 3", maturity: "Scaling", businessAngle: "Repurposes refinery assets; feedstock availability limits scale." },
  { lever: "Retail transformation", how: "EV charging, convenience retail and services at existing stations.", scope: "Scope 3", maturity: "Scaling", businessAngle: "Shifts station economics from fuel volume to customer dwell time." },
];

export const hydrogenColours = [
  { colour: "Grey", route: "Steam methane reforming of natural gas, CO₂ released", swatch: "bg-slate-400", note: "Most refinery hydrogen today." },
  { colour: "Blue", route: "Reforming of natural gas with carbon capture and storage", swatch: "bg-sky-500", note: "Builds on existing gas and subsurface expertise." },
  { colour: "Green", route: "Water electrolysis powered by renewable electricity", swatch: "bg-emerald-500", note: "Near-zero emissions at production; cost falling but still higher." },
];

export const transitionDigital = [
  { title: "Measurement, reporting & verification (MRV)", detail: "Move from emission factors to measured data — e.g. reporting aligned with the UN-convened Oil & Gas Methane Partnership 2.0 (OGMP 2.0) framework." },
  { title: "Satellite & drone methane monitoring", detail: "Detect large leaks quickly and route repair work orders automatically." },
  { title: "Carbon intensity per barrel", detail: "Track CO₂-eq per unit of product by asset to guide portfolio and trading decisions." },
  { title: "Energy management systems", detail: "Real-time optimisation of fuel, steam and power across a site." },
  { title: "CCS monitoring", detail: "Pressure, seismic and well-integrity data to prove stored CO₂ stays put." },
];
