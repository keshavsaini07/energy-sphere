/**
 * Safety & Process Safety content (Stage 3).
 * Incident facts are widely documented public records; verify wording
 * against the linked investigation reports before an external demo.
 */

export interface MajorIncident {
  name: string;
  date: string;
  location: string;
  fatalities: number;
  whatHappened: string;
  rootCauses: string[];
  legacy: string;
  source: { label: string; href?: string };
}

export const majorIncidents: MajorIncident[] = [
  {
    name: "Piper Alpha",
    date: "6 July 1988",
    location: "North Sea, UK sector",
    fatalities: 167,
    whatHappened:
      "A condensate pump was restarted while its pressure-safety valve had been removed for maintenance. Leaking gas ignited, and fire spread to connected oil and gas lines from other platforms, destroying the platform.",
    rootCauses: [
      "Permit-to-work and shift-handover communication failed — night shift did not know the valve was missing.",
      "Neighbouring platforms kept pumping into the shared lines, feeding the fire.",
      "Accommodation and evacuation routes were overwhelmed by smoke and fire.",
    ],
    legacy:
      "The Cullen Inquiry led to the UK offshore ‘safety case’ regime, in which operators must demonstrate to the regulator how major hazards are controlled.",
    source: { label: "Public Inquiry into the Piper Alpha Disaster (Cullen Report, 1990)" },
  },
  {
    name: "Texas City Refinery",
    date: "23 March 2005",
    location: "Texas, USA",
    fatalities: 15,
    whatHappened:
      "During start-up of an isomerisation unit, a distillation tower was overfilled. Hydrocarbon liquid overflowed into a blowdown drum that vented to atmosphere; the vapour cloud ignited near temporary trailers where workers were based.",
    rootCauses: [
      "Instruments and alarms gave misleading level readings and were not acted on.",
      "Blowdown drum vented to air instead of to a flare.",
      "Occupied trailers were sited too close to process units.",
      "Strong personal-safety statistics masked weak process-safety performance.",
    ],
    legacy:
      "Highlighted that low injury rates do not mean major hazards are under control, and drove adoption of dedicated process-safety indicators across the industry.",
    source: { label: "U.S. Chemical Safety Board investigation", href: "https://www.csb.gov/bp-america-refinery-explosion/" },
  },
  {
    name: "Deepwater Horizon (Macondo well)",
    date: "20 April 2010",
    location: "Gulf of Mexico, USA",
    fatalities: 11,
    whatHappened:
      "During temporary abandonment of a deep-water well, hydrocarbons entered the well, reached the rig and ignited. The blowout preventer failed to seal the well, which flowed for months, causing one of the largest marine oil spills in history.",
    rootCauses: [
      "A negative pressure test that indicated a problem was misinterpreted.",
      "Cement barrier at the bottom of the well failed.",
      "The BOP did not shear and seal the drill pipe.",
      "Multiple barriers were weakened at the same time.",
    ],
    legacy:
      "Led to restructuring of the U.S. offshore regulator and much stricter requirements for well-control equipment, barrier verification and BOP testing.",
    source: { label: "U.S. Chemical Safety Board investigation", href: "https://www.csb.gov/macondo-blowout-and-explosion/" },
  },
];

export const safetyComparison = {
  personal: {
    title: "Personal (occupational) safety",
    examples: ["Slips, trips and falls", "Dropped objects", "Hand injuries", "Vehicle incidents"],
    measuredBy: "Injury rates such as lost-time injury frequency (LTIF) and total recordable injury rate (TRIR)",
    nature: "Frequent, lower-consequence events affecting individuals",
  },
  process: {
    title: "Process safety",
    examples: ["Loss of containment", "Fires and explosions", "Toxic releases", "Well blowouts"],
    measuredBy: "Process safety events (API RP 754 Tier 1–4), safety-critical equipment availability, barrier health",
    nature: "Rare, high-consequence events that can kill many people and destroy facilities",
  },
};

export const pseTiers = [
  { tier: "Tier 1", type: "Lagging", description: "Loss of primary containment (LOPC) with the greatest consequences — e.g. lost-time injury, fire, or release above threshold quantities." },
  { tier: "Tier 2", type: "Lagging", description: "LOPC events with lesser consequences that still exceed lower thresholds." },
  { tier: "Tier 3", type: "Leading", description: "Challenges to safety systems — e.g. demands on safety instrumented systems, relief-valve lifts, exceeding safe operating limits." },
  { tier: "Tier 4", type: "Leading", description: "Operating discipline and management-system performance — e.g. overdue inspections, permit audits, training completion." },
];

/** OSHA Process Safety Management standard, 29 CFR 1910.119 — 14 elements. */
export const psmElements = [
  { name: "Employee participation", note: "Workers consulted on hazard analyses and PSM." },
  { name: "Process safety information", note: "Chemical hazards, technology and equipment design data." },
  { name: "Process hazard analysis", note: "Structured studies such as HAZOP and What-If." },
  { name: "Operating procedures", note: "Written steps for start-up, normal running, shutdown and emergencies." },
  { name: "Training", note: "Initial and refresher training on procedures and hazards." },
  { name: "Contractors", note: "Selecting and overseeing contractors safely." },
  { name: "Pre-startup safety review", note: "Confirming new or modified equipment is ready before use." },
  { name: "Mechanical integrity", note: "Inspection, testing and maintenance of critical equipment." },
  { name: "Hot work permit", note: "Controlling welding, cutting and other ignition sources." },
  { name: "Management of change", note: "Assessing risk before changing process, equipment or procedures." },
  { name: "Incident investigation", note: "Learning from incidents and near misses." },
  { name: "Emergency planning & response", note: "Plans, drills and equipment for emergencies." },
  { name: "Compliance audits", note: "Periodic checks that the PSM system works." },
  { name: "Trade secrets", note: "Sharing necessary information even if proprietary." },
];

export const permitTypes = [
  { name: "Hot work", detail: "Welding, grinding or any spark source in a hydrocarbon area; requires gas testing and fire watch." },
  { name: "Cold work", detail: "Non-ignition work such as unbolting flanges or scaffolding." },
  { name: "Confined space entry", detail: "Entry into vessels and tanks; requires atmosphere testing, standby person and rescue plan." },
  { name: "Isolation (LOTO)", detail: "Locking and tagging energy sources — process, electrical, mechanical — before work." },
  { name: "Working at height", detail: "Fall protection, scaffold inspection and dropped-object controls." },
  { name: "Excavation", detail: "Checking buried services and pipelines before digging." },
];

export const digitalSafety = [
  { title: "Electronic permit-to-work", detail: "Links permits, isolations and gas tests so conflicting jobs are flagged automatically — the very failure behind Piper Alpha." },
  { title: "Barrier health dashboards", detail: "Shows the live status of every safety barrier (bypassed trips, overdue tests, impaired equipment) in one view." },
  { title: "Connected gas detection & wearables", detail: "Personal gas monitors and man-down alarms stream to the control room." },
  { title: "Computer-vision PPE & zone checks", detail: "Cameras flag missing PPE or people entering exclusion zones." },
  { title: "Digital management of change", detail: "Workflow ensures every modification gets risk review, approval and updated drawings." },
  { title: "Incident learning analytics", detail: "Text analytics across near-miss reports to spot weak signals before a major event." },
];
