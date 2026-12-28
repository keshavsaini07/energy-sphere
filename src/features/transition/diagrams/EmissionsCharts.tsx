import { emissionsShare, methaneByFuel } from "@/data/knowledge/transition";

/** Horizontal bars: share of global energy-related GHG emissions. */
export function EmissionsShareChart() {
  return (
    <div role="img" aria-label="Oil and gas operations account for just under 15% of global energy-related greenhouse gas emissions; use of oil and gas products accounts for about 40%.">
      <ul className="space-y-5">
        {emissionsShare.map((e, i) => (
          <li key={e.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="font-medium text-slate-800">{e.label}</span>
              <span className="font-bold text-slate-900">{e.note}</span>
            </div>
            <div className="mt-2 h-5 w-full rounded-full bg-slate-100">
              <div
                className={`h-5 rounded-full ${i === 0 ? "bg-amber-500" : "bg-rose-500"}`}
                style={{ width: `${e.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-between text-xs text-slate-500" aria-hidden>
        <span>0%</span>
        <span>50%</span>
        <span>100% of energy-related GHG</span>
      </div>
    </div>
  );
}

/** Vertical bars: methane from fossil fuel operations by fuel (Mt/yr). */
export function MethaneByFuelChart() {
  const max = Math.max(...methaneByFuel.map((m) => m.mt));
  return (
    <div role="img" aria-label="Methane from fossil fuel operations: oil 45 million tonnes, coal 43, natural gas 36 per year.">
      <div className="flex h-56 items-end gap-6 border-b border-slate-300 px-2">
        {methaneByFuel.map((m) => (
          <div key={m.fuel} className="flex flex-1 flex-col items-center justify-end">
            <span className="mb-1 text-sm font-bold text-slate-900">{m.mt} Mt</span>
            <div
              className={`w-full max-w-[72px] rounded-t-lg ${m.fuel === "Coal" ? "bg-slate-400" : "bg-amber-500"}`}
              style={{ height: `${(m.mt / max) * 180}px` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-6 px-2">
        {methaneByFuel.map((m) => (
          <span key={m.fuel} className="flex-1 text-center text-sm font-medium text-slate-700">{m.fuel}</span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Oil and natural gas together: {methaneByFuel.filter((m) => m.fuel !== "Coal").reduce((s, m) => s + m.mt, 0)} Mt per year.</p>
    </div>
  );
}
