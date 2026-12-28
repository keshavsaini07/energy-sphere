"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Persona, Priority, Release } from "@/types/impact";
import { segmentMeta } from "@/data/knowledge/segments";

const priorityStyle: Record<Priority, string> = {
  Must: "bg-red-100 text-red-800",
  Should: "bg-amber-100 text-amber-800",
  Could: "bg-slate-100 text-slate-700",
};
const releaseStyle: Record<Release, string> = {
  MVP: "bg-emerald-700 text-white",
  P1: "bg-sky-700 text-white",
  P2: "bg-violet-600 text-white",
};

function segmentLabel(p: Persona) {
  return p.segment === "cross-cutting" ? "Cross-cutting" : segmentMeta[p.segment].label;
}
function segmentGradient(p: Persona) {
  return p.segment === "cross-cutting" ? "from-red-600 to-rose-800" : segmentMeta[p.segment].gradient;
}

export function PersonaExplorer({ personas }: { personas: Persona[] }) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = personas[index];

  const onKeyDown = (e: { key: string; preventDefault: () => void }) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % personas.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + personas.length) % personas.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = personas.length - 1;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  if (!p) return null;

  return (
    <div>
      <div role="tablist" aria-label="Personas" className="flex gap-3 overflow-x-auto pb-2" onKeyDown={onKeyDown}>
        {personas.map((x, i) => {
          const active = i === index;
          return (
            <button
              key={x.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${x.id}`}
              aria-selected={active}
              aria-controls={`panel-${x.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-800 hover:border-slate-400"
              }`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${segmentGradient(x)} font-bold text-white`} aria-hidden>
                {x.name.charAt(0)}
              </span>
              <span>
                <span className="block text-sm font-semibold">{x.name}</span>
                <span className={`block text-xs ${active ? "text-slate-300" : "text-slate-500"}`}>{x.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} className="mt-6 space-y-6">
        {/* Profile */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className={`rounded-3xl bg-gradient-to-br ${segmentGradient(p)} p-6 text-white sm:p-8`}>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/80">{segmentLabel(p)} · {p.location}</p>
            <h3 className="mt-2 text-2xl font-bold">{p.name}, {p.role}</h3>
            <blockquote className="mt-4 border-l-4 border-white/50 pl-4 text-lg italic">“{p.quote}”</blockquote>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">Goals</h4>
                <ul className="mt-2 space-y-1 text-sm">{p.goals.map((g) => <li key={g}>✓ {g}</li>)}</ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">Pain points</h4>
                <ul className="mt-2 space-y-1 text-sm">{p.painPoints.map((g) => <li key={g}>✕ {g}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h4 className="font-semibold text-slate-900">A day in the life — today</h4>
            <ol className="relative mt-4 space-y-4 border-l-2 border-slate-200 pl-6">
              {p.day.map((d) => (
                <li key={d.time} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-slate-400" aria-hidden />
                  <span className="text-xs font-bold text-slate-500">{d.time}</span>
                  <p className="text-sm text-slate-700">{d.activity}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-red-50 p-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-red-700">Before</h5>
                <p className="mt-1 text-sm text-slate-700">{p.before}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-700">With EnergySphere</h5>
                <p className="mt-1 text-sm text-slate-700">{p.after}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stories */}
        <h4 className="text-xl font-bold text-slate-900">{p.name}&apos;s user stories</h4>
        <ul className="grid gap-4 lg:grid-cols-2">
          {p.stories.map((s) => (
            <li key={s.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-500">{s.id}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${releaseStyle[s.release]}`}>{s.release}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${priorityStyle[s.priority]}`}>{s.priority}</span>
                <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{s.module}</span>
              </div>
              <h5 className="mt-3 text-lg font-semibold text-slate-900">{s.title}</h5>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <strong>As a</strong> {s.asA}, <strong>I want</strong> {s.iWant}, <strong>so that</strong> {s.soThat}.
              </p>
              <details className="group mt-4 rounded-xl bg-slate-50 p-4">
                <summary className="cursor-pointer text-sm font-semibold text-slate-800 marker:text-amber-600">
                  Acceptance criteria ({s.acceptance.length})
                </summary>
                <ul className="mt-3 space-y-2">
                  {s.acceptance.map((a) => (
                    <li key={a} className="text-sm text-slate-700">• {a}</li>
                  ))}
                </ul>
              </details>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">KPIs:</span>
                {s.kpis.map((k) => (
                  <span key={k} className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-800 ring-1 ring-amber-200">{k}</span>
                ))}
              </div>
              {s.equipmentSlugs && s.equipmentSlugs.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="font-semibold text-slate-500">Equipment:</span>
                  {s.equipmentSlugs.map((slug) => (
                    <Link key={slug} href={`/equipment/${slug}`} className="text-amber-700 underline hover:text-amber-900">
                      {slug.replace(/-/g, " ")}
                    </Link>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
