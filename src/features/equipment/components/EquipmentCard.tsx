import Image from "next/image";
import Link from "next/link";
import type { EquipmentCardData } from "@/types/equipment";
import { segmentMeta } from "@/data/knowledge/segments";
import { stage3Images } from "@/data/knowledge/media";

export function EquipmentCard({ item }: { item: EquipmentCardData }) {
  const seg = segmentMeta[item.segment];
  const img = item.image ? stage3Images[item.image] : undefined;
  return (
    <Link
      href={`/equipment/${item.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition motion-safe:hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${seg.gradient}`}>
        {img ? (
          <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-90 transition motion-safe:group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" aria-hidden />
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/90">{item.category}</span>
        </div>
        {item.safetyCritical ? (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white">Safety-critical</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className={`inline-flex w-fit rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${seg.badge}`}>{seg.label}</span>
        <h3 className="mt-3 text-lg font-semibold text-slate-900 group-hover:text-amber-700">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.tagline}</p>
        <span className="mt-4 text-sm font-semibold text-amber-700">Explore equipment →</span>
      </div>
    </Link>
  );
}
