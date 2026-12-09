import { buildSet } from "@/lib/questions";
import { chapter as getChapter } from "@/data/curriculum";
import type { Question } from "@/lib/questions";

export interface SetRequest {
  chapters?: string;
  chapter?: string;
  stage?: string;
  n?: string;
  seed?: string;
  mode?: string;
  /** optional hard limit for timed papers, in minutes */
  limit?: string;
}

export function buildFromParams(p: SetRequest) {
  const ids = (p.chapters ?? p.chapter ?? "kinematics-1d")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((id) => Boolean(getChapter(id)));
  const requested = parseInt(p.stage ?? "6", 10) || 6;
  const stage = Math.min(12, Math.max(4, requested));
  // One session is at most 24 questions (~50 min) — and every chapter×stage cell can
  // fill that from its own pool, which the content gate verifies.
  const n = Math.min(24, Math.max(1, parseInt(p.n ?? "10", 10) || 10));
  const seed = p.seed ?? "pi";
  const list = ids.length ? ids : ["kinematics-1d"];
  const parsedLimit = parseInt(p.limit ?? "", 10);
  const limitMinutes = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(240, parsedLimit) : undefined;

  const questions: Question[] = [];
  if (list.length === 1) {
    questions.push(...buildSet(list[0], stage, n, seed));
  } else {
    const per = Math.max(1, Math.ceil(n / list.length));
    list.forEach((id, i) => questions.push(...buildSet(id, stage, per, seed + i)));
  }

  const title = list.length === 1 ? getChapter(list[0])?.title ?? "Practice" : `${list.length} chapters · mixed`;

  // Say what was actually delivered: a stage with no dedicated pool falls back to
  // neighbouring stages, and a stage below 4 is clamped. Either way the header must
  // not claim a stage the questions did not come from.
  const delivered = [...new Set(questions.slice(0, n).map((q) => q.stage))].sort((a, b) => a - b);
  let note: string | undefined;
  if (p.stage !== undefined && !delivered.includes(stage)) {
    note = `Stage ${stage} has no dedicated problem pool yet — these come from stage${delivered.length > 1 ? "s" : ""} ${delivered.join(", ")}.`;
  } else if (p.stage !== undefined && requested !== stage) {
    note = `Stage ${requested} is a reading stage — practice starts at stage 4, the first quiz stage.`;
  }

  return {
    questions: questions.slice(0, n),
    title,
    stage,
    note,
    timed: p.mode === "timed",
    limitMinutes,
    chapterIds: list,
  };
}
