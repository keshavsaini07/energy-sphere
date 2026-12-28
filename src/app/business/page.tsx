import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { DiagramFrame } from "@/components/knowledge/DiagramFrame";
import { ValueDriverTree } from "@/features/business/diagrams/ValueDriverTree";
import { DowntimeCalculator } from "@/features/business/calculators/DowntimeCalculator";
import { CrackSpreadCalculator } from "@/features/business/calculators/CrackSpreadCalculator";
import { PdmRoiCalculator } from "@/features/business/calculators/PdmRoiCalculator";
import { kpis, segmentEconomics } from "@/data/knowledge/business";
import { segmentMeta } from "@/data/knowledge/segments";

export const metadata: Metadata = {
  title: "Business Impact | EnergySphere",
  description:
    "How each part of the oil and gas value chain makes money, the KPIs that matter, and interactive calculators for downtime cost, refinery crack spreads and predictive-maintenance ROI.",
};

const pageSections = [
  { id: "economics", label: "How money is made" },
  { id: "drivers", label: "Value drivers" },
  { id: "calculators", label: "Calculators" },
  { id: "kpis", label: "KPI glossary" },
];

export default function BusinessPage() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="Business Impact"
        title="From engineering decisions to business value"
        description="Oil and gas is a business of thin margins and huge assets. A few hours of downtime, a dollar of crack spread or a percent of utilisation can move results by millions. This section makes that link visible."
        image="strategy-boardroom"
        stats={[
          { value: "5", label: "Segment business models" },
          { value: "3", label: "Interactive calculators" },
          { value: String(kpis.length), label: "KPIs explained" },
          { value: "9", label: "Digital levers mapped" },
        ]}
      />
      <KnowledgeHubNav />

      <nav aria-label="On this page" className="sticky top-14 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {pageSections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900">{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="economics" eyebrow="Business models" title="How each segment makes money" intro="Each part of the value chain has a different business model, a different margin formula and different risks. Integrated companies combine them to balance the cycle.">
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {segmentEconomics.map((s) => {
            const meta = segmentMeta[s.segment];
            return (
              <li key={s.segment} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className={`bg-gradient-to-br ${meta.gradient} px-5 py-4 text-white`}>
                  <h3 className="text-lg font-bold">{meta.label}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-slate-700">{s.howItEarns}</p>
                  <p className="mt-4 rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-slate-800">{s.marginFormula}</p>
                  <h4 className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">What swings profit</h4>
                  <ul className="mt-1 space-y-1 text-sm text-slate-700">
                    {s.swingFactors.map((f) => <li key={f}>• {f}</li>)}
                  </ul>
                  <p className={`mt-auto pt-4 text-xs font-medium ${meta.accent}`}>{s.riskProfile}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="drivers" tone="muted" eyebrow="Value drivers" title="Where digital solutions create value" intro="A value driver tree breaks profit into the operational levers engineers control every day — and shows which digital tool moves each one.">
        <DiagramFrame title="Value driver tree" caption="Read left to right: profit → driver → operational lever → digital solution." minWidth={900}>
          <ValueDriverTree />
        </DiagramFrame>
      </Section>

      <Section id="calculators" eyebrow="Try it yourself" title="Interactive business calculators" intro="Change the inputs to see how engineering performance turns into money. Default values are illustrative examples, not live market prices.">
        <div className="space-y-10">
          <DowntimeCalculator />
          <CrackSpreadCalculator />
          <PdmRoiCalculator />
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Simplified models for learning. The 3-2-1 crack spread is an industry proxy; real refinery margins depend on actual yields, product mix and crude quality.
        </p>
      </Section>

      <Section id="kpis" tone="muted" eyebrow="Measuring performance" title="KPI glossary" intro="The numbers that operations and leadership track — with a formula and the digital lever that moves each one.">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">KPI</th>
                <th scope="col" className="px-4 py-3 font-semibold">Segment</th>
                <th scope="col" className="px-4 py-3 font-semibold">What it measures</th>
                <th scope="col" className="px-4 py-3 font-semibold">Formula</th>
                <th scope="col" className="px-4 py-3 font-semibold">Digital lever</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {kpis.map((k) => (
                <tr key={k.name} className="align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">{k.name}</th>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">{k.segment === "cross-cutting" ? "Cross-cutting" : segmentMeta[k.segment].label}</td>
                  <td className="px-4 py-3 text-slate-600">{k.definition}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700">{k.formula}</td>
                  <td className="px-4 py-3 text-slate-600">{k.digitalLever}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/stories" className="rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700">See who uses these KPIs →</Link>
          <Link href="/transition" className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold hover:bg-white">Energy transition economics</Link>
        </div>
      </Section>
    </main>
  );
}
