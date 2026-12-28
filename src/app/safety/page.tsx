import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { DiagramFrame } from "@/components/knowledge/DiagramFrame";
import { BowTieDiagram } from "@/features/safety/diagrams/BowTieDiagram";
import { LayersOfProtectionDiagram } from "@/features/safety/diagrams/LayersOfProtectionDiagram";
import { HierarchyOfControlsDiagram } from "@/features/safety/diagrams/HierarchyOfControlsDiagram";
import { VideoCard } from "@/features/videos/components/VideoCard";
import { getVideosByTopic } from "@/data/knowledge/videos";
import {
  digitalSafety,
  majorIncidents,
  permitTypes,
  pseTiers,
  psmElements,
  safetyComparison,
} from "@/data/knowledge/safety";

export const metadata: Metadata = {
  title: "Safety & Process Safety | EnergySphere",
  description:
    "How the oil and gas industry prevents major accidents: process vs personal safety, lessons from major incidents, bow-tie barriers, layers of protection, PSM and permit-to-work.",
};

const pageSections = [
  { id: "two-kinds", label: "Two kinds of safety" },
  { id: "lessons", label: "Lessons from disasters" },
  { id: "barriers", label: "Barriers" },
  { id: "controls", label: "Hierarchy of controls" },
  { id: "psm", label: "PSM & indicators" },
  { id: "permits", label: "Permit-to-work" },
  { id: "watch", label: "Watch" },
  { id: "digital", label: "Digital safety" },
];

export default function SafetyPage() {
  const fatalities = majorIncidents.reduce((sum, i) => sum + i.fatalities, 0);
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="Safety"
        title="Safety is the licence to operate"
        description="Oil and gas plants handle flammable, toxic fluids at high pressure and temperature. The industry's safety systems are built in layers — engineered barriers, disciplined procedures and a culture that learns from failure."
        image="permit-to-work"
        stats={[
          { value: "3", label: "Case studies" },
          { value: String(fatalities), label: "Lives lost in these 3 events" },
          { value: "14", label: "PSM elements" },
          { value: "8", label: "Protection layers" },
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

      <Section id="two-kinds" eyebrow="Fundamentals" title="Personal safety ≠ process safety" intro="A site can go years without a lost-time injury and still be one failed valve away from disaster. Both need to be managed — and measured — separately.">
        <div className="grid gap-6 md:grid-cols-2">
          {[safetyComparison.personal, safetyComparison.process].map((c, idx) => (
            <div key={c.title} className={`rounded-2xl border p-6 ${idx === 0 ? "border-sky-200 bg-sky-50" : "border-red-200 bg-red-50"}`}>
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{c.nature}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.examples.map((e) => (
                  <li key={e} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-slate-200">{e}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm"><span className="font-semibold">Measured by: </span>{c.measuredBy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="lessons" tone="dark" eyebrow="Lessons learned" title="Three disasters that changed the industry" intro="Every modern safety practice has a story behind it. These events reshaped regulation, engineering standards and safety culture worldwide.">
        <ol className="grid gap-6 lg:grid-cols-3">
          {majorIncidents.map((inc) => (
            <li key={inc.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-amber-400">{inc.date} · {inc.location}</p>
              <h3 className="mt-1 text-xl font-semibold">{inc.name}</h3>
              <p className="mt-1 text-sm font-semibold text-red-400">{inc.fatalities} fatalities</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{inc.whatHappened}</p>
              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-400">Root causes</h4>
              <ul className="mt-2 space-y-1.5">
                {inc.rootCauses.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-red-400" aria-hidden>✕</span>{r}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex-1 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-200">
                <span className="font-semibold text-emerald-300">Legacy: </span>{inc.legacy}
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Source:{" "}
                {inc.source.href ? (
                  <a href={inc.source.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-300">{inc.source.label}</a>
                ) : (
                  inc.source.label
                )}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="barriers" eyebrow="Barrier thinking" title="How major accidents are prevented" intro="Engineers model each major hazard as a bow-tie: threats on the left, consequences on the right, and barriers in between. No single barrier is perfect, so several independent layers are stacked.">
        <div className="space-y-8">
          <DiagramFrame title="Bow-tie: loss of containment" caption="Preventive barriers stop the top event; mitigative barriers limit the harm if it happens anyway." minWidth={860}>
            <BowTieDiagram />
          </DiagramFrame>
          <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
            <DiagramFrame title="Layers of protection" caption="Each layer must be independent — if one fails, the next still works." minWidth={620}>
              <LayersOfProtectionDiagram />
            </DiagramFrame>
            <div>
              <h3 className="text-xl font-semibold">The ‘Swiss cheese’ idea</h3>
              <p className="mt-3 leading-relaxed text-slate-700">
                Every layer has holes — a bypassed trip, an overdue inspection, a misread gauge. Accidents happen when the holes line up. Texas City and Deepwater Horizon both involved several weakened barriers at the same time.
              </p>
              <p className="mt-3 leading-relaxed text-slate-700">
                That is why operators track barrier health continuously and treat safety-critical equipment — like the{" "}
                <Link href="/equipment/blowout-preventer" className="font-semibold text-amber-700 hover:underline">blowout preventer</Link> or{" "}
                <Link href="/equipment/flare-system" className="font-semibold text-amber-700 hover:underline">flare system</Link> — differently from ordinary equipment.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="controls" tone="muted" eyebrow="Reducing risk" title="Hierarchy of controls" intro="When managing any hazard, start at the top. PPE is essential, but it is the last line of defence, not the first.">
        <DiagramFrame title="Hierarchy of controls" minWidth={860}>
          <HierarchyOfControlsDiagram />
        </DiagramFrame>
      </Section>

      <Section id="psm" eyebrow="Management systems" title="Process Safety Management (PSM)" intro="In the U.S., OSHA's PSM standard (29 CFR 1910.119) sets out 14 elements that facilities handling highly hazardous chemicals must manage. Similar frameworks exist worldwide.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {psmElements.map((e, i) => (
            <li key={e.name} className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xs font-semibold text-amber-700">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 font-semibold">{e.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{e.note}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-2xl font-bold">Measuring process safety: API RP 754 tiers</h3>
        <p className="mt-2 max-w-3xl text-slate-600">Tiers 1–2 count actual losses of containment (lagging). Tiers 3–4 track weak signals and system health (leading), so problems are found before they become events.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {pseTiers.map((t, i) => (
            <div key={t.tier} className={`rounded-2xl p-5 text-white ${["bg-red-700", "bg-orange-700", "bg-amber-700", "bg-emerald-700"][i]}`}>
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{t.type}</p>
              <h4 className="mt-1 text-xl font-bold">{t.tier}</h4>
              <p className="mt-2 text-sm leading-relaxed opacity-95">{t.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="permits" tone="muted" eyebrow="Controlling work" title="Permit-to-work" intro="Most serious incidents happen during non-routine work. A permit-to-work system makes sure the right people know what is being done, where, and with which isolations in place — the exact communication that failed on Piper Alpha.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {permitTypes.map((p) => (
            <li key={p.name} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="watch" eyebrow="Watch" title="Investigation videos" intro="The U.S. Chemical Safety Board publishes animations of its investigations. They are some of the most powerful process-safety training material available.">
        <ul className="grid gap-6 lg:grid-cols-3">
          {[...getVideosByTopic("safety"), ...getVideosByTopic("upstream")].map((v) => (
            <li key={v.id}>
              <VideoCard video={v} compact />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="digital" tone="dark" eyebrow="Where software helps" title="Digital safety solutions" intro="Many safety failures are information failures. Digital tools connect people, permits and plant data so warnings are not missed.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {digitalSafety.map((d) => (
            <li key={d.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-amber-400">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d.detail}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/equipment#explore" className="rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-amber-400">Explore the equipment behind the barriers</Link>
          <Link href="/transition" className="rounded-lg border border-white/30 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Next: Energy transition →</Link>
        </div>
      </Section>
    </main>
  );
}
