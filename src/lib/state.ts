"use client";

import { CHAPTERS } from "@/data/curriculum";
import { dayKey } from "@/lib/cn";

/* ────────────────────────────────────────────────────────────────
   Local-first student model. Everything is stored in the browser,
   so the platform works with zero backend and zero sign-up walls.
   ──────────────────────────────────────────────────────────────── */

export type StageStatus = "locked" | "open" | "done";

export interface Attempt {
  id: string;
  chapterId: string;
  stage: number;
  correct: boolean;
  at: number;
  concept: string;
  source: string;
}

export interface ChapterProgress {
  stagesDone: number[];
  videoWatched: number;
  lastVisit?: number;
  confidence: number; // 0..5
}

export interface LearnerState {
  v: 1;
  name: string;
  track: "self" | "fpm" | "fpm-mastery";
  joinedAt: number;
  xp: number;
  streak: number;
  lastActive: string;
  chapters: Record<string, ChapterProgress>;
  attempts: Attempt[];
  bookmarks: string[];
  homework: Record<string, { done: boolean; submittedAt?: number; score?: number }>;
  videosSeen: string[];
  notes: Record<string, string>;
  revision: Record<string, number>; // chapterId -> next due timestamp
  /** how many times a chapter has been through the revision ladder */
  reps: Record<string, number>;
  /** ISO week key (e.g. "2026-W49") -> XP earned in that week */
  weeklyXp: Record<string, number>;
  examDate?: string;
  classroom?: string;
  hoursPerWeek?: number;
}

const KEY = "physics-infinity:learner:v1";

export const DEFAULT_STATE: LearnerState = {
  v: 1,
  name: "Explorer",
  track: "self",
  joinedAt: 0,
  xp: 0,
  streak: 0,
  lastActive: "",
  chapters: {},
  attempts: [],
  bookmarks: [],
  homework: {},
  videosSeen: [],
  notes: {},
  revision: {},
  reps: {},
  weeklyXp: {},
};

export function loadState(): LearnerState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE, joinedAt: Date.now() };
    const parsed = JSON.parse(raw) as Partial<LearnerState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE, joinedAt: Date.now() };
  }
}

export function saveState(s: LearnerState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    window.dispatchEvent(new CustomEvent("pi:state"));
  } catch {
    /* quota — ignore */
  }
}

/** XP for a single attempt — later stages are worth more, as the arena promises. */
export function xpForAttempt(stage: number, correct: boolean) {
  const base = Math.round(6 + Math.min(12, Math.max(4, stage)) * 1.4);
  return correct ? base : Math.max(2, Math.round(base * 0.25));
}

/** Completion bonus for a finished set, scaled by the stage it was drawn from. */
export function xpForSet(stage: number, correct: number, answered: number) {
  const stageBonus = Math.round(Math.min(12, Math.max(4, stage)) * 1.5);
  return 20 + correct * 5 + Math.max(0, answered - correct) * 1 + stageBonus;
}

/** Monday-anchored ISO week key, matching the arena's Monday reset. */
export function weekKey(d = new Date()) {
  const t = new Date(d.getTime());
  const day = (t.getDay() + 6) % 7; // Monday = 0
  t.setDate(t.getDate() - day);
  t.setHours(0, 0, 0, 0);
  // ISO-8601 week number
  const start = new Date(t.getFullYear(), 0, 4);
  const startDay = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - startDay);
  const wk = 1 + Math.round((t.getTime() - start.getTime()) / (7 * 864e5));
  return `${t.getFullYear()}-W${String(wk).padStart(2, "0")}`;
}

/** Award XP and record it against the current week for the league. */
export function addXp(s: LearnerState, amount: number) {
  s.xp = Math.max(0, s.xp + amount);
  if (amount <= 0) return;
  s.weeklyXp ??= {};
  const k = weekKey();
  s.weeklyXp[k] = (s.weeklyXp[k] ?? 0) + amount;
  // keep eight weeks of history, no more
  const keys = Object.keys(s.weeklyXp).sort();
  while (keys.length > 8) {
    const old = keys.shift();
    if (old) delete s.weeklyXp[old];
  }
}

export function xpThisWeek(s: LearnerState) {
  return s.weeklyXp?.[weekKey()] ?? 0;
}

export function weeklyHistory(s: LearnerState) {
  const keys = Object.keys(s.weeklyXp ?? {}).sort();
  return keys.map((k) => ({ key: k, xp: s.weeklyXp[k] }));
}

export function xpForLevel(level: number) {
  return Math.round(120 * Math.pow(level, 1.35));
}

export function levelOf(xp: number) {
  let lvl = 1;
  let acc = 0;
  while (lvl < 99) {
    const need = xpForLevel(lvl);
    if (xp < acc + need) return { level: lvl, into: xp - acc, need, total: acc };
    acc += need;
    lvl++;
  }
  return { level: 99, into: 0, need: 1, total: acc };
}

export const RANKS = [
  { min: 1, name: "Apprentice", hue: "text-ink-300" },
  { min: 4, name: "Observer", hue: "text-gluon-300" },
  { min: 7, name: "Analyst", hue: "text-plasma-300" },
  { min: 10, name: "Theorist", hue: "text-quark-300" },
  { min: 14, name: "Problem Solver", hue: "text-photon-300" },
  { min: 18, name: "Olympian", hue: "text-photon-400" },
  { min: 24, name: "Physicist", hue: "text-tachyon-400" },
  { min: 30, name: "Laureate", hue: "text-white" },
];

export function rankOf(level: number) {
  return [...RANKS].reverse().find((r) => level >= r.min) ?? RANKS[0];
}

export function chapterPct(p: ChapterProgress | undefined) {
  if (!p) return 0;
  const stageScore = Math.min(p.stagesDone.length, 12) / 12;
  const videoScore = Math.min(p.videoWatched, 4) / 4;
  return Math.round(((stageScore * 0.75 + videoScore * 0.25) * 100));
}

export function overallProgress(s: LearnerState) {
  const total = CHAPTERS.length;
  let done = 0;
  let pctSum = 0;
  for (const c of CHAPTERS) {
    const p = chapterPct(s.chapters[c.id]);
    pctSum += p;
    if (p >= 80) done++;
  }
  return { chaptersStarted: Object.keys(s.chapters).length, chaptersMastered: done, total, pct: Math.round(pctSum / total) };
}

export function examReadiness(s: LearnerState) {
  const weights: Record<string, number> = {};
  for (const c of CHAPTERS) {
    const w = c.exams.includes("jee-adv") ? 1 : 0.25;
    weights[c.id] = w;
  }
  let num = 0;
  let den = 0;
  for (const c of CHAPTERS) {
    num += chapterPct(s.chapters[c.id]) * weights[c.id];
    den += 100 * weights[c.id];
  }
  const base = den ? num / den : 0;
  return {
    jeeMain: Math.min(99, Math.round(base * 0.92 + 4)),
    jeeAdv: Math.min(99, Math.round(base * 0.78 + 2)),
    olympiad: Math.min(99, Math.round(base * 0.55 + 1)),
  };
}

export function dueRevisions(s: LearnerState) {
  const now = Date.now();
  return Object.entries(s.revision)
    .filter(([, due]) => due <= now)
    .map(([id, due]) => ({ id, due, overdueDays: Math.floor((now - due) / 864e5) }))
    .sort((a, b) => b.overdueDays - a.overdueDays);
}

/** next revision interval in days by repetition count */
const INTERVALS = [1, 2, 4, 8, 15, 30, 60];

export function scheduleRevision(s: LearnerState, chapterId: string, repetitions?: number) {
  s.reps ??= {};
  // Every successful revision pass pushes the chapter further along the ladder
  // (1 → 2 → 4 → 8 → 15 → 30 → 60 days) instead of rescheduling at a fixed interval.
  const n = repetitions ?? s.reps[chapterId] ?? 0;
  const days = INTERVALS[Math.min(n, INTERVALS.length - 1)];
  s.reps[chapterId] = Math.min(n + 1, INTERVALS.length - 1);
  s.revision[chapterId] = Date.now() + days * 864e5;
}

/** Chapter-level accuracy for the revision screen: how well is this actually known? */
export function retentionOf(s: LearnerState, chapterId: string) {
  const a = s.attempts.filter((x) => x.chapterId === chapterId).slice(-30);
  if (a.length === 0) return null;
  return Math.round((a.filter((x) => x.correct).length / a.length) * 100);
}

export function touchStreak(s: LearnerState) {
  const today = dayKey();
  if (s.lastActive === today) return s;
  const yesterday = dayKey(new Date(Date.now() - 864e5));
  s.streak = s.lastActive === yesterday ? s.streak + 1 : 1;
  s.lastActive = today;
  return s;
}

export function weakChapters(s: LearnerState, n = 4) {
  const byChapter: Record<string, { ok: number; bad: number }> = {};
  for (const a of s.attempts.slice(-400)) {
    byChapter[a.chapterId] ??= { ok: 0, bad: 0 };
    if (a.correct) byChapter[a.chapterId].ok++;
    else byChapter[a.chapterId].bad++;
  }
  return Object.entries(byChapter)
    .map(([id, v]) => ({ id, rate: v.ok / Math.max(1, v.ok + v.bad), n: v.ok + v.bad }))
    .filter((x) => x.n >= 3)
    .sort((a, b) => a.rate - b.rate)
    .slice(0, n);
}

export function mistakeLog(s: LearnerState) {
  return s.attempts.filter((a) => !a.correct).slice(-60).reverse();
}
