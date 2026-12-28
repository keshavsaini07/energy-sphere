import Link from "next/link";
import { personas, allStories } from "@/data/knowledge/personas";
import { videos } from "@/data/knowledge/videos";
import { equipment } from "@/data/equipment";

/**
 * Optional home-page section (Stage 4). Drop <ImpactTeaser /> into
 * src/app/page.tsx between existing sections.
 */
const cards = [
  { href: "/stories", eyebrow: "People", title: "Meet the people behind every barrel", body: `${personas.length} personas and ${allStories.length} user stories, from field operator to HSE manager.`, tone: "from-amber-500 to-orange-600" },
  { href: "/business", eyebrow: "Business", title: "Turn engineering into money", body: "Calculate the true cost of downtime, refinery margins and the ROI of predictive maintenance.", tone: "from-violet-500 to-purple-700" },
  { href: "/equipment", eyebrow: "Engineering", title: "Inside the machines", body: `${equipment.length} assets explained — how they work, how they fail, what they cost.`, tone: "from-sky-500 to-blue-700" },
  { href: "/videos", eyebrow: "Watch", title: "See it in motion", body: `${videos.length} curated videos from official sources on drilling, LNG, refining and safety.`, tone: "from-rose-500 to-red-700" },
];

export function ImpactTeaser() {
  return (
    <section className="bg-slate-950 py-20 text-white" aria-labelledby="impact-teaser-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">Engineering × Business × People</p>
        <h2 id="impact-teaser-title" className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          Not just how the industry works — why it matters and who it&apos;s for
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition motion-safe:hover:-translate-y-1 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                <span className={`h-1.5 bg-gradient-to-r ${c.tone}`} aria-hidden />
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{c.eyebrow}</span>
                  <span className="mt-2 text-lg font-semibold">{c.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{c.body}</span>
                  <span className="mt-4 text-sm font-semibold text-amber-400 group-hover:underline">Explore →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
