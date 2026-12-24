"use client";

import { useMemo, useState } from "react";
import type { EquipmentCategory, EquipmentItem, ValueChainSegment } from "@/types/equipment";
import { segmentMeta, segmentOrder } from "@/data/knowledge/segments";
import { EquipmentCard } from "./EquipmentCard";

interface Props {
  items: EquipmentItem[];
  categories: EquipmentCategory[];
}

type SegmentFilter = ValueChainSegment | "all";

export function EquipmentExplorer({ items, categories }: Props) {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<SegmentFilter>("all");
  const [category, setCategory] = useState<EquipmentCategory | "all">("all");
  const [criticalOnly, setCriticalOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((e) => {
      if (segment !== "all" && e.segment !== segment) return false;
      if (category !== "all" && e.category !== category) return false;
      if (criticalOnly && !e.safetyCritical) return false;
      if (!q) return true;
      const haystack = [e.name, e.tagline, e.summary, ...e.components.map((c) => c.name)].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query, segment, category, criticalOnly]);

  const reset = () => {
    setQuery("");
    setSegment("all");
    setCategory("all");
    setCriticalOnly(false);
  };

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
      active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
    }`;

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-end">
          <div>
            <label htmlFor="eq-search" className="block text-sm font-medium text-slate-700">Search equipment</label>
            <input
              id="eq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. compressor, valve, tank, catalyst…"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
          </div>
          <div>
            <label htmlFor="eq-category" className="block text-sm font-medium text-slate-700">Category</label>
            <select
              id="eq-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as EquipmentCategory | "all")}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 lg:w-56"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2 pb-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={criticalOnly}
              onChange={(e) => setCriticalOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-red-600"
            />
            Safety-critical only
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by value-chain segment">
          <button type="button" aria-pressed={segment === "all"} className={chip(segment === "all")} onClick={() => setSegment("all")}>
            All segments
          </button>
          {segmentOrder.map((s) => (
            <button key={s} type="button" aria-pressed={segment === s} className={chip(segment === s)} onClick={() => setSegment(s)}>
              {segmentMeta[s].label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-600" aria-live="polite">
        Showing <strong className="text-slate-900">{filtered.length}</strong> of {items.length} assets
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.slug}>
              <EquipmentCard item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No equipment matches these filters.</p>
          <button type="button" onClick={reset} className="mt-3 text-sm font-semibold text-amber-700 hover:underline">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
