import type { MetadataRoute } from "next";
import { CHAPTERS, DOMAINS } from "@/data/curriculum";
import { ROADMAPS } from "@/data/roadmaps";
import { SIMS } from "@/data/sims";
import { BOOKS } from "@/data/library";
import { CLASSROOMS } from "@/data/fpm";

// Required for `output: "export"` — the sitemap is generated at build time.
export const dynamic = "force-static";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://sg-shrijit-dev.github.io/Physics-Infinity";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "", "/learn", "/roadmaps", "/practice", "/simulations", "/lab", "/questions", "/olympiad", "/tutor", "/graph",
    "/pricing", "/fpm", "/fpm/classrooms", "/fpm/schedule", "/fpm/homework", "/fpm/tests", "/fpm/enroll", "/library", "/formulas",
    "/encyclopedia", "/dashboard", "/dashboard/mistakes", "/dashboard/achievements", "/planner", "/arena", "/search",
  ].map((p) => ({ url: `${BASE}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 }));

  return [
    ...staticRoutes,
    ...CHAPTERS.map((c) => ({ url: `${BASE}/learn/${c.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...DOMAINS.map((d) => ({ url: `${BASE}/learn?domain=${d.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...ROADMAPS.map((r) => ({ url: `${BASE}/roadmaps/${r.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...SIMS.map((s) => ({ url: `${BASE}/simulations/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...BOOKS.map((b) => ({ url: `${BASE}/library/${b.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...CLASSROOMS.map((c) => ({ url: `${BASE}/fpm/classrooms/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
