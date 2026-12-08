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
  const stage = Math.min(12, Math.max(4, parseInt(p.stage ?? "6", 10) || 6));
  const n = Math.min(60, Math.max(1, parseInt(p.n ?? "10", 10) || 10));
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
  return {
    questions: questions.slice(0, n),
    title,
    stage,
    timed: p.mode === "timed",
    limitMinutes,
    chapterIds: list,
  };
}
