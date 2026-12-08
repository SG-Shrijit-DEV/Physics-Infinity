import type { Chapter, Domain, DomainId } from "./types";
import { DOMAINS } from "./types";
import { FOUNDATIONS } from "./foundations";
import { MECHANICS } from "./mechanics";
import { FLUIDS_THERMAL } from "./fluids-thermal";
import { ELECTRICITY } from "./electricity";
import { MAGNETISM } from "./magnetism";
import { OPTICS } from "./optics";
import { MODERN } from "./modern";
import { ADVANCED } from "./advanced";
import { DEEP_DIVES_A } from "@/data/deep-dives-a";
import { DEEP_DIVES_B } from "@/data/deep-dives-b";
import { DEEP_DIVES_C } from "@/data/deep-dives-c";
import { EXTRA_PITFALLS, EXTRA_TRICKS } from "@/data/enrichment";
import { EXTRA_FORMULAS } from "@/data/formulas-extra";

export * from "./types";

export const CHAPTERS: Chapter[] = [
  ...FOUNDATIONS,
  ...MECHANICS.filter((c) => c.domain !== "advanced"),
  ...FLUIDS_THERMAL.filter((c) => c.domain !== "advanced"),
  ...ELECTRICITY.filter((c) => c.domain !== "advanced"),
  ...MAGNETISM,
  ...OPTICS,
  ...MODERN.filter((c) => c.domain !== "advanced"),
  ...ADVANCED,
  ...MECHANICS.filter((c) => c.domain === "advanced"),
  ...FLUIDS_THERMAL.filter((c) => c.domain === "advanced"),
  ...ELECTRICITY.filter((c) => c.domain === "advanced"),
  ...MODERN.filter((c) => c.domain === "advanced"),
];

/** Insertion order matters for the "recommended path". */
/** Merge the long-form essay library into the chapter records once, at module load. */
const DEEP = { ...DEEP_DIVES_A, ...DEEP_DIVES_B, ...DEEP_DIVES_C };
for (const c of CHAPTERS) {
  if (!c.deepDive && DEEP[c.id]) c.deepDive = DEEP[c.id];
  const pit = EXTRA_PITFALLS[c.id];
  if (pit) c.pitfalls = [...new Set([...c.pitfalls, ...pit])];
  const trk = EXTRA_TRICKS[c.id];
  if (trk) c.tricks = [...new Set([...c.tricks, ...trk])];
  const fml = EXTRA_FORMULAS[c.id];
  if (fml) {
    const names = new Set(c.formulas.map((f) => f.name.toLowerCase()));
    c.formulas = [...c.formulas, ...fml.filter((f) => !names.has(f.name.toLowerCase()))];
  }
}

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
);

export { DOMAINS };

export function chaptersByDomain(domain: DomainId): Chapter[] {
  return CHAPTERS.filter((c) => c.domain === domain);
}

export function domainOf(id: DomainId): Domain {
  return DOMAINS.find((d) => d.id === id) ?? DOMAINS[0];
}

export function chapter(id: string): Chapter | undefined {
  return CHAPTER_MAP[id];
}

/** Topological-ish order used by the roadmap. */
export const PATH_ORDER: string[] = CHAPTERS.map((c) => c.id);

export const TOTAL_MINUTES = CHAPTERS.reduce((s, c) => s + c.minutes, 0);
export const TOTAL_FORMULAS = CHAPTERS.reduce((s, c) => s + c.formulas.length, 0);
export const TOTAL_CHAPTERS = CHAPTERS.length;

export function searchChapters(q: string): Chapter[] {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return CHAPTERS.filter((c) =>
    [c.title, c.blurb, c.why, ...c.tags, ...c.ideas, ...c.formulas.map((f) => f.name)]
      .join(" ")
      .toLowerCase()
      .includes(t),
  );
}

/** All formulas flattened, for the Formula Universe. */
export interface FormulaEntry {
  chapterId: string;
  chapterTitle: string;
  domain: DomainId;
  name: string;
  latex: string;
  note: string;
}

export const ALL_FORMULAS: FormulaEntry[] = CHAPTERS.flatMap((c) =>
  c.formulas.map((f) => ({
    chapterId: c.id,
    chapterTitle: c.title,
    domain: c.domain,
    name: f.name,
    latex: f.latex,
    note: f.note,
  })),
);

export function prerequisitesDeep(id: string, seen = new Set<string>()): string[] {
  const ch = chapter(id);
  if (!ch) return [];
  const out: string[] = [];
  for (const p of ch.prereqs) {
    if (seen.has(p)) continue;
    seen.add(p);
    out.push(p);
    out.push(...prerequisitesDeep(p, seen));
  }
  return out;
}

export function dependents(id: string): Chapter[] {
  return CHAPTERS.filter((c) => c.prereqs.includes(id));
}
