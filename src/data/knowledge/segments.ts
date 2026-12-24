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
    accent: "text-amber-600",
    gradient: "from-amber-500 to-orange-600",
  },
  midstream: {
    label: "Midstream",
    academyHref: "/academy/midstream",
    badge: "bg-sky-100 text-sky-800 ring-sky-200",
    accent: "text-sky-600",
    gradient: "from-sky-500 to-blue-700",
  },
  refining: {
    label: "Refining",
    academyHref: "/academy/refining",
    badge: "bg-violet-100 text-violet-800 ring-violet-200",
    accent: "text-violet-600",
    gradient: "from-violet-500 to-purple-700",
  },
  distribution: {
    label: "Distribution",
    academyHref: "/academy/distribution",
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    accent: "text-emerald-600",
    gradient: "from-emerald-500 to-teal-700",
  },
  marketing: {
    label: "Marketing & Retail",
    academyHref: "/academy/marketing",
    badge: "bg-rose-100 text-rose-800 ring-rose-200",
    accent: "text-rose-600",
    gradient: "from-rose-500 to-pink-700",
  },
};

export const segmentOrder: ValueChainSegment[] = [
  "upstream",
  "midstream",
  "refining",
  "distribution",
  "marketing",
];
