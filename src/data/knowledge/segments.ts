import type { ValueChainSegment } from "@/types/equipment";

/**
 * Literal Tailwind class strings (never build class names dynamically,
 * or Tailwind will purge them).
 */
export const segmentMeta: Record<
  ValueChainSegment,
  { label: string; academyHref: string; badge: string; accent: string; gradient: string }
> = {
  upstream: {
    label: "Upstream",
    academyHref: "/academy/upstream",
    badge: "bg-amber-100 text-amber-800 ring-amber-200",
    accent: "text-amber-700",
    gradient: "from-amber-700 to-orange-800",
  },
  midstream: {
    label: "Midstream",
    academyHref: "/academy/midstream",
    badge: "bg-sky-100 text-sky-800 ring-sky-200",
    accent: "text-sky-700",
    gradient: "from-sky-700 to-blue-800",
  },
  refining: {
    label: "Refining",
    academyHref: "/academy/refining",
    badge: "bg-violet-100 text-violet-800 ring-violet-200",
    accent: "text-violet-700",
    gradient: "from-violet-600 to-purple-800",
  },
  distribution: {
    label: "Distribution",
    academyHref: "/academy/distribution",
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    accent: "text-emerald-700",
    gradient: "from-emerald-700 to-teal-800",
  },
  marketing: {
    label: "Marketing & Retail",
    academyHref: "/academy/marketing",
    badge: "bg-rose-100 text-rose-800 ring-rose-200",
    accent: "text-rose-700",
    gradient: "from-rose-600 to-pink-800",
  },
};

export const segmentOrder: ValueChainSegment[] = [
  "upstream",
  "midstream",
  "refining",
  "distribution",
  "marketing",
];
