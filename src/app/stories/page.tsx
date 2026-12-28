import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgeHubNav } from "@/components/knowledge/KnowledgeHubNav";
import { KnowledgeHero } from "@/components/knowledge/KnowledgeHero";
import { Section } from "@/components/knowledge/Section";
import { PersonaExplorer } from "@/features/stories/components/PersonaExplorer";
import { StoryMap } from "@/features/stories/components/StoryMap";
import { allStories, personas } from "@/data/knowledge/personas";

export const metadata: Metadata = {
  title: "People & User Stories | EnergySphere",
  description:
    "Meet the people who run the oil and gas value chain — operators, engineers, planners and managers — and the user stories that shape EnergySphere's digital solutions.",
};

const principles = [
  { title: "Start with the person", body: "Every feature begins with a real role in the value chain and a problem they face today." },
  { title: "Tie it to a KPI", body: "Each story names the business or safety KPI it should move, so value can be measured." },
  { title: "Make it testable", body: "Acceptance criteria in Given / When / Then form define what 'done' means." },
  { title: "Release in slices", body: "MVP proves value, P1 predicts and prevents, P2 optimises decisions." },
];

export default function StoriesPage() {
  const mustCount = allStories.filter((s) => s.priority === "Must").length;
  return (
    <main id="main-content" tabIndex={-1} className="bg-slate-50 text-slate-900 focus:outline-none">
      <KnowledgeHero
        eyebrow="People & User Stories"
        title="Built around the people who keep energy flowing"
        description="Behind every barrel is a team of operators, engineers, planners and managers. These personas show their day, their frustrations, and how digital tools change their work."
        image="field-operator"
        stats={[
          { value: String(personas.length), label: "Personas" },
          { value: String(allStories.length), label: "User stories" },
          { value: String(mustCount), label: "Must-have stories" },
          { value: "3", label: "Release slices" },
        ]}
      />
      <KnowledgeHubNav />

      <Section eyebrow="Meet the team" title="Six roles across the value chain" intro="Choose a persona to see their day, pain points, and the user stories that solve them. Personas are illustrative and use fictional names.">
        <PersonaExplorer personas={personas} />
      </Section>

      <Section tone="muted" eyebrow="Roadmap" title="Story map: what ships when" intro="Each column is a persona and each row is a release. Reading across a row shows what every user gets in that release.">
        <StoryMap personas={personas} />
      </Section>

      <Section tone="dark" eyebrow="How we write stories" title="Principles behind the backlog">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((pr, i) => (
            <li key={pr.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="text-sm font-bold text-amber-400">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{pr.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pr.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/business" className="rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-amber-400">See the business impact →</Link>
          <Link href="/equipment" className="rounded-lg border border-white/30 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Explore the equipment</Link>
        </div>
      </Section>
    </main>
  );
}
