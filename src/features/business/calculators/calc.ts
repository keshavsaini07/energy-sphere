/**
 * Pure calculation functions for the Business Impact calculators.
 * Kept separate from UI so they can be unit-tested.
 */

export const GALLONS_PER_BARREL = 42;

/** Parse user input to a finite, clamped number. */
export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

// ── 1. Cost of unplanned downtime ──────────────────────────────────────────
export interface DowntimeInput {
  productionBblPerDay: number;
  outageHours: number;
  pricePerBbl: number;
  variableCostPerBbl: number;
  repairCost: number;
}

export interface DowntimeResult {
  lostBarrels: number;
  marginPerBbl: number;
  lostMargin: number;
  totalCost: number;
  costPerHour: number;
}

export function calcDowntime(i: DowntimeInput): DowntimeResult {
  const lostBarrels = i.productionBblPerDay * (i.outageHours / 24);
  const marginPerBbl = Math.max(0, i.pricePerBbl - i.variableCostPerBbl);
  const lostMargin = lostBarrels * marginPerBbl;
  const totalCost = lostMargin + i.repairCost;
  const costPerHour = i.outageHours > 0 ? totalCost / i.outageHours : 0;
  return { lostBarrels, marginPerBbl, lostMargin, totalCost, costPerHour };
}

// ── 2. 3-2-1 crack spread ──────────────────────────────────────────────────
export interface CrackInput {
  crudePerBbl: number;
  gasolinePerGal: number;
  dieselPerGal: number;
  capacityBblPerDay: number;
  utilisationPct: number;
  opexPerBbl: number;
}

export interface CrackResult {
  gasolinePerBbl: number;
  dieselPerBbl: number;
  crackSpread: number;
  netMarginPerBbl: number;
  barrelsPerDay: number;
  dailyNetMargin: number;
  annualNetMargin: number;
}

/** 3-2-1: 3 bbl crude → 2 bbl gasoline + 1 bbl diesel; result per barrel of crude. */
export function calcCrackSpread(i: CrackInput): CrackResult {
  const gasolinePerBbl = i.gasolinePerGal * GALLONS_PER_BARREL;
  const dieselPerBbl = i.dieselPerGal * GALLONS_PER_BARREL;
  const crackSpread = (2 * gasolinePerBbl + dieselPerBbl - 3 * i.crudePerBbl) / 3;
  const netMarginPerBbl = crackSpread - i.opexPerBbl;
  const barrelsPerDay = i.capacityBblPerDay * (i.utilisationPct / 100);
  const dailyNetMargin = netMarginPerBbl * barrelsPerDay;
  return { gasolinePerBbl, dieselPerBbl, crackSpread, netMarginPerBbl, barrelsPerDay, dailyNetMargin, annualNetMargin: dailyNetMargin * 365 };
}

// ── 3. Predictive maintenance ROI ──────────────────────────────────────────
export interface PdmInput {
  assets: number;
  failuresPerAssetPerYear: number;
  costPerFailure: number;
  reductionPct: number;
  annualProgramCost: number;
  implementationCost: number;
}

export interface PdmResult {
  failuresPerYear: number;
  failuresAvoided: number;
  annualSavings: number;
  netAnnualBenefit: number;
  paybackMonths: number | null;
  threeYearNet: number;
  threeYearRoiPct: number;
}

export function calcPdm(i: PdmInput): PdmResult {
  const failuresPerYear = i.assets * i.failuresPerAssetPerYear;
  const failuresAvoided = failuresPerYear * (i.reductionPct / 100);
  const annualSavings = failuresAvoided * i.costPerFailure;
  const netAnnualBenefit = annualSavings - i.annualProgramCost;
  const paybackMonths = netAnnualBenefit > 0 ? (i.implementationCost / netAnnualBenefit) * 12 : null;
  const threeYearNet = 3 * netAnnualBenefit - i.implementationCost;
  const invested = i.implementationCost + 3 * i.annualProgramCost;
  const threeYearRoiPct = invested > 0 ? (threeYearNet / invested) * 100 : 0;
  return { failuresPerYear, failuresAvoided, annualSavings, netAnnualBenefit, paybackMonths, threeYearNet, threeYearRoiPct };
}

// ── Formatting ─────────────────────────────────────────────────────────────
export function formatUsd(n: number, compact = true): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact && Math.abs(n) >= 100_000 ? "compact" : "standard",
    maximumFractionDigits: Math.abs(n) >= 100_000 ? 2 : Math.abs(n) < 100 ? 2 : 0,
  }).format(n);
}

export function formatNumber(n: number, digits = 0): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);
}
