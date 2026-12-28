import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { DiagramFrame } from "@/components/knowledge/DiagramFrame";
import { CcusChainDiagram } from "@/features/transition/diagrams/CcusChainDiagram";
import { EmissionsShareChart, MethaneByFuelChart } from "@/features/transition/diagrams/EmissionsCharts";
import {
  decarbLevers,
  flaringFacts,
  hydrogenColours,
  transitionDigital,
  transitionStats,
} from "@/data/knowledge/transition";

export const metadata: Metadata = {
  title: "Energy Transition | EnergySphere",
  description:
    "Where oil and gas emissions come from — methane, flaring and product use — and the levers the industry is using: LDAR, zero routine flaring, electrification, CCS, hydrogen and renewable fuels.",
};

const scopes = [
  { scope: "Scope 1", title: "Direct operations", body: "Fuel burned in heaters, turbines and flares; vented and leaked methane at wells, plants and pipelines.", color: "border-amber-300 bg-amber-50" },
  { scope: "Scope 2", title: "Purchased energy", body: "Emissions from generating the electricity and steam a site buys from others.", color: "border-sky-300 bg-sky-50" },
  { scope: "Scope 3", title: "Product use", body: "Customers burning gasoline, diesel, jet fuel and gas — by far the largest share for an oil and gas company.", color: "border-rose-300 bg-rose-50" },
];

const maturityStyle: Record<string, string> = {
  Proven: "bg-emerald-100 text-emerald-800",
  Scaling: "bg-sky-100 text-sky-800",
  Emerging: "bg-violet-100 text-violet-800",
};

export default function TransitionPage() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="Energy Transition"
        title="Lower-carbon barrels, and what comes next"
        description="The world will use oil and gas for decades, but how they are produced is changing fast. Cutting methane, ending routine flaring and capturing carbon are the industry's nearest-term levers — and each one is also an engineering and business challenge."
        image="low-carbon-hub"
        stats={transitionStats.map((s) => ({ value: s.value, label: s.label }))}
      />
      <KnowledgeHubNav />

      <Section eyebrow="The numbers" title="Where the emissions come from" intro="Key figures from the IEA and World Bank. Each card links to its source.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {transitionStats.map((s) => (
            <li key={s.label} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
              <span className="text-3xl font-bold text-amber-700">{s.value}</span>
              <span className="mt-1 font-semibold">{s.label}</span>
              <p className="mt-2 flex-1 text-sm text-slate-600">{s.detail}</p>
              <a href={s.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 text-xs text-slate-500 underline hover:text-slate-800">
                {s.source.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" eyebrow="Emissions accounting" title="Scope 1, 2 and 3 — explained" intro="Company emissions are split into three scopes under the GHG Protocol. For oil and gas, the use of the products dwarfs the emissions from producing them — which is why both operational and product strategies matter.">
        <div className="grid gap-8 lg:grid-cols-2">
          <ul className="space-y-4">
            {scopes.map((s) => (
              <li key={s.scope} className={`rounded-2xl border-l-4 p-5 ${s.color}`}>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{s.scope}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-700">{s.body}</p>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Share of global energy-related GHG emissions</h3>
            <p className="mt-1 text-sm text-slate-600">IEA estimate for 2022</p>
            <div className="mt-6">
              <EmissionsShareChart />
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Near-term priorities" title="Methane and flaring: the quickest wins" intro="Methane is a powerful, short-lived greenhouse gas, and flared gas is energy burned for nothing. Both are mostly solvable with proven technology.">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Methane from fossil fuel operations</h3>
            <p className="mt-1 text-sm text-slate-600">Million tonnes per year — IEA Global Methane Tracker 2026</p>
            <div className="mt-6">
              <MethaneByFuelChart />
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950 p-6 text-white">
            <h3 className="text-lg font-semibold">Gas flaring in 2025</h3>
            <p className="mt-4 text-5xl font-bold text-amber-400">167 bcm</p>
            <p className="mt-2 text-sm text-slate-300">flared worldwide — the third annual increase in a row, worth about US$54 billion.</p>
            <p className="mt-6 text-sm text-slate-300">
              <span className="text-2xl font-bold text-white">{flaringFacts.topCountriesShare}%</span> of flaring came from nine countries:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {flaringFacts.topCountries.map((c) => (
                <li key={c} className="rounded-full bg-white/10 px-3 py-1 text-xs">{c}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-300">
              See how a{" "}
              <Link href="/equipment/flare-system" className="font-semibold text-amber-400 hover:underline">flare system</Link> works and why emergency flaring can never be fully removed.
            </p>
            <a href={flaringFacts.source.href} target="_blank" rel="noopener noreferrer" className="mt-4 block text-xs text-slate-400 underline">
              {flaringFacts.source.label}
            </a>
          </div>
        </div>
      </Section>

      <Section id="levers" tone="muted" eyebrow="Decarbonisation levers" title="What the industry can do" intro="Each lever is mapped to the emission scope it tackles, how mature it is, and the business logic behind it.">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Lever</th>
                <th scope="col" className="px-4 py-3 font-semibold">How it works</th>
                <th scope="col" className="px-4 py-3 font-semibold">Scope</th>
                <th scope="col" className="px-4 py-3 font-semibold">Maturity</th>
                <th scope="col" className="px-4 py-3 font-semibold">Business angle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {decarbLevers.map((l) => (
                <tr key={l.lever} className="align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">{l.lever}</th>
                  <td className="px-4 py-3 text-slate-600">{l.how}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">{l.scope}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${maturityStyle[l.maturity]}`}>{l.maturity}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{l.businessAngle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section eyebrow="Carbon capture & storage" title="Putting CO₂ back underground" intro="CCS reuses the industry's core subsurface skills — reservoirs, wells, pipelines and compressors — to store CO₂ permanently in deep rock formations.">
        <DiagramFrame title="The CCS chain" caption="Capture → compress → transport → inject → monitor. Natural-gas processing is one of the most established capture sources." minWidth={760}>
          <CcusChainDiagram />
        </DiagramFrame>
      </Section>

      <Section tone="muted" eyebrow="Hydrogen" title="The colours of hydrogen" intro="Refineries already use large amounts of hydrogen to remove sulphur from fuels. Switching that hydrogen to lower-carbon sources is one of the most direct refinery decarbonisation steps.">
        <ul className="grid gap-4 md:grid-cols-3">
          {hydrogenColours.map((h) => (
            <li key={h.colour} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className={`inline-block h-10 w-10 rounded-full ${h.swatch}`} aria-hidden />
              <h3 className="mt-3 text-lg font-semibold">{h.colour} hydrogen</h3>
              <p className="mt-1 text-sm text-slate-700">{h.route}</p>
              <p className="mt-3 text-sm text-slate-500">{h.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          Related equipment:{" "}
          <Link href="/equipment/hydrotreater" className="font-semibold text-amber-700 hover:underline">Hydrotreater</Link>
        </p>
      </Section>

      <Section tone="dark" eyebrow="Where software helps" title="Digital tools for the transition" intro="You cannot reduce what you cannot measure. Most transition programmes start with better data.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {transitionDigital.map((d) => (
            <li key={d.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-amber-400">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d.detail}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/academy" className="rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-amber-400">Revisit the value chain</Link>
          <Link href="/safety" className="rounded-lg border border-white/30 px-5 py-2.5 font-semibold text-white hover:bg-white/10">← Safety</Link>
        </div>
      </Section>
    </main>
  );
}
