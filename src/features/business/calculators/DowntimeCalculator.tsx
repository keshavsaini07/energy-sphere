"use client";

import { useMemo, useState } from "react";
import { calcDowntime, formatNumber, formatUsd } from "./calc";
import { CalculatorShell, NumberField, ResultStat, parseField } from "./CalculatorParts";

const defaults = { rate: "20000", hours: "36", price: "70", varCost: "15", repair: "250000" };

export function DowntimeCalculator() {
  const [v, setV] = useState(defaults);
  const set = (k: keyof typeof defaults) => (x: string) => setV((p) => ({ ...p, [k]: x }));

  const f = {
    rate: parseField(v.rate, 0, 5_000_000),
    hours: parseField(v.hours, 0, 8_760),
    price: parseField(v.price, 0, 500),
    varCost: parseField(v.varCost, 0, 500),
    repair: parseField(v.repair, 0, 1_000_000_000),
  };
  const r = useMemo(
    () => calcDowntime({ productionBblPerDay: f.rate.value, outageHours: f.hours.value, pricePerBbl: f.price.value, variableCostPerBbl: f.varCost.value, repairCost: f.repair.value }),
    [f.rate.value, f.hours.value, f.price.value, f.varCost.value, f.repair.value],
  );
  const repairShare = r.totalCost > 0 ? (f.repair.value / r.totalCost) * 100 : 0;

  return (
    <CalculatorShell
      title="Cost of unplanned downtime"
      question="What does it really cost when a compressor, separator or pump trips and production stops?"
      announcement={`Total outage cost ${formatUsd(r.totalCost)}, ${formatUsd(r.costPerHour)} per hour.`}
      onReset={() => setV(defaults)}
      inputs={
        <>
          <NumberField id="dt-rate" label="Production affected" unit="bbl/day" value={v.rate} onChange={set("rate")} error={f.rate.error} />
          <NumberField id="dt-hours" label="Outage duration" unit="hours" value={v.hours} onChange={set("hours")} error={f.hours.error} />
          <NumberField id="dt-price" label="Realised price" unit="$/bbl" value={v.price} onChange={set("price")} error={f.price.error} step={0.5} />
          <NumberField id="dt-var" label="Variable cost saved while down" unit="$/bbl" value={v.varCost} onChange={set("varCost")} error={f.varCost.error} hint="Costs you don't incur when not producing" step={0.5} />
          <NumberField id="dt-repair" label="Repair & call-out cost" unit="$" value={v.repair} onChange={set("repair")} error={f.repair.error} step={1000} />
        </>
      }
      results={
        <>
          <ResultStat label="Total cost of the outage" value={formatUsd(r.totalCost)} emphasis />
          <ResultStat label="Cost per hour" value={formatUsd(r.costPerHour)} />
          <ResultStat label="Barrels lost or deferred" value={formatNumber(r.lostBarrels)} />
          <ResultStat label="Lost margin" value={formatUsd(r.lostMargin)} />
        </>
      }
      insight={
        <>
          The repair itself is only <strong className="text-white">{formatNumber(repairShare)}%</strong> of the total cost — the rest is lost margin. This is why operators invest in early-warning analytics: an hour saved is worth about <strong className="text-white">{formatUsd(r.costPerHour)}</strong>.
        </>
      }
    />
  );
}
