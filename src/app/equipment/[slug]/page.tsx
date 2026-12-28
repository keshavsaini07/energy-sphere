import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { EquipmentCard } from "@/features/equipment/components/EquipmentCard";
import { SchematicRenderer } from "@/features/equipment/schematics/SchematicRenderer";
import { equipment, getEquipment, getRelatedEquipment } from "@/data/equipment";
import { segmentMeta } from "@/data/knowledge/segments";
import { getVideosForEquipment } from "@/data/knowledge/videos";
import { VideoCard } from "@/features/videos/components/VideoCard";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return equipment.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const item = getEquipment(slug);
  if (!item) return { title: "Equipment not found | EnergySphere" };
  return {
    title: `${item.name} | Equipment Encyclopedia | EnergySphere`,
    description: item.tagline,
  };
}

const sections = [
  { id: "how-it-works", label: "How it works" },
  { id: "components", label: "Components" },
  { id: "failure-modes", label: "Failure modes" },
  { id: "safety", label: "Maintenance & safety" },
  { id: "business", label: "Business" },
  { id: "digital", label: "Digital" },
];

function Card({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Bullets({ items, marker = "bg-amber-500" }: { items: string[]; marker?: string }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-sm leading-relaxed text-slate-700">
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${marker}`} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function EquipmentDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const item = getEquipment(slug);
  if (!item) notFound();

  const seg = segmentMeta[item.segment];
  const related = getRelatedEquipment(item);
  const relatedVideos = getVideosForEquipment(item.slug);

  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero eyebrow={`${seg.label} · ${item.category}`} title={item.name} description={item.summary} image={item.image} gradient={seg.gradient}>
        <div className="flex flex-wrap gap-2">
          {item.safetyCritical ? (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold">Safety-critical asset</span>
          ) : null}
          <Link href={seg.academyHref} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25">
            Learn the {seg.label} process →
          </Link>
        </div>
      </KnowledgeHero>
      <KnowledgeHubNav />

      {/* In-page navigation */}
      <nav aria-label="On this page" className="sticky top-14 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Operating window */}
        <section aria-labelledby="window-title">
          <h2 id="window-title" className="sr-only">Typical operating window</h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {item.operatingWindow.map((p) => (
              <div key={p.label} className="rounded-xl border border-slate-200 bg-white p-4">
                <dt className={`text-xs font-semibold uppercase tracking-wider ${seg.accent}`}>{p.label}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{p.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500">Typical values for orientation only — real figures depend on design, fluid and operator standards.</p>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-32">
          <h2 className="text-2xl font-bold sm:text-3xl">How it works</h2>
          <div className={`mt-8 grid gap-8 ${item.schematic ? "lg:grid-cols-2" : ""}`}>
            <ol className="space-y-4">
              {item.howItWorks.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${seg.gradient} text-sm font-bold text-white`}>
                    {i + 1}
                  </span>
                  <p className="pt-1 text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
            {item.schematic ? <SchematicRenderer schematic={item.schematic} /> : null}
          </div>
        </section>

        {/* Components */}
        <section id="components" className="scroll-mt-32">
          <h2 className="text-2xl font-bold sm:text-3xl">Key components</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {item.components.map((c) => (
              <li key={c.name} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{c.role}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Failure modes */}
        <section id="failure-modes" className="scroll-mt-32">
          <h2 className="text-2xl font-bold sm:text-3xl">Failure modes &amp; early warning</h2>
          <p className="mt-2 max-w-3xl text-slate-600">What goes wrong, what it costs, and how engineers spot it before it happens.</p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Failure mode</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Effect</th>
                  <th scope="col" className="px-4 py-3 font-semibold">How it is detected</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {item.failureModes.map((f) => (
                  <tr key={f.mode}>
                    <th scope="row" className="px-4 py-3 font-medium text-slate-900">{f.mode}</th>
                    <td className="px-4 py-3 text-slate-600">{f.effect}</td>
                    <td className="px-4 py-3 text-slate-600">{f.detection}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Maintenance & safety */}
        <section id="safety" className="scroll-mt-32 grid gap-6 lg:grid-cols-2">
          <Card title="Maintenance strategy">
            <Bullets items={item.maintenance} />
          </Card>
          <Card title={item.safetyCritical ? "Safety — critical barrier" : "Safety notes"} className={item.safetyCritical ? "border-red-200" : ""}>
            <Bullets items={item.safetyNotes} marker="bg-red-500" />
            <Link href="/safety" className="mt-4 inline-block text-sm font-semibold text-red-700 hover:underline">How process safety barriers work →</Link>
          </Card>
        </section>

        {/* Business */}
        <section id="business" className="scroll-mt-32">
          <h2 className="text-2xl font-bold sm:text-3xl">Business perspective</h2>
          <p className="mt-2 max-w-3xl text-lg text-slate-700">{item.business.role}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card title="Cost drivers">
              <Bullets items={item.business.costDrivers} marker="bg-emerald-500" />
            </Card>
            <Card title="What downtime really costs">
              <p className="text-sm leading-relaxed text-slate-700">{item.business.downtimeImpact}</p>
            </Card>
          </div>
        </section>

        {/* Digital */}
        <section id="digital" className="scroll-mt-32 rounded-3xl bg-slate-950 p-6 text-white sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Digital opportunity</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400">Sensors &amp; data</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.digital.sensors.map((s) => (
                  <li key={s} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400">Use cases</h3>
              <ul className="mt-3 space-y-2">
                {item.digital.useCases.map((u) => (
                  <li key={u} className="flex gap-3 text-slate-200">
                    <span className="text-amber-400" aria-hidden>→</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {item.standards && item.standards.length > 0 ? (
            <p className="mt-8 border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Reference standards: </span>
              {item.standards.join(" · ")}
            </p>
          ) : null}
        </section>

        {/* Videos */}
        {relatedVideos.length > 0 ? (
          <section aria-labelledby="videos-title">
            <h2 id="videos-title" className="text-2xl font-bold">Watch it in action</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedVideos.map((v) => (
                <li key={v.id}>
                  <VideoCard video={v} compact />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Related */}
        {related.length > 0 ? (
          <section aria-labelledby="related-title">
            <h2 id="related-title" className="text-2xl font-bold">Related equipment</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <EquipmentCard item={r} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Link href="/equipment" className="rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700">← All equipment</Link>
          <Link href={seg.academyHref} className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold hover:bg-white">{seg.label} module in the Academy</Link>
        </div>
      </div>
    </main>
  );
}
