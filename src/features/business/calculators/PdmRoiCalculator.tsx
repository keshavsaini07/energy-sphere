"use client";

import { useMemo, useState } from "react";
import { calcPdm, formatNumber, formatUsd } from "./calc";
import { CalculatorShell, NumberField, ResultStat, parseField } from "./CalculatorParts";

const defaults = { assets: "40", rate: "0.5", cost: "400000", reduction: "25", program: "1200000", impl: "1500000" };

export function PdmRoiCalculator() {
  const [v, setV] = useState(defaults);
  const set = (k: keyof typeof defaults) => (x: string) => setV((p) => ({ ...p, [k]: x }));

  const f = {
    assets: parseField(v.assets, 0, 100_000),
    rate: parseField(v.rate, 0, 50),
    cost: parseField(v.cost, 0, 1_000_000_000),
    reduction: parseField(v.reduction, 0, 100),
    program: parseField(v.program, 0, 1_000_000_000),
    impl: parseField(v.impl, 0, 1_000_000_000),
  };
  const r = useMemo(
    () => calcPdm({ assets: f.assets.value, failuresPerAssetPerYear: f.rate.value, costPerFailure: f.cost.value, reductionPct: f.reduction.value, annualProgramCost: f.program.value, implementationCost: f.impl.value }),
    [f.assets.value, f.rate.value, f.cost.value, f.reduction.value, f.program.value, f.impl.value],
  );
  const good = r.netAnnualBenefit > 0;

  return (
    <CalculatorShell
      title="Predictive maintenance business case"
      question="Is a predictive-maintenance programme worth it for a fleet of critical rotating equipment?"
      announcement={`Net annual benefit ${formatUsd(r.netAnnualBenefit)}. ${r.paybackMonths === null ? "No payback at these inputs." : `Payback ${formatNumber(r.paybackMonths, 1)} months.`}`}
      onReset={() => setV(defaults)}
      inputs={
        <>
          <NumberField id="pm-assets" label="Critical assets monitored" unit="assets" value={v.assets} onChange={set("assets")} error={f.assets.error} />
          <NumberField id="pm-rate" label="Unplanned failures" unit="per asset / yr" value={v.rate} onChange={set("rate")} error={f.rate.error} step={0.1} />
          <NumberField id="pm-cost" label="Cost per failure" unit="$" value={v.cost} onChange={set("cost")} error={f.cost.error} hint="Repair + lost margin (use the downtime calculator)" step={10000} />
          <NumberField id="pm-red" label="Failures avoided" unit="%" value={v.reduction} onChange={set("reduction")} error={f.reduction.error} hint="Assumption — test cautious values" />
          <NumberField id="pm-prog" label="Annual programme cost" unit="$/yr" value={v.program} onChange={set("program")} error={f.program.error} step={10000} />
          <NumberField id="pm-impl" label="One-off implementation" unit="$" value={v.impl} onChange={set("impl")} error={f.impl.error} step={10000} />
        </>
      }
      results={
        <>
          <ResultStat label="Net annual benefit" value={formatUsd(r.netAnnualBenefit)} emphasis tone={good ? "default" : "bad"} />
          <ResultStat label="Payback" value={r.paybackMonths === null ? "Never at these inputs" : `${formatNumber(r.paybackMonths, 1)} months`} tone={good ? "good" : "bad"} />
          <ResultStat label="Failures avoided per year" value={formatNumber(r.failuresAvoided, 1)} />
          <ResultStat label="3-year ROI" value={`${formatNumber(r.threeYearRoiPct, 1)}%`} tone={r.threeYearRoiPct >= 0 ? "good" : "bad"} />
        </>
      }
      insight={
        good ? (
          <>Avoiding {formatNumber(r.failuresAvoided, 1)} of {formatNumber(r.failuresPerYear, 1)} failures a year saves {formatUsd(r.annualSavings)}. The case is most sensitive to <strong className="text-white">cost per failure</strong> — high-consequence assets justify monitoring first.</>
        ) : (
          <>At these inputs the programme costs more than it saves. Start with fewer, higher-consequence assets, or reduce the programme cost.</>
        )
      }
    />
  );
}
