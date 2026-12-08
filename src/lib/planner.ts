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

  if (totalMinutes > capacity) {
    const ratio = totalMinutes / capacity;
    warnings.push(
      `This scope needs ${Math.round(totalMinutes / 60)} hours but the schedule provides ${Math.round(capacity / 60)}. At ${input.hoursPerWeek} h/week you will cover about ${Math.round((100 / ratio))}% of it — reduce the goal, extend the track, or accept partial depth.`,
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
  let acc = 0;

  for (let w = 1; w <= usable; w++) {
    const target = acc + minutesPerWeek;
    const items: PlanWeek["items"] = [];
    let spent = 0;
    while (cursor < scoped.length && spent + scoped[cursor].minutes <= minutesPerWeek - spent) {
      const c = scoped[cursor];
      if (spent + c.minutes > minutesPerWeek) break;
      items.push({ id: c.id, minutes: c.minutes, domain: c.domain });
      spent += c.minutes;
      cursor++;
    }
    // Sunday is always review — mark it by leaving a small gap
    acc = target;
    plan.push({ week: w, label: weekLabel(input.startDate, w), totalMinutes: spent, items });
    if (cursor >= scoped.length && w > 4) break;
  }

  const endDate = addWeeks(input.startDate, plan.length + input.weeksOff);

  return {
    weeks: plan,
    totalChapters: scoped.length,
    totalMinutes,
    utilisation: Math.round((plan.reduce((s, w) => s + w.totalMinutes, 0) / (plan.length * minutesPerWeek || 1)) * 100),
    endDate,
    warnings,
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
    domains: [...new Set(scope.map((c) => c.domain))].map((d) => DOMAINS.find((x) => x.id === d)!),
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
