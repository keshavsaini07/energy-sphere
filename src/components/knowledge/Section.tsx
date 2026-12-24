import type { ReactNode } from "react";

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "white" | "muted" | "dark";
  children: ReactNode;
}

const tones = {
  white: "bg-white text-slate-900",
  muted: "bg-slate-50 text-slate-900",
  dark: "bg-slate-950 text-white",
};

export function Section({ id, eyebrow, title, intro, tone = "white", children }: Props) {
  const dark = tone === "dark";
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${tones[tone]}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          {eyebrow ? (
            <p className={`text-sm font-semibold uppercase tracking-widest ${dark ? "text-amber-400" : "text-amber-600"}`}>{eyebrow}</p>
          ) : null}
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {intro ? <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{intro}</p> : null}
        </header>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
