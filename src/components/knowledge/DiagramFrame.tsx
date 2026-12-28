import type { ReactNode } from "react";

interface Props {
  title: string;
  caption?: string;
  /** Minimum render width in px so labels stay legible on phones (container scrolls). */
  minWidth?: number;
  children: ReactNode;
}

export function DiagramFrame({ title, caption, minWidth = 560, children }: Props) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <figcaption className="mb-4">
        <span className="block text-base font-semibold text-slate-900">{title}</span>
        {caption ? <span className="mt-1 block text-sm text-slate-600">{caption}</span> : null}
      </figcaption>
      <div role="region" className="overflow-x-auto rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500" tabIndex={0} aria-label={`${title} (scrolls horizontally on small screens)`}>
        <div style={{ minWidth }}>{children}</div>
      </div>
    </figure>
  );
}
