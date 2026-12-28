"use client";

import { useMemo, useState } from "react";
import { calcCrackSpread, formatNumber, formatUsd } from "./calc";
import { CalculatorShell, NumberField, ResultStat, parseField } from "./CalculatorParts";

const defaults = { crude: "70", gasoline: "2.20", diesel: "2.40", capacity: "200000", util: "90", opex: "6" };

export function CrackSpreadCalculator() {
  const [v, setV] = useState(defaults);
  const set = (k: keyof typeof defaults) => (x: string) => setV((p) => ({ ...p, [k]: x }));

  const f = {
    crude: parseField(v.crude, 0, 500),
    gasoline: parseField(v.gasoline, 0, 20),
    diesel: parseField(v.diesel, 0, 20),
    capacity: parseField(v.capacity, 0, 2_000_000),
    util: parseField(v.util, 0, 110),
    opex: parseField(v.opex, 0, 100),
  };
  const r = useMemo(
    () => calcCrackSpread({ crudePerBbl: f.crude.value, gasolinePerGal: f.gasoline.value, dieselPerGal: f.diesel.value, capacityBblPerDay: f.capacity.value, utilisationPct: f.util.value, opexPerBbl: f.opex.value }),
    [f.crude.value, f.gasoline.value, f.diesel.value, f.capacity.value, f.util.value, f.opex.value],
  );
  const positive = r.netMarginPerBbl >= 0;
  const onePctUtil = r.netMarginPerBbl * f.capacity.value * 0.01 * 365;

  return (
    <CalculatorShell
      title="Refinery margin: the 3-2-1 crack spread"
      question="If a refinery turns 3 barrels of crude into 2 of gasoline and 1 of diesel, how much margin does it make?"
      announcement={`Crack spread ${formatUsd(r.crackSpread)} per barrel; net margin ${formatUsd(r.netMarginPerBbl)} per barrel.`}
      onReset={() => setV(defaults)}
      inputs={
        <>
          <NumberField id="cs-crude" label="Crude price" unit="$/bbl" value={v.crude} onChange={set("crude")} error={f.crude.error} step={0.5} />
          <NumberField id="cs-gas" label="Wholesale gasoline" unit="$/gal" value={v.gasoline} onChange={set("gasoline")} error={f.gasoline.error} step={0.01} />
          <NumberField id="cs-diesel" label="Wholesale diesel" unit="$/gal" value={v.diesel} onChange={set("diesel")} error={f.diesel.error} step={0.01} />
          <NumberField id="cs-opex" label="Refinery operating cost" unit="$/bbl" value={v.opex} onChange={set("opex")} error={f.opex.error} step={0.5} />
          <NumberField id="cs-cap" label="Crude capacity" unit="bbl/day" value={v.capacity} onChange={set("capacity")} error={f.capacity.error} step={1000} />
          <NumberField id="cs-util" label="Utilisation" unit="%" value={v.util} onChange={set("util")} error={f.util.error} />
        </>
      }
      results={
        <>
          <ResultStat label="3-2-1 crack spread" value={`${formatUsd(r.crackSpread)}/bbl`} emphasis />
          <ResultStat label="Net margin after opex" value={`${formatUsd(r.netMarginPerBbl)}/bbl`} tone={positive ? "good" : "bad"} />
          <ResultStat label="Net margin per day" value={formatUsd(r.dailyNetMargin)} tone={positive ? "good" : "bad"} />
          <ResultStat label="Net margin per year" value={formatUsd(r.annualNetMargin)} tone={positive ? "good" : "bad"} />
        </>
      }
      insight={
        positive ? (
          <>
            Each extra 1% of utilisation is worth about <strong className="text-white">{formatUsd(onePctUtil)}</strong> a year at this margin — which is why reliability of units like the CDU and FCC matters so much. Processing {formatNumber(r.barrelsPerDay)} bbl/day.
          </>
        ) : (
          <>Margin is negative: at these prices the refinery loses money on every barrel. Refiners respond by cutting runs, changing crude or shifting product yields.</>
        )
      }
    />
  );
}
