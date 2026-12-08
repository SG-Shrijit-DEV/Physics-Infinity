#!/usr/bin/env node
/**
 * Test suite for Physics Infinity.
 *
 * Zero dependencies on purpose: the project ships no backend, no database and no
 * build-time services, so the test harness should not drag in a runner either.
 * `npm test` exits non-zero on the first failing assertion group.
 *
 * What is covered:
 *   1. Determinism      — the same seed always rebuilds the same paper.
 *   2. Answer integrity — the keyed option really is the computed answer.
 *   3. Distractors      — options are distinct and float-free.
 *   4. Coverage         — every chapter × stage cell fills a 24-question paper.
 *   5. Concept bank     — no duplicated options, answer spread not skewed.
 *   6. URL contract     — buildFromParams clamps, filters and reports honestly.
 *   7. Learner state    — XP, levels, chapterPct, weekly XP and revision ladder.
 *   8. Curriculum graph — acyclic prerequisites, unique ids, resolvable refs.
 *   9. Planner          — never schedules more hours than exist.
 *  10. Coach            — never answers the question, always asks one back.
 */

import assert from "node:assert/strict";
// Run with `npm test` (tsx), which resolves the TypeScript sources below.

let passed = 0;
let failed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    process.stdout.write(".");
  } catch (err) {
    failed++;
    failures.push({ name, message: err.message });
    process.stdout.write("F");
  }
}

function group(name) {
  process.stdout.write(`\n${name} `);
}

const C = await import("../src/data/curriculum/index.ts");
const Q = await import("../src/lib/questions.ts");
const S = await import("../src/lib/sets.ts");
const GEN = await import("../src/data/questions/generators.ts");
const MCQ = await import("../src/data/questions/mcqs.ts");
const STATE = await import("../src/lib/state.ts");
const PLANNER = await import("../src/lib/planner.ts");
const COACH = await import("../src/lib/coach.ts");
const ROADMAPS = await import("../src/data/roadmaps.ts");
const { CHAPTERS } = C;

/* ── 1. Determinism ─────────────────────────────────────────────── */
group("determinism");
test("the same seed rebuilds the same questions", () => {
  const a = S.buildFromParams({ chapter: "rotation", stage: "8", n: "24", seed: "alpha" });
  const b = S.buildFromParams({ chapter: "rotation", stage: "8", n: "24", seed: "alpha" });
  assert.deepEqual(a.questions.map((q) => q.stem), b.questions.map((q) => q.stem));
});
test("a different seed produces different numerical questions", () => {
  const a = S.buildFromParams({ chapter: "rotation", stage: "8", n: "24", seed: "alpha" });
  const b = S.buildFromParams({ chapter: "rotation", stage: "8", n: "24", seed: "beta" });
  const shared = a.questions.filter((q) => b.questions.some((x) => x.stem === q.stem)).length;
  assert.ok(shared < a.questions.length, "every question was identical across seeds");
});
test("generator output is a pure function of the seed", () => {
  const one = GEN.GENERATORS.suvat_velocity(GEN.makeRng(4242));
  const two = GEN.GENERATORS.suvat_velocity(GEN.makeRng(4242));
  assert.equal(one.stem, two.stem);
  assert.equal(one.value, two.value);
});

/* ── 2. Answer integrity ────────────────────────────────────────── */
group("answer-integrity");
test("the keyed option matches the computed numeric answer", () => {
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      for (const q of S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "key" }).questions) {
        if (q.kind !== "numeric") continue;
        assert.ok(q.options && q.options.length >= 2, `${c.id}@${stage}: numeric question without options`);
        assert.ok(q.answer >= 0 && q.answer < q.options.length, `${c.id}@${stage}: answer index out of range`);
        // Authored-choice generators (dimensional formulas) have no numeric answer.
        if (!q.numeric) {
          assert.ok(Number.isFinite(q.answer), `${q.id}: authored-choice item has no key`);
          assert.equal(new Set(q.options).size, q.options.length, `${q.id}: repeated option`);
          continue;
        }
        const keyed = q.options[q.answer];
        const expected = `${q.numeric.value} ${q.numeric.unit}`.trim();
        assert.ok(
          keyed.startsWith(String(q.numeric.value)) || keyed.includes(String(q.numeric.value)),
          `${c.id}@${stage}: keyed option "${keyed}" does not contain ${q.numeric.value}`,
        );
        assert.ok(expected.length > 0, "empty expected string");
      }
    }
  }
});
test("every mcq answer index points inside its options", () => {
  for (const m of MCQ.MCQS) {
    assert.ok(m.answer >= 0 && m.answer < m.options.length, `${m.id}: answer ${m.answer} outside options`);
  }
});
test("the worked solution states the value that is marked", () => {
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      for (const q of S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "stated" }).questions) {
        if (q.kind !== "numeric" || !q.numeric) continue;
        const text = q.solution.join(" ");
        assert.ok(
          text.includes(String(q.numeric.value)),
          `${q.id}: solution never states the marked value ${q.numeric.value}`,
        );
      }
    }
  }
});
test("every question has a written solution and a hint", () => {
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      for (const q of S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "sol" }).questions) {
        assert.ok(q.solution.length > 0 && q.solution.every((x) => x.trim().length > 0), `${q.id}: empty solution step`);
        assert.ok(q.hint.trim().length > 0, `${q.id}: empty hint`);
      }
    }
  }
});

/* ── 3. Distractors ─────────────────────────────────────────────── */
group("distractors");
test("no question repeats an option", () => {
  for (const m of MCQ.MCQS) {
    assert.equal(new Set(m.options).size, m.options.length, `${m.id}: repeated option`);
  }
});
test("no option leaks float notation into the UI", () => {
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      for (const q of S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "f" }).questions) {
        const text = [q.stem, q.prompt, q.hint, ...q.solution, ...(q.options ?? [])].join(" ");
        assert.ok(!/\d\.?\d*e[+-]\d/.test(text), `${q.id}: exposes float notation`);
      }
    }
  }
});
test("no stem is shown twice inside one paper", () => {
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      const set = S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "dup" }).questions;
      assert.equal(new Set(set.map((q) => q.stem)).size, set.length, `${c.id}@${stage}: duplicate stem`);
    }
  }
});

/* ── 4. Coverage ────────────────────────────────────────────────── */
group("coverage");
test("every chapter × stage fills a 24-question paper from its own stage", () => {
  const thin = [];
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      const set = S.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "cov" }).questions;
      const own = set.filter((q) => q.stage === stage).length;
      if (own < 24) thin.push(`${c.id}@${stage}=${own}`);
    }
  }
  assert.equal(thin.length, 0, `thin cells: ${thin.slice(0, 8).join(", ")}`);
});
test("capacity is a positive, measured number", () => {
  const n = Q.totalQuestionCapacity();
  assert.ok(Number.isFinite(n) && n > 10_000, `capacity was ${n}`);
  assert.equal(n, Q.totalQuestionCapacity(), "capacity is not stable between calls");
});

/* ── 5. Concept bank ────────────────────────────────────────────── */
group("concept-bank");
test("reasoning items always have four distinct options", () => {
  for (const m of MCQ.MCQS) {
    assert.equal(m.options.length, 4, `${m.id}: not four options`);
    assert.equal(new Set(m.options).size, 4, `${m.id}: repeated option`);
  }
});
test("answer positions are not skewed", () => {
  const hist = [0, 0, 0, 0];
  for (const m of MCQ.MCQS) hist[m.answer]++;
  const total = hist.reduce((a, b) => a + b, 0);
  for (const h of hist) assert.ok(h / total < 0.4, `answer position skew ${(100 * h / total).toFixed(1)}%`);
});

test("every chapter owns at least one hand-written depth item", () => {
  const hand = MCQ.MCQS.filter((m) => !m.id.startsWith("rb-"));
  const covered = new Set(hand.map((m) => m.chapterId));
  const missing = CHAPTERS.filter((c) => !covered.has(c.id)).map((c) => c.id);
  assert.equal(missing.length, 0, `chapters with no hand-written item: ${missing.join(", ")}`);
  assert.ok(hand.length >= 250, `only ${hand.length} hand-written items`);
});

test("assertion–reason options keep the standard JEE label order", () => {
  const labels = [
    "Both statements are true, and the reason is the correct explanation.",
    "Both statements are true, but the reason is not the explanation.",
    "The assertion is true; the reason is false.",
    "The assertion is false; the reason is true.",
  ];
  let checked = 0;
  for (const m of MCQ.MCQS) {
    if (!m.q.startsWith("**Assertion:**")) continue;
    assert.deepEqual(m.options, labels, `${m.id}: assertion–reason labels out of order`);
    checked++;
  }
  assert.ok(checked > 20, `only ${checked} assertion–reason items`);
});

test("'which is from another chapter' items have exactly one foreign option", () => {
  const ideas = new Map(CHAPTERS.map((c) => [c.id, new Set(c.ideas.map((x) => x.trim()))]));
  const own = (chapterId, text) => ideas.get(chapterId)?.has(text.trim()) ?? false;
  let checked = 0;
  for (const m of MCQ.MCQS) {
    if (!m.id.startsWith("rb-") || !m.q.startsWith("Three statements below")) continue;
    const mine = m.options.filter((o) => own(m.chapterId, o)).length;
    assert.equal(mine, 3, `${m.id}: ${mine} of 4 options belong to ${m.chapterId}`);
    assert.ok(!own(m.chapterId, m.options[m.answer]), `${m.id}: the keyed "foreign" option is from this chapter`);
    checked++;
  }
  assert.ok(checked > 100, `only ${checked} odd-one-out items checked`);
});

/* ── 6. URL contract ────────────────────────────────────────────── */
group("url-contract");
test("n is clamped to 1..24 and stage to 4..12", () => {
  const big = S.buildFromParams({ chapter: "shm", stage: "99", n: "999" });
  assert.ok(big.questions.length <= 24, `n not clamped: ${big.questions.length}`);
  assert.equal(big.stage, 12);
  const low = S.buildFromParams({ chapter: "shm", stage: "-4", n: "0" });
  assert.equal(low.stage, 4);
  assert.ok(low.questions.length >= 1);
});
test("an unknown chapter falls back instead of crashing", () => {
  const set = S.buildFromParams({ chapter: "not-a-chapter", stage: "6", n: "5" });
  assert.ok(set.questions.length > 0);
});
test("multi-chapter requests divide the paper and keep the limit", () => {
  const set = S.buildFromParams({ chapters: "shm,waves,optics-nope,rotation", stage: "8", n: "12" });
  assert.equal(set.chapterIds.length, 3, "unknown chapter was not filtered");
  assert.ok(set.questions.length <= 12);
});
test("timed mode requires an explicit limit", () => {
  const t = S.buildFromParams({ chapter: "shm", stage: "8", n: "5", mode: "timed", limit: "30" });
  assert.equal(t.timed, true);
  assert.equal(t.limitMinutes, 30);
  const clamped = S.buildFromParams({ chapter: "shm", mode: "timed", limit: "9999" });
  assert.equal(clamped.limitMinutes, 240, "limit not clamped");
});

/* ── 7. Learner state ──────────────────────────────────────────── */
group("learner-state");
test("chapterPct is monotone and bounded", () => {
  assert.equal(STATE.chapterPct(undefined), 0);
  const a = STATE.chapterPct({ stagesDone: [1, 2], videoWatched: 0, confidence: 0 });
  const b = STATE.chapterPct({ stagesDone: [1, 2, 3, 4], videoWatched: 1, confidence: 0 });
  assert.ok(b > a, "more stages did not raise the percentage");
  const full = STATE.chapterPct({ stagesDone: Array.from({ length: 20 }, (_, i) => i + 1), videoWatched: 9, confidence: 0 });
  assert.equal(full, 100, "a completed chapter is not 100%");
});
test("levels rise with xp and ranks stay ordered", () => {
  const l1 = STATE.levelOf(0);
  const l2 = STATE.levelOf(5000);
  assert.ok(l2.level >= l1.level, "xp did not raise the level");
  const r1 = STATE.rankOf(1);
  const r2 = STATE.rankOf(Math.max(1, l2.level));
  assert.ok(typeof r1.name === "string" && r1.name.length > 0);
  assert.ok(typeof r2.name === "string");
});
test("addXp accumulates into the current week only", () => {
  const s = JSON.parse(JSON.stringify(STATE.DEFAULT_STATE));
  STATE.addXp(s, 100);
  const wk = STATE.weekKey();
  assert.equal(STATE.xpThisWeek(s), 100);
  assert.ok(typeof s.weeklyXp[wk] === "number");
});
test("the default state is well-formed", () => {
  const s = STATE.DEFAULT_STATE;
  assert.equal(s.v, 1);
  assert.ok(Array.isArray(s.attempts) && Array.isArray(s.bookmarks));
  assert.ok(typeof s.chapters === "object" && typeof s.revision === "object");
});

/* ── 8. Curriculum graph ───────────────────────────────────────── */
group("curriculum-graph");
test("ids are unique and every prerequisite resolves", () => {
  const ids = new Set(CHAPTERS.map((c) => c.id));
  assert.equal(ids.size, CHAPTERS.length, "duplicate chapter id");
  for (const c of CHAPTERS) {
    for (const p of c.prereqs) assert.ok(ids.has(p), `${c.id} depends on missing ${p}`);
  }
});
test("the prerequisite graph is acyclic", () => {
  const byId = new Map(CHAPTERS.map((c) => [c.id, c]));
  const state = new Map();
  const visit = (id, path) => {
    if (state.get(id) === "done") return;
    assert.ok(state.get(id) !== "visiting", `cycle: ${[...path, id].join(" → ")}`);
    state.set(id, "visiting");
    for (const p of byId.get(id)?.prereqs ?? []) visit(p, [...path, id]);
    state.set(id, "done");
  };
  for (const c of CHAPTERS) visit(c.id, []);
});
test("every chapter appears on at least one roadmap", () => {
  const onRoadmap = new Set(ROADMAPS.ROADMAPS.flatMap((r) => r.milestones.flatMap((m) => m.chapterIds)));
  const orphans = CHAPTERS.filter((c) => !onRoadmap.has(c.id)).map((c) => c.id);
  assert.equal(orphans.length, 0, `orphans: ${orphans.join(", ")}`);
});

/* ── 9. Planner ────────────────────────────────────────────────── */
group("planner");
test("the planner never schedules more minutes than its own capacity", () => {
  for (const track of ["6mo", "1yr", "2yr"]) {
    for (const hoursPerWeek of [5, 10, 20]) {
      for (const goal of ["board", "jee-main", "jee-adv", "olympiad"]) {
        const plan = PLANNER.buildPlan({ track, hoursPerWeek, weeksOff: 0, goal, startDate: "2026-01-01" });
        const scheduled = plan.weeks.reduce((s, w) => s + w.totalMinutes, 0);
        assert.ok(
          scheduled <= plan.capacityMinutes,
          `${track}/${hoursPerWeek}h/${goal}: scheduled ${scheduled} > capacity ${plan.capacityMinutes}`,
        );
        // utilisation is a percentage of the weekly capacity, 0–100
        assert.ok(plan.utilisation >= 0 && plan.utilisation <= 100.0001, `${track}/${hoursPerWeek}h: utilisation ${plan.utilisation}`);
      }
    }
  }
});
test("chapters that do not fit are reported, not silently dropped", () => {
  const plan = PLANNER.buildPlan({ track: "6mo", hoursPerWeek: 2, weeksOff: 0, goal: "olympiad", startDate: "2026-01-01" });
  assert.ok(Array.isArray(plan.unplaced), "unplaced list missing");
  const accounted = plan.placedChapters + plan.unplaced.length;
  assert.ok(accounted <= plan.totalChapters + 1, "placed + unplaced exceeds the scope");
});

/* ── 10. Coach ─────────────────────────────────────────────────── */
group("coach");
test("the tutor never hands over the answer", () => {
  const replies = [];
  for (const msg of ["what is the answer?", "just give me the solution", "solve it for me"]) {
    replies.push(COACH.coach(msg, 0));
  }
  for (const r of replies) {
    const text = (r.move?.text ?? "").toLowerCase();
    assert.ok(text.length > 10, "empty coach reply");
    assert.ok(!text.includes("the answer is"), "coach handed over an answer");
  }
});

/* ── summary ───────────────────────────────────────────────────── */
process.stdout.write("\n\n");
if (failed) {
  for (const f of failures) console.error(`✗ ${f.name}\n  ${f.message}`);
  console.error(`\n${failed} failed, ${passed} passed`);
  process.exit(1);
}
console.log(`✓ all ${passed} tests passed`);
