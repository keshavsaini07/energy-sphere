"use client";

import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit?: string;
  hint?: string;
  error?: string;
  step?: number;
}

export function NumberField({ id, label, value, onChange, unit, hint, error, step = 1 }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="mt-1 flex rounded-lg border border-slate-300 bg-white focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-200">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="w-full min-w-0 rounded-lg bg-transparent px-3 py-2 text-slate-900 focus:outline-none"
        />
        {unit ? <span className="flex items-center whitespace-nowrap pr-3 text-xs text-slate-500">{unit}</span> : null}
      </div>
      {hint ? <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500">{hint}</p> : null}
      {error ? <p id={`${id}-err`} className="mt-1 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}

export function ResultStat({ label, value, emphasis = false, tone = "default" }: { label: string; value: string; emphasis?: boolean; tone?: "default" | "good" | "bad" }) {
  const toneClass = tone === "good" ? "text-emerald-400" : tone === "bad" ? "text-red-400" : "text-white";
  return (
    <div className={`rounded-xl p-4 ${emphasis ? "bg-amber-500/15 ring-1 ring-amber-400/40" : "bg-white/5"}`}>
      <dt className="text-xs text-slate-300">{label}</dt>
      <dd className={`mt-1 font-bold ${emphasis ? "text-2xl" : "text-lg"} ${emphasis && tone === "default" ? "text-amber-300" : toneClass}`}>{value}</dd>
    </div>
  );
}

interface ShellProps {
  title: string;
  question: string;
  inputs: ReactNode;
  results: ReactNode;
  insight: ReactNode;
  /** Short sentence read by screen readers when the headline result changes. */
  announcement: string;
  onReset: () => void;
}

export function CalculatorShell({ title, question, inputs, results, insight, announcement, onReset }: ShellProps) {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1.1fr_1fr]">
      <form className="p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} noValidate>
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-600">{question}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">{inputs}</div>
        <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-amber-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
          Reset to example values
        </button>
      </form>
      <div className="bg-slate-950 p-6 text-white sm:p-8">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-400">Result</h4>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">{results}</dl>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
        <div className="mt-6 rounded-xl border border-white/10 p-4 text-sm leading-relaxed text-slate-300">{insight}</div>
      </div>
    </div>
  );
}

/** Parse a field; returns number or an error message. */
export function parseField(raw: string, min: number, max: number): { value: number; error?: string } {
  if (raw.trim() === "") return { value: min, error: "Enter a value" };
  const n = Number(raw);
  if (!Number.isFinite(n)) return { value: min, error: "Enter a valid number" };
  if (n < min) return { value: min, error: `Minimum is ${min.toLocaleString("en-US")}` };
  if (n > max) return { value: max, error: `Maximum is ${max.toLocaleString("en-US")}` };
  return { value: n };
}
