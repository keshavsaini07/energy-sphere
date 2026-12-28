import type { MetadataRoute } from "next";
import { equipment } from "@/data/equipment";

/**
 * OPTIONAL — copy to src/app/sitemap.ts only if you don't already have one.
 * Set NEXT_PUBLIC_SITE_URL in your environment (e.g. https://energysphere.example.com).
 * Add your Stage 1 Industry Explorer routes to `staticRoutes` if they exist.
 */
const BASE = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const staticRoutes = [
  "/",
  "/academy",
  "/academy/upstream",
  "/academy/midstream",
  "/academy/refining",
  "/academy/distribution",
  "/academy/marketing",
  "/equipment",
  "/safety",
  "/transition",
  "/videos",
  "/stories",
  "/business",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({ url: `${BASE}${path}`, lastModified: now, priority: path === "/" ? 1 : 0.8 })),
    ...equipment.map((e) => ({ url: `${BASE}/equipment/${e.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
