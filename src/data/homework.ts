import { CHAPTERS, chapter as getChapter } from "@/data/curriculum";
import { dayKey } from "@/lib/cn";

/* Daily homework is generated deterministically from the date, so every student
   sees the same assignment on the same day and it never needs a backend. */

export interface HomeworkTask {
  id: string;
  kind: "read" | "watch" | "solve" | "simulate" | "write" | "revise";
  title: string;
  detail: string;
  chapterId?: string;
  href?: string;
  estimate: number; // minutes
  xp: number;
}

export interface DailyHomework {
  date: string;
  dayName: string;
  theme: string;
  tasks: HomeworkTask[];
  totalMinutes: number;
  totalXp: number;
  /** weeks into the 2-year programme */
  week: number;
}

const EPOCH = Date.UTC(2026, 0, 5); // Monday, 5 Jan 2026 — programme start

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

function pickN<T>(arr: T[], n: number, seed: string): T[] {
  const out: T[] = [];
  const used = new Set<number>();
  let i = 0;
  while (out.length < Math.min(n, arr.length) && i < 200) {
    const idx = Math.floor(hash(seed + ":" + i) * arr.length);
    if (!used.has(idx)) {
      used.add(idx);
      out.push(arr[idx]);
    }
    i++;
  }
  return out;
}

export function weekNumber(date = new Date()) {
  return Math.floor((date.getTime() - EPOCH) / (7 * 864e5)) + 1;
}

const THEMES = [
  "Derivation day — rebuild, don't reread",
  "Concept before calculation",
  "One hard problem beats ten easy ones",
  "Look for the invariant",
  "Sketch the graph first",
  "Explain it without notes",
  "Speed only after accuracy",
];

export function getHomework(dateStr = dayKey()): DailyHomework {
  const date = new Date(dateStr + "T00:00:00Z");
  const day = date.getUTCDay();
  const week = weekNumber(date);
  const dayName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][day];

  // pick a chapter relevant to the day
  const pool = CHAPTERS.filter((c) => c.level >= 2);
  const ch1 = pool[Math.floor(hash(dateStr + "c1") * pool.length)];
  const ch2 = pool[Math.floor(hash(dateStr + "c2") * pool.length)];
  // a two-chapter paper with the same chapter twice is not a mixed paper
  const partner = ch2.id === ch1.id ? pool[(pool.indexOf(ch1) + 7) % pool.length] : ch2;
  const revision = pickN(CHAPTERS, 2, dateStr + "rev");

  const theme = THEMES[Math.floor(hash(dateStr + "theme") * THEMES.length)];
  const isTest = day === 6;
  const isReview = day === 0;

  const tasks: HomeworkTask[] = [];

  if (isReview) {
    tasks.push(
      {
        id: `${dateStr}-rev1`,
        kind: "revise",
        title: `Revision queue: ${revision[0].title}`,
        detail: `Clear every spaced-repetition card for ${revision[0].title}. Re-derive the three key formulas from memory before checking.`,
        chapterId: revision[0].id,
        href: `/learn/${revision[0].id}?stage=3`,
        estimate: 25,
        xp: 30,
      },
      {
        id: `${dateStr}-rev2`,
        kind: "revise",
        title: `Revision queue: ${revision[1].title}`,
        detail: `Same cycle for ${revision[1].title}. If a formula does not come back in 30 seconds, mark the chapter weak.`,
        chapterId: revision[1].id,
        href: `/learn/${revision[1].id}?stage=3`,
        estimate: 25,
        xp: 30,
      },
      {
        id: `${dateStr}-err`,
        kind: "write",
        title: "Rewrite your error log",
        detail: "Open the Mistake Notebook and rewrite the three most recent mistakes as a single sentence each: what principle did I miss?",
        href: "/dashboard/mistakes",
        estimate: 20,
        xp: 25,
      },
    );
  } else if (isTest) {
    tasks.push(
      {
        id: `${dateStr}-test`,
        kind: "solve",
        title: `Weekly test — ${ch1.title} + ${partner.title}`,
        detail: "Timed, closed-book, 90 minutes. Submit before checking any solution.",
        chapterId: ch1.id,
        href: `/practice/run?chapters=${ch1.id},${partner.id}&stage=10&n=25&mode=timed&limit=90&seed=${dateStr}`,
        estimate: 90,
        xp: 120,
      },
      {
        id: `${dateStr}-arena`,
        kind: "solve",
        title: "Challenge arena — one problem",
        detail: "One stage-11 problem. If you solve it, log the method; if you do not, log exactly where the idea broke.",
        chapterId: ch1.id,
        href: `/learn/${ch1.id}?stage=11`,
        estimate: 35,
        xp: 60,
      },
    );
  } else {
    tasks.push(
      {
        id: `${dateStr}-read`,
        kind: "read",
        title: `Theory: ${ch1.title}`,
        detail: `${ch1.ideas[0]} Write the chapter's three most important formulas from memory afterwards.`,
        chapterId: ch1.id,
        href: `/learn/${ch1.id}?stage=3`,
        estimate: 35,
        xp: 35,
      },
      {
        id: `${dateStr}-watch`,
        kind: "watch",
        title: `Lecture track: ${ch1.title}`,
        detail: `Watch the ${day % 2 === 0 ? "JEE-level" : "beginner"} lecture. Pause before each derivation and attempt it yourself.`,
        chapterId: ch1.id,
        href: `/learn/${ch1.id}?stage=2`,
        estimate: 45,
        xp: 40,
      },
      {
        id: `${dateStr}-solve1`,
        kind: "solve",
        title: `Practice set — ${ch1.title}`,
        detail: `Ten questions at stage ${isTest ? 8 : day <= 2 ? 5 : day === 3 ? 6 : 8}. Timed; no solutions until you finish.`,
        chapterId: ch1.id,
        href: `/practice/run?chapter=${ch1.id}&stage=${day <= 2 ? 5 : day === 3 ? 6 : 8}&n=10&seed=${dateStr}`,
        estimate: 40,
        xp: 55,
      },
      {
        id: `${dateStr}-solve2`,
        kind: "solve",
        title: `Concept drill — ${ch2.title}`,
        detail: `Five conceptual questions. For each wrong answer, write the correct principle in one line.`,
        chapterId: ch2.id,
        href: `/practice/run?chapter=${ch2.id}&stage=7&n=5&seed=${dateStr}b`,
        estimate: 20,
        xp: 30,
      },
      {
        id: `${dateStr}-sim`,
        kind: "simulate",
        title: `Lab: interact with ${getChapter(ch1.id)?.title ?? "a simulation"}`,
        detail: "Change one variable at a time and predict the outcome before you move the slider. Record one surprise.",
        chapterId: ch1.id,
        href: `/simulations`,
        estimate: 15,
        xp: 20,
      },
    );
  }

  const totalMinutes = tasks.reduce((s, t) => s + t.estimate, 0);
  const totalXp = tasks.reduce((s, t) => s + t.xp, 0);

  return { date: dateStr, dayName, theme, tasks, totalMinutes, totalXp, week };
}

export function recentDays(n = 7, end = new Date()): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i);
    out.push(dayKey(d));
  }
  return out;
}

export const KIND_META: Record<HomeworkTask["kind"], { label: string; icon: string; hue: string }> = {
  read: { label: "Read", icon: "BookOpen", hue: "text-plasma-300" },
  watch: { label: "Watch", icon: "Play", hue: "text-quark-300" },
  solve: { label: "Solve", icon: "Calculator", hue: "text-photon-300" },
  simulate: { label: "Lab", icon: "FlaskConical", hue: "text-gluon-300" },
  write: { label: "Write", icon: "PenLine", hue: "text-ink-200" },
  revise: { label: "Revise", icon: "RefreshCw", hue: "text-gluon-300" },
};
