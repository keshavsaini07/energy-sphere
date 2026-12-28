import Image from "next/image";
import type { ReactNode } from "react";
import { stage3Images, IMAGE_HEIGHT, IMAGE_WIDTH, type Stage3ImageKey } from "@/data/knowledge/media";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  image?: Stage3ImageKey;
  /** Tailwind gradient classes used when there is no image, e.g. "from-sky-500 to-blue-700". */
  gradient?: string;
  stats?: { value: string; label: string }[];
  children?: ReactNode;
}

export function KnowledgeHero({ eyebrow, title, description, image, gradient = "from-slate-800 to-slate-950", stats, children }: Props) {
  const img = image ? stage3Images[image] : undefined;
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      {img ? (
        <Image
          src={img.src}
          alt={img.alt}
          width={IMAGE_WIDTH}
          height={IMAGE_HEIGHT}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      ) : (
        <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${gradient}`} aria-hidden />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
        {stats && stats.length > 0 ? (
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <dt className="text-xs text-slate-300">{s.label}</dt>
                <dd className="mt-1 text-2xl font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      {img ? (
        <p className="absolute bottom-2 right-3 text-[11px] text-white/75">Illustration generated with Microsoft Copilot</p>
      ) : null}
    </section>
  );
}
