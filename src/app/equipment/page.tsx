import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { EquipmentExplorer } from "@/features/equipment/components/EquipmentExplorer";
import { equipmentCategories, equipmentStats, equipmentSummaries } from "@/data/equipment";

export const metadata: Metadata = {
  title: "Equipment Encyclopedia | EnergySphere",
  description:
    "How the key assets of the oil and gas value chain work — from blowout preventers to fuel dispensers — with failure modes, maintenance, business impact and digital use cases.",
};

const lenses = [
  { title: "Engineering lens", body: "How each asset works, its main components, typical operating window and how it fails.", icon: "⚙️" },
  { title: "Safety lens", body: "Which assets are safety-critical barriers and what keeps them reliable.", icon: "🛡️" },
  { title: "Business lens", body: "What the asset contributes to revenue, what drives its cost and what downtime really costs.", icon: "📈" },
  { title: "Digital lens", body: "Which sensors it carries and where analytics, AI and automation create value.", icon: "📡" },
];

export default function EquipmentPage() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="Equipment Encyclopedia"
        title="The machines behind every barrel"
        description="Oil and gas is an asset-heavy industry. Understanding what each piece of equipment does — and what happens when it stops — is the bridge between field engineering and business value."
        image="compressor-station"
        stats={[
          { value: String(equipmentStats.total), label: "Assets explained" },
          { value: "5", label: "Value-chain segments" },
          { value: String(equipmentStats.safetyCritical), label: "Safety-critical" },
          { value: "4", label: "Schematic diagrams" },
        ]}
      />
      <KnowledgeHubNav />

      <Section eyebrow="How to read this" title="Every asset, four lenses" intro="Each equipment page is structured the same way, so you can compare a pump with a pipeline or a reactor with a road tanker.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lenses.map((l) => (
            <li key={l.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="text-2xl" aria-hidden>{l.icon}</span>
              <h3 className="mt-3 font-semibold">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{l.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="explore" tone="muted" eyebrow="Explore" title="Find an asset" intro="Filter by value-chain segment or category, or search for a component.">
        <EquipmentExplorer items={equipmentSummaries} categories={equipmentCategories} />
      </Section>

      <Section tone="dark" eyebrow="Why it matters" title="Asset reliability is a business strategy" intro="In a capital-intensive industry, availability of critical equipment drives production, margin and safety at the same time.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { k: "Availability", v: "One tripped compressor or failed pump can shut in an entire field or unit — lost output is usually far costlier than the repair." },
            { k: "Integrity", v: "Corrosion, fatigue and erosion are slow, invisible threats. Inspection data and risk-based planning keep containment intact." },
            { k: "Data", v: "Modern assets stream vibration, pressure and temperature data — the raw material for predictive maintenance and digital twins." },
          ].map((c) => (
            <div key={c.k} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-amber-400">{c.k}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{c.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/safety" className="rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-amber-400">See how safety barriers work</Link>
          <Link href="/academy" className="rounded-lg border border-white/30 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Back to the Academy</Link>
        </div>
      </Section>
    </main>
  );
}
