import { GENERATORS, makeRng, RawProblem, generatorsFor, CHAPTER_GENERATORS } from "@/data/questions/generators";
import { MCQS, MCQ, mcqsFor } from "@/data/questions/mcqs";
import { chapter as getChapter } from "@/data/curriculum";
import { hashRand } from "@/lib/cn";
import { CHAPTERS as CHAPTERS_FOR_COUNT } from "@/data/curriculum";

export type QKind = "mcq" | "numeric";

export interface Question {
  id: string;
  chapterId: string;
  chapterTitle: string;
  stage: number;
  kind: QKind;
  stem: string;
  prompt: string;
  options?: string[];
  answer: number;
  numeric?: { value: number; unit: string; decimals: number };
  solution: string[];
  hint: string;
  concept: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  exam: string;
  source: string;
}

const DIFF_BY_STAGE: Record<number, 1 | 2 | 3 | 4 | 5> = {
  4: 1, 5: 2, 6: 3, 7: 3, 8: 3, 9: 3, 10: 4, 11: 5, 12: 5,
};

function numericToQuestion(chapterId: string, stage: number, gen: string, seed: number, idx: number): Question | null {
  const fn = GENERATORS[gen];
  if (!fn) return null;
  const rng = makeRng(seed);
  const raw: RawProblem = fn(rng);
  const correct = roundTo(raw.value, raw.decimals);
  // Generators whose answer is a symbol or a shape supply their own options.
  const authored = raw.choices;
  const numericOpts = buildNumericOptions(correct, raw.decimals, seed);
  const optionText: string[] = authored ? authored.options.slice() : numericOpts.map((o) => `${o} ${raw.unit}`.trim());
  const ch = getChapter(chapterId);
  return {
    id: `${chapterId}-s${stage}-${gen}-${idx}`,
    chapterId,
    chapterTitle: ch?.title ?? chapterId,
    stage,
    kind: "numeric",
    stem: sciText(raw.stem),
    prompt: `Find $${sciText(raw.ask)}$ in ${raw.unit || "the appropriate unit"}.`,
    options: optionText,
    answer: authored ? authored.answer : numericOpts.indexOf(correct),
    // The option text is the rounded value; expose that same number so the keyed
    // option and `numeric.value` can never disagree. Authored-choice items ask for
    // a formula or a shape, so there is no numeric answer to expose.
    numeric: authored ? undefined : { value: correct, unit: raw.unit, decimals: raw.decimals },
    // A worked solution must actually state the answer that is being marked. Some
    // generators print the intermediate at two or three decimals (or in scientific
    // notation) and the keyed option is the rounded value, so close the gap
    // explicitly instead of leaving the learner to infer the rounding.
    solution: (() => {
      const steps = raw.solution.map(sciText);
      const stated = steps.some((x) => x.includes(String(correct)));
      if (stated) return steps;
      const places = raw.decimals === 0 ? "the nearest whole number" : `${raw.decimals} decimal place${raw.decimals === 1 ? "" : "s"}`;
      return [...steps, `Rounded to ${places} this is ${correct}${raw.unit ? ` ${raw.unit}` : ""} — the value being marked.`];
    })(),
    hint: sciText(raw.hint),
    concept: raw.concept,
    difficulty: DIFF_BY_STAGE[stage] ?? 3,
    exam: raw.flavour ?? "jee-main",
    source: "Physics Infinity problem engine",
  };
}

/**
 * Generators interpolate computed numbers straight into their stems, and JavaScript
 * renders small/large values as `2.800e-2`. Physics is written `2.800\times10^{-2}`,
 * so every string that reaches the learner passes through here.
 */
function sciText(x: string) {
  return x.replace(/(\d+(?:\.\d+)?)e([+-]\d+)/g, (_m, mant: string, exp: string) => `${mant}\\times10^{${Number(exp)}}`);
}

function roundTo(v: number, d: number) {
  const f = Math.pow(10, d);
  return Math.round(v * f) / f;
}

function buildNumericOptions(correct: number, decimals: number, seed: number) {
  const set = new Set<number>([correct]);
  const mags = [0.5, 0.75, 2, 1.5, 1.25, 0.6, 3, 0.25];
  let i = 0;
  while (set.size < 4 && i < 60) {
    const m = mags[Math.floor(hashRand(String(seed), i) * mags.length)];
    const sign = hashRand(String(seed), i + 31) > 0.85 ? -1 : 1;
    const delta = 1 + (hashRand(String(seed), i + 7) - 0.5) * 0.5;
    let cand = roundTo(correct * m * delta * sign, decimals);
    if (Math.abs(cand - correct) < Math.pow(10, -decimals) * 2) {
      cand = roundTo(correct + (i + 1) * Math.pow(10, -decimals) * 3, decimals);
    }
    set.add(cand);
    i++;
  }
  const arr = Array.from(set);
  // deterministic shuffle with the correct answer included
  for (let j = arr.length - 1; j > 0; j--) {
    const k = Math.floor(hashRand(String(seed), j + 100) * (j + 1));
    [arr[j], arr[k]] = [arr[k], arr[j]];
  }
  return arr;
}

function mcqToQuestion(m: MCQ): Question {
  const ch = getChapter(m.chapterId);
  return {
    id: m.id,
    chapterId: m.chapterId,
    chapterTitle: ch?.title ?? m.chapterId,
    stage: m.stage,
    kind: "mcq",
    stem: m.q,
    prompt: "Choose the correct option.",
    options: m.options,
    answer: m.answer,
    solution: [m.solution],
    hint: "Recall the defining principle, then test each option against it.",
    concept: m.concept,
    difficulty: m.difficulty,
    exam: m.exam,
    source: "Physics Infinity concept bank",
  };
}

/** Build a practice set for a chapter + stage. Deterministic for a given seed. */
export function buildSet(chapterId: string, stage: number, count = 10, seedStr = "default"): Question[] {
  const own = ownPool(chapterId, stage, count, seedStr);
  if (own.length >= count) return own.slice(0, count);
  // Top up with neighbouring stages, but only when this stage's own pool is
  // exhausted — and keep the stage's own questions first.
  const out = [...own];
  for (const s of [4, 5, 6, 8, 9, 10, 11, 12].filter((x) => x !== stage)) {
    if (out.length >= count) break;
    for (const q of ownPool(chapterId, s, count, seedStr + s)) {
      if (out.length >= count) break;
      if (out.some((x) => x.stem === q.stem)) continue;
      out.push(q);
    }
  }
  return out.slice(0, count);
}

function ownPool(chapterId: string, stage: number, count = 10, seedStr = "default"): Question[] {
  const out: Question[] = [];
  const curated = mcqsFor(chapterId, stage).map(mcqToQuestion);
  // curated first, then generated
  const gens = generatorsFor(chapterId, stage);
  // When a stage has no numeric generators at all (the reasoning stages), the
  // concept bank *is* the pool, so take all of it instead of a 40% slice.
  // No numeric generators (the reasoning stages) → the concept bank is the whole
  // pool, so take as much of it as the request needs. With generators, a 40% slice
  // keeps the mix roughly 60/40 numerical-to-conceptual.
  const curatedQuota = gens.length ? Math.ceil(count * 0.4) : count;
  // Reasoning-bank items can share a stem with different options; a set must never
  // show the same wording twice, so dedupe on the stem as we go.
  for (const q of curated) {
    if (out.length >= curatedQuota) break;
    if (out.some((x) => x.stem === q.stem)) continue;
    out.push(q);
  }

  let i = 0;
  let guard = 0;
  while (out.length < count && gens.length && guard < count * 6) {
    const g = gens[i % gens.length];
    const seed = Math.floor(hashRand(seedStr + chapterId + stage, i + 977) * 1e9);
    const q = numericToQuestion(chapterId, stage, g, seed, i);
    if (q) {
      // avoid duplicate stems within a set
      if (!out.some((x) => x.stem === q.stem)) out.push(q);
    }
    i++;
    guard++;
  }

  // Top up with curated items from the closest neighbouring stages first, so a
  // stage-7 session falls back to stages 6 and 8 before it reaches stage 4.
  if (out.length < count) {
    const byCloseness = [...mcqsFor(chapterId)].sort(
      (a, b) => Math.abs(a.stage - stage) - Math.abs(b.stage - stage) || a.stage - b.stage,
    );
    for (const m of byCloseness) {
      if (out.length >= count) break;
      const q = mcqToQuestion(m);
      if (!out.some((x) => x.stem === q.stem)) out.push(q);
    }
  }

  return out.slice(0, count);
}

/** Build a mixed exam-style set across chapters. */
export function buildMixedSet(chapterIds: string[], count: number, seedStr: string): Question[] {
  const perChapter = Math.max(2, Math.ceil(count / Math.max(1, chapterIds.length)));
  const stages = [5, 6, 8, 10];
  const out: Question[] = [];
  chapterIds.forEach((id, ci) => {
    const stage = stages[ci % stages.length];
    out.push(...buildSet(id, stage, perChapter, seedStr + ci));
  });
  return out.slice(0, count);
}

export function questionsForCategory(kind: "concept" | "numeric" | "mixed" | "arena", chapterIds: string[], count: number, seed: string) {
  const stages = kind === "concept" ? [4, 7] : kind === "numeric" ? [5, 6] : kind === "arena" ? [11, 12, 10] : [6, 8, 10];
  const out: Question[] = [];
  let i = 0;
  while (out.length < count && i < 60) {
    const id = chapterIds[i % chapterIds.length];
    const st = stages[i % stages.length];
    out.push(...buildSet(id, st, 3, seed + i));
    i++;
  }
  return out.slice(0, count);
}

/**
 * How many separate problems a learner can actually pull for one chapter/stage.
 * Counts distinct stems, because generators are parametric — the same generator
 * with a new seed is a new problem, but a top-up from another stage is not.
 */
export function distinctFor(chapterId: string, stage: number): number {
  const seen = new Set<string>();
  for (const q of buildSet(chapterId, stage, 120, "coverage")) {
    if (q.stage === stage) seen.add(q.stem);
  }
  return seen.size;
}

/** Distinct problems reachable across the whole tree (stages 4–12). */
export function totalReachableQuestions() {
  let n = 0;
  for (const c of CHAPTERS_FOR_COUNT) {
    for (let s = 4; s <= 12; s++) n += distinctFor(c.id, s);
  }
  return n;
}

const stageCapCache = new Map<number, number>();

/** Distinct problems across all 61 chapters for one ladder stage (memoised). */
export function stageCapacity(stage: number) {
  const hit = stageCapCache.get(stage);
  if (hit !== undefined) return hit;
  let n = 0;
  for (const c of CHAPTERS_FOR_COUNT) n += distinctFor(c.id, stage);
  stageCapCache.set(stage, n);
  return n;
}

let cachedTotal: number | undefined;

export function totalQuestionCapacity() {
  // Lower bound on what a learner can be shown: the largest set the runner will
  // ever build for a chapter/stage pair (the n=60 builder), counted once per cell,
  // plus the parametric headroom of every generator (24 seeds each). Every number
  // quoted in the UI is reproducible by running this function.
  if (cachedTotal !== undefined) return cachedTotal;
  let n = 0;
  for (const c of CHAPTERS_FOR_COUNT) {
    for (let s = 4; s <= 12; s++) {
      n += new Set(buildSet(c.id, s, 60, "coverage").map((q) => q.stem)).size;
    }
  }
  for (const specs of Object.values(CHAPTER_GENERATORS)) {
    for (const spec of specs) {
      if (spec.key === "concept") continue;
      n += spec.stages.length * 24;
    }
  }
  cachedTotal = n;
  return n;
}

export { MCQS };
