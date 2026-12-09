import { CHAPTERS, DOMAINS, chapter as getChapter } from "@/data/curriculum";
import type { Chapter, DomainId } from "@/data/curriculum/types";
import { ROADMAPS } from "@/data/roadmaps";

export interface PlanInput {
  track: "6mo" | "1yr" | "2yr";
  hoursPerWeek: number;
  weeksOff: number;
  goal: "board" | "jee-main" | "jee-adv" | "olympiad";
  startDate: string;
}

export interface PlanWeek {
  week: number;
  label: string;
  totalMinutes: number;
  items: { id: string; minutes: number; domain: DomainId }[];
}

export interface Plan {
  weeks: PlanWeek[];
  totalChapters: number;
  totalMinutes: number;
  utilisation: number;
  endDate: string;
  warnings: string[];
  /** chapters that actually got a slot inside the calendar */
  placedChapters: number;
  /** chapters in scope that the calendar could not fit at all */
  unplaced: { id: string; title: string; minutes: number }[];
  /** hours of teaching the calendar can absorb in total */
  capacityMinutes: number;
}

export const TRACK_WEEKS = { "6mo": 26, "1yr": 52, "2yr": 96 } as const;

/** Goal decides which chapters are in scope and how many stages they get. */
export function scopeFor(goal: PlanInput["goal"]): Chapter[] {
  const order: Record<string, string[]> = {
    board: ["board", "jee-main"],
    "jee-main": ["board", "jee-main"],
    "jee-adv": ["board", "jee-main", "jee-adv"],
    olympiad: ["board", "jee-main", "jee-adv", "nsep", "inpho", "apho", "ipho"],
  };
  const allowed = order[goal];
  const chs = CHAPTERS.filter((c) => c.exams.some((e) => allowed.includes(e)));
  return sortByDependency(chs);
}

/** Topological-ish ordering: prereqs first, then domain, then level. */
export function sortByDependency(chs: Chapter[]): Chapter[] {
  const ids = new Set(chs.map((c) => c.id));
  const out: Chapter[] = [];
  const seen = new Set<string>();
  const visit = (c: Chapter) => {
    if (seen.has(c.id)) return;
    seen.add(c.id);
    for (const p of c.prereqs) {
      if (!ids.has(p)) continue;
      const pc = getChapter(p);
      if (pc) visit(pc);
    }
    out.push(c);
  };
  const sorted = [...chs].sort((a, b) => a.level - b.level || a.fpmWeek! - b.fpmWeek! || a.title.localeCompare(b.title));
  sorted.forEach(visit);
  return out;
}

export function buildPlan(input: PlanInput): Plan {
  const weeks = TRACK_WEEKS[input.track];
  const usable = Math.max(1, weeks - input.weeksOff);
  const minutesPerWeek = input.hoursPerWeek * 60;
  const capacity = usable * minutesPerWeek;

  const scoped = scopeFor(input.goal);
  const totalMinutes = scoped.reduce((s, c) => s + c.minutes, 0);
  const warnings: string[] = [];
  const spareWeeks = input.weeksOff;

  if (totalMinutes > capacity) {
    warnings.push(
      `This scope needs ${Math.round(totalMinutes / 60)} hours of teaching. The calendar provides ${Math.round(capacity / 60)} at ${input.hoursPerWeek} h/week — you are ${Math.round((totalMinutes - capacity) / 60)} hours short before any revision.`,
    );
  }
  if (input.hoursPerWeek > 30) {
    warnings.push("Above 30 hours per week is not a study plan, it is a burnout plan. Cut it down.");
  }
  if (input.track === "6mo" && (input.goal === "olympiad" || input.goal === "jee-adv")) {
    warnings.push(
      `Six months is not enough for ${input.goal === "olympiad" ? "an olympiad" : "JEE Advanced"} from scratch. Consider the two-year track.`,
    );
  }

  const plan: PlanWeek[] = [];
  let cursor = 0;

  for (let w = 1; w <= usable; w++) {
    const items: PlanWeek["items"] = [];
    let spent = 0;
    while (cursor < scoped.length) {
      const c = scoped[cursor];
      if (spent + c.minutes > minutesPerWeek) break;
      items.push({ id: c.id, minutes: c.minutes, domain: c.domain });
      spent += c.minutes;
      cursor++;
    }
    plan.push({ week: w, label: weekLabel(input.startDate, w), totalMinutes: spent, items });
    // Everything is scheduled — stop early rather than padding empty weeks.
    if (cursor >= scoped.length && plan.length >= 4) break;
  }

  const placed = scoped.slice(0, cursor);
  const unplaced = scoped.slice(cursor).map((c) => ({ id: c.id, title: c.title, minutes: c.minutes }));

  if (unplaced.length > 0) {
    const extraWeeks = Math.ceil(unplaced.reduce((s, c) => s + c.minutes, 0) / minutesPerWeek);
    warnings.push(
      `${unplaced.length} chapter${unplaced.length === 1 ? "" : "s"} (${Math.round(unplaced.reduce((s, c) => s + c.minutes, 0) / 60)} h) do not fit in the calendar — you need about ${extraWeeks} more week${extraWeeks === 1 ? "" : "s"}. They are listed below rather than silently dropped.`,
    );
  } else if (plan.length < usable) {
    warnings.push(
      `Your schedule has ${usable - plan.length} spare week${usable - plan.length === 1 ? "" : "s"}. Use them for revision, not for new chapters.`,
    );
  }
  if (spareWeeks === 0) {
    warnings.push("Zero weeks off is how plans break. Put one buffer week per two months into that field.");
  }

  const endDate = addWeeks(input.startDate, plan.length + input.weeksOff);

  return {
    weeks: plan,
    totalChapters: scoped.length,
    placedChapters: placed.length,
    totalMinutes,
    utilisation: Math.round((plan.reduce((s, w) => s + w.totalMinutes, 0) / (plan.length * minutesPerWeek || 1)) * 100),
    capacityMinutes: capacity,
    endDate,
    warnings,
    unplaced,
  };
}

function addWeeks(iso: string, n: number) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n * 7);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function weekLabel(iso: string, w: number) {
  const start = new Date(iso + "T00:00:00");
  start.setDate(start.getDate() + (w - 1) * 7);
  return start.toLocaleDateString("en", { day: "numeric", month: "short" });
}

export function planSummary(input: PlanInput) {
  const scope = scopeFor(input.goal);
  return {
    chapters: scope.length,
    minutes: scope.reduce((s, c) => s + c.minutes, 0),
    domains: [...new Set(scope.map((c) => c.domain))].map((d) => ({
      ...DOMAINS.find((x) => x.id === d)!,
      chapters: scope.filter((c) => c.domain === d).length,
      hours: Math.round(scope.filter((c) => c.domain === d).reduce((s, c) => s + c.minutes, 0) / 60),
    })),
  };
}

export const ROADMAP_FOR_GOAL: Record<PlanInput["goal"], string> = {
  board: "class10-to-boards",
  "jee-main": "class10-to-jee-main",
  "jee-adv": "class10-to-jee-adv",
  olympiad: "class10-to-inpho",
};

export function relatedRoadmap(goal: PlanInput["goal"]) {
  const slug = ROADMAP_FOR_GOAL[goal];
  return ROADMAPS.find((r) => r.slug === slug);
}
