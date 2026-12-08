/**
 * Content integrity gate.
 *
 * Every check here has caught a real defect at least once, so it runs in CI-style
 * before a release: `npm run check`.
 */

// tsx-free path resolution: this file is executed with `node --experimental-strip-types`
// only via `npm run check`, which uses tsx. Keep it dependency-free otherwise.

const fail = [];
const warn = [];
const ok = (msg) => console.log(`  ✓ ${msg}`);
function bad(msg) {
  fail.push(msg);
  console.log(`  ✗ ${msg}`);
}
/**
 * Assertion shape: report a confirmed pass, or a named failure.
 * The failure message may be a thunk, so a diagnostic that indexes into a
 * non-empty collection cannot throw on the passing path.
 */
function ensure(cond, good, err) {
  if (cond) ok(good);
  else bad(typeof err === "function" ? err() : err);
}
const soft = (msg) => {
  warn.push(msg);
  console.log(`  ! ${msg}`);
};

async function load() {
  const C = await import("../src/data/curriculum/index.ts");
  const Q = await import("../src/data/questions/mcqs.ts");
  const G = await import("../src/data/questions/generators.ts");
  const L = await import("../src/data/library.ts");
  const E = await import("../src/data/encyclopedia.ts");
  const V = await import("../src/data/videoFallback.ts");
  const R = await import("../src/data/roadmaps.ts");
  const S = await import("../src/data/sims.ts");
  const RI = await import("../src/data/rivals.ts");
  const P = await import("../src/lib/planner.ts");
  return { C, Q, G, L, E, V, R, S, RI, P };
}

const { C, Q, G, L, E, V, R, S, RI, P } = await load();
const { CHAPTERS, CHAPTER_MAP, DOMAINS, ALL_FORMULAS } = C;

console.log("\nCurriculum");
{
  const ids = CHAPTERS.map((c) => c.id);
  const dupes = ids.filter((v, i) => ids.indexOf(v) !== i);
  ensure(!(dupes.length), `${ids.length} chapters, ids unique`, `duplicate chapter ids: ${[...new Set(dupes)].join(", ")}`);

  const noDomain = CHAPTERS.filter((c) => !DOMAINS.some((d) => d.id === c.domain));
  ensure(!(noDomain.length), "every chapter sits in a real domain", `chapters with unknown domain: ${noDomain.map((c) => c.id).join(", ")}`);

  const badPrereq = CHAPTERS.flatMap((c) => c.prereqs.filter((p) => !CHAPTER_MAP[p]).map((p) => `${c.id}→${p}`));
  ensure(!(badPrereq.length), "all prerequisite edges resolve", `dangling prerequisites: ${badPrereq.join(", ")}`);

  const selfRef = CHAPTERS.filter((c) => c.prereqs.includes(c.id));
  ensure(!(selfRef.length), "no self-prerequisites", `chapter depends on itself: ${selfRef.map((c) => c.id).join(", ")}`);

  const cycles = findCycles(CHAPTER_MAP);
  ensure(!(cycles.length), "prerequisite graph is acyclic", () => `prerequisite cycle: ${cycles[0].join(" → ")}`);

  const noDive = CHAPTERS.filter((c) => !c.deepDive || c.deepDive.length < 400);
  ensure(!(noDive.length), `deep dives present on all ${CHAPTERS.length} chapters`, `thin or missing deep dive: ${noDive.map((c) => c.id).join(", ")}`);

  const thinPit = CHAPTERS.filter((c) => c.pitfalls.length < 3);
  ensure(!(thinPit.length), "≥3 pitfalls everywhere", `fewer than 3 pitfalls: ${thinPit.map((c) => c.id).join(", ")}`);

  const thinTrick = CHAPTERS.filter((c) => c.tricks.length < 2);
  ensure(!(thinTrick.length), "≥2 tricks everywhere", `fewer than 2 tricks: ${thinTrick.map((c) => c.id).join(", ")}`);

  const thinForm = CHAPTERS.filter((c) => c.formulas.length < 4);
  ensure(!(thinForm.length), `≥4 formulas everywhere (${ALL_FORMULAS.length} total)`, `fewer than 4 formulas: ${thinForm.map((c) => c.id).join(", ")}`);

  const noIdea = CHAPTERS.filter((c) => c.ideas.length < 3);
  ensure(!(noIdea.length), "≥3 core ideas everywhere", `fewer than 3 core ideas: ${noIdea.map((c) => c.id).join(", ")}`);

  const thinWhy = CHAPTERS.filter((c) => c.why.length < 40);
  if (thinWhy.length) soft(`short 'why this matters': ${thinWhy.map((c) => c.id).join(", ")}`);
  else ok("every chapter explains why it matters");

  const fpm = CHAPTERS.map((c) => c.fpmWeek).filter((w) => typeof w === "number");
  if (fpm.length) {
    const gaps = CHAPTERS.filter((c) => typeof c.fpmWeek !== "number");
    if (gaps.length) soft(`no FPM week: ${gaps.map((c) => c.id).join(", ")}`);
    else ok("every chapter has an FPM week");
  }

  const badMinutes = CHAPTERS.filter((c) => !(c.minutes > 0 && c.minutes < 600));
  ensure(!(badMinutes.length), "study times all plausible", `implausible study time: ${badMinutes.map((c) => `${c.id}=${c.minutes}`).join(", ")}`);
}

console.log("\nCopy");
{
  // Vagueness guard: every quantity the UI claims must come from a function, not
  // from a word like "thousands". Scans the shipped TSX for the usual weasels.
  const { readdirSync, readFileSync, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith(".tsx") || p.endsWith(".ts")) files.push(p);
    }
  };
  walk("src/app");
  walk("src/components");
  const vague = /\b(thousands of|millions of|hundreds of thousands|countless|endless|infinite(ly)? many)\b/gi;
  const hits = [];
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    for (const m of text.matchAll(vague)) hits.push(`${f.replace(/^src\//, "")}: ${m[0]}`);
  }
  ensure(!hits.length, `no vague quantity claims in ${files.length} shipped files`, `vague quantity claims: ${hits.join(", ")}`);
}

console.log("\nQuestions");
{
  const mcqIds = Q.MCQS.map((m) => m.id);
  const dup = mcqIds.filter((v, i) => mcqIds.indexOf(v) !== i);
  ensure(!(dup.length), `${mcqIds.length} curated MCQs, ids unique`, `duplicate MCQ ids: ${[...new Set(dup)].slice(0, 5).join(", ")}`);

  const orphan = Q.MCQS.filter((m) => !CHAPTER_MAP[m.chapterId]);
  ensure(!(orphan.length), "every MCQ belongs to a real chapter", `MCQs pointing at unknown chapters: ${orphan.slice(0, 5).map((m) => `${m.id}→${m.chapterId}`).join(", ")}`);

  const badAnswer = Q.MCQS.filter((m) => !(m.answer >= 0 && m.answer < m.options.length));
  ensure(!(badAnswer.length), "every answer index is in range", `answer index out of range: ${badAnswer.map((m) => m.id).join(", ")}`);

  const noSolution = Q.MCQS.filter((m) => !m.solution || m.solution.length < 20);
  ensure(!(noSolution.length), "every MCQ has a written solution", `MCQs without a real solution: ${noSolution.map((m) => m.id).join(", ")}`);

  const dupOptions = Q.MCQS.filter((m) => new Set(m.options.map((o) => o.trim())).size !== m.options.length);
  if (dupOptions.length) soft(`repeated options inside a question: ${dupOptions.map((m) => m.id).join(", ")}`);
  else ok("no repeated options within a question");

  // A predictable answer position lets a learner beat the bank without reading it.
  {
    const hist = [0, 0, 0, 0];
    for (const m of Q.MCQS) if (m.answer >= 0 && m.answer < 4) hist[m.answer]++;
    const total = hist.reduce((a, b) => a + b, 0) || 1;
    const worst = Math.max(...hist.map((h) => h / total));
    ensure(
      !(worst > 0.4),
      `answers are evenly spread across the four positions (worst ${(worst * 100).toFixed(1)}%)`,
      `answer positions are skewed: ${hist.map((h, i) => `${i}=${((100 * h) / total).toFixed(1)}%`).join(", ")}`,
    );
  }

  const badStage = Q.MCQS.filter((m) => !(m.stage >= 4 && m.stage <= 12));
  ensure(!(badStage.length), "MCQ stages all inside the ladder", `MCQ stage outside 4–12: ${badStage.map((m) => `${m.id}=${m.stage}`).join(", ")}`);

  // Questions are prose: no JavaScript float notation ("2.800e-2") may reach a learner.
  {
    const SETS = await import("../src/lib/sets.ts");
    const dirty = [];
    for (const c of CHAPTERS) {
      for (let stage = 4; stage <= 12; stage++) {
        for (const q of SETS.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "gate" }).questions) {
          const text = [q.stem, q.prompt, q.hint, ...q.solution, ...(q.options ?? [])].join(" ");
          if (/\d\.?\d*e[+-]\d/.test(text)) {
            dirty.push(`${c.id}@${stage}`);
            break;
          }
        }
      }
    }
    ensure(
      !dirty.length,
      "no question text exposes raw float notation",
      `questions showing JavaScript float notation: ${dirty.slice(0, 8).join(", ")}${dirty.length > 8 ? "…" : ""}`,
    );
  }

  // Generator sanity: every chapter generator must produce a numeric, finite answer.
  let broken = [];
  let produced = 0;
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      // `concept` is the reasoning bank, not a numeric generator — skip it here.
      const keys = G.generatorsFor(c.id, stage).filter((k) => k !== "concept");
      if (!keys.length) continue;
      for (const key of keys) {
        const gen = G.GENERATORS[key];
        if (typeof gen !== "function") {
          broken.push(`${c.id}/${key} is not a registered generator`);
          continue;
        }
        for (const seed of ["a", "b", "pi"]) {
          try {
            const raw = gen(G.makeRng(Math.abs(hash(seed + key)) % 100000));
            produced++;
            if (!raw || typeof raw.stem !== "string") broken.push(`${c.id}/${key}(${seed}) produced no stem`);
            const nums = [raw?.answer, raw?.value].filter((x) => x !== undefined);
            if (nums.length === 0) broken.push(`${c.id}/${key}(${seed}) has no answer`);
            for (const n of nums) if (!Number.isFinite(Number(n))) broken.push(`${c.id}/${key}(${seed}) non-finite answer`);
          } catch (e) {
            broken.push(`${c.id}/${key} threw ${e.message}`);
          }
        }
      }
    }
  }
  ensure(!(broken.length), `${produced} generated questions, all finite`, `generator failures: ${broken.slice(0, 6).join(", ")}`);

  const genChapters = Object.keys(G.CHAPTER_GENERATORS);
  const uncovered = CHAPTERS.filter((c) => !genChapters.includes(c.id));
  if (uncovered.length) soft(`chapters with no generators: ${uncovered.map((c) => c.id).join(", ")}`);
  else ok(`generators cover all ${CHAPTERS.length} chapters`);
}

console.log("\nLibrary, encyclopedia, media");
{
  const bookIds = L.BOOKS.map((b) => b.id);
  const dup = bookIds.filter((v, i) => bookIds.indexOf(v) !== i);
  ensure(!(dup.length), `${bookIds.length} library resources, ids unique`, `duplicate book ids: ${[...new Set(dup)].join(", ")}`);

  const nonFree = L.BOOKS.filter((b) => b.free !== true);
  ensure(!(nonFree.length), "every library link is a free resource", `library entries not marked free: ${nonFree.map((b) => b.id).join(", ")}`);

  const badUrl = L.BOOKS.filter((b) => !/^https?:\/\//.test(b.url));
  ensure(!(badUrl.length), "all library URLs are absolute", `library URLs not absolute: ${badUrl.map((b) => b.id).join(", ")}`);

  const entryIds = E.ENTRIES.map((e) => e.id);
  const dupE = entryIds.filter((v, i) => entryIds.indexOf(v) !== i);
  ensure(!(dupE.length), `${entryIds.length} encyclopedia entries, ids unique`, `duplicate encyclopedia ids: ${[...new Set(dupE)].join(", ")}`);

  const badCh = E.ENTRIES.flatMap((e) => e.chapterIds.filter((c) => !CHAPTER_MAP[c]).map((c) => `${e.id}→${c}`));
  ensure(!(badCh.length), "every entry links to real chapters", `encyclopedia entries pointing at unknown chapters: ${badCh.join(", ")}`);

  const badRel = E.ENTRIES.flatMap((e) => e.related.filter((r) => !entryIds.includes(r)).map((r) => `${e.id}→${r}`));
  ensure(!(badRel.length), "all see-also links resolve", `encyclopedia see-also pointing nowhere: ${badRel.join(", ")}`);

  const uncovered = CHAPTERS.filter((c) => !E.ENTRIES.some((e) => e.chapterIds.includes(c.id)));
  if (uncovered.length) soft(`chapters with no encyclopedia concept: ${uncovered.map((c) => c.id).join(", ")}`);
  else ok(`all ${CHAPTERS.length} chapters have at least one concept entry`);

  // Stage coverage: report the pool honestly so thin stages cannot quietly disappear.
  const emptyCells = [];
  for (const c of CHAPTERS) {
    for (let st = 4; st <= 12; st++) {
      const hasGen = G.generatorsFor(c.id, st).length > 0;
      const hasMcq = Q.mcqsFor(c.id, st).length > 0;
      if (!hasGen && !hasMcq) emptyCells.push(`${c.id}@${st}`);
    }
  }
  const cells = CHAPTERS.length * 9;
  if (emptyCells.length) {
    soft(`${cells - emptyCells.length}/${cells} chapter×stage quiz cells have a dedicated pool (${emptyCells.length} fall back to neighbouring stages)`);
  } else ok(`every chapter×stage quiz cell has a dedicated pool (${cells})`);

  // The stronger claim: each cell can fill a full 24-question paper from its own
  // stage, without borrowing from its neighbours.
  const SETS = await import("../src/lib/sets.ts");
  const thin = [];
  for (const c of CHAPTERS) {
    for (let stage = 4; stage <= 12; stage++) {
      const set = SETS.buildFromParams({ chapter: c.id, stage: String(stage), n: "24", seed: "gate" });
      const own = set.questions.filter((q) => q.stage === stage).length;
      if (own < 24) thin.push(`${c.id}@${stage}=${own}`);
    }
  }
  ensure(
    !thin.length,
    `all ${cells} chapter×stage cells fill a full 24-question paper from their own stage`,
    `chapter×stage cells that cannot fill a 24-question paper from their own stage: ${thin.join(", ")}`,
  );

  const noVideo = CHAPTERS.filter((c) => !(V.videosFor(c.id, c.videos) ?? []).length);
  if (noVideo.length) soft(`chapters with no curated video: ${noVideo.map((c) => c.id).join(", ")}`);
  else ok("every chapter has at least one video or verified fallback");

  const badVid = CHAPTERS.flatMap((c) => (V.videosFor(c.id, c.videos) ?? []).filter((v) => !/^[\w-]{11}$/.test(v.id)).map((v) => `${c.id}:${v.id}`));
  ensure(!(badVid.length), "all video ids are well-formed", `malformed YouTube ids: ${badVid.join(", ")}`);

  const simSlugs = S.SIMS.map((s) => s.slug);
  const dupS = simSlugs.filter((v, i) => simSlugs.indexOf(v) !== i);
  ensure(!(dupS.length), `${simSlugs.length} simulations, slugs unique`, `duplicate simulation slugs: ${[...new Set(dupS)].join(", ")}`);

  const badSimCh = S.SIMS.flatMap((s) => s.chapterIds.filter((c) => !CHAPTER_MAP[c]).map((c) => `${s.slug}→${c}`));
  ensure(!(badSimCh.length), "every simulation links to a real chapter", `simulations pointing at unknown chapters: ${badSimCh.join(", ")}`);

  const roadmapSlugs = R.ROADMAPS.map((r) => r.slug);
  const dupR = roadmapSlugs.filter((v, i) => roadmapSlugs.indexOf(v) !== i);
  ensure(!(dupR.length), `${roadmapSlugs.length} roadmaps, slugs unique`, `duplicate roadmap slugs: ${[...new Set(dupR)].join(", ")}`);

  const roadmapChapters = new Set(R.ROADMAPS.flatMap((r) => r.milestones.flatMap((m) => m.chapterIds)));
  const noRoadmap = CHAPTERS.filter((c) => !roadmapChapters.has(c.id));
  ensure(!(noRoadmap.length), "every chapter appears on at least one roadmap", `chapters on no roadmap: ${noRoadmap.map((c) => c.id).join(", ")}`);

  const badRoadmapCh = R.ROADMAPS.flatMap((r) => r.milestones.flatMap((m) => m.chapterIds.filter((id) => !CHAPTER_MAP[id]).map((id) => `${r.slug}→${id}`)));
  ensure(!(badRoadmapCh.length), "all roadmap milestones resolve", `roadmap milestones referencing unknown chapters: ${badRoadmapCh.join(", ")}`);

  const emptyMilestone = R.ROADMAPS.flatMap((r) => r.milestones.filter((m) => m.chapterIds.length === 0).map((m) => `${r.slug}:${m.label}`));
  if (emptyMilestone.length) soft(`empty roadmap milestones: ${emptyMilestone.join(", ")}`);
  else ok("no empty milestones");

  const badRival = RI.RIVALS.filter((r) => !(r.xp > 0 && r.accuracy > 0 && r.accuracy <= 100));
  ensure(!(badRival.length), `${RI.RIVALS.length} league rivals look sane`, `implausible rival rows: ${badRival.map((r) => r.name).join(", ")}`);
}

console.log("\nPlanner");
{
  const combos = [];
  for (const track of ["6mo", "1yr", "2yr"]) {
    for (const goal of ["board", "jee-main", "jee-adv", "olympiad"]) {
      for (const hours of [2, 8, 20, 40]) combos.push({ track, goal, hours });
    }
  }
  let broken = [];
  for (const { track, goal, hours } of combos) {
    const plan = P.buildPlan({ track, goal, hoursPerWeek: hours, weeksOff: 4, startDate: "2026-12-08" });
    const placed = plan.weeks.reduce((s, w) => s + w.items.length, 0);
    if (placed !== plan.placedChapters) broken.push(`${track}/${goal}/${hours}h: placed ${placed} ≠ reported ${plan.placedChapters}`);
    if (placed + plan.unplaced.length !== plan.totalChapters) broken.push(`${track}/${goal}/${hours}h: chapters not accounted for`);
    if (plan.weeks.some((w) => w.totalMinutes > hours * 60)) broken.push(`${track}/${goal}/${hours}h: week over capacity`);
    if (!Number.isFinite(plan.utilisation)) broken.push(`${track}/${goal}/${hours}h: NaN utilisation`);
    if (/\d{4}-\d{2}-\d{2}/.test(plan.endDate) === false) broken.push(`${track}/${goal}/${hours}h: bad end date`);
  }
  ensure(!(broken.length), `${combos.length} planner combinations schedule honestly`, `planner: ${broken.slice(0, 4).join(" | ")}`);
}

console.log("");
if (fail.length) {
  console.log(`✗ ${fail.length} content problem${fail.length === 1 ? "" : "s"}, ${warn.length} warning${warn.length === 1 ? "" : "s"}\n`);
  process.exit(1);
}
console.log(`✓ content checks passed (${warn.length} warning${warn.length === 1 ? "" : "s"})\n`);

/** Stable 32-bit hash so the check is deterministic across runs. */
function hash(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h | 0;
}

function findCycles(map) {
  const state = new Map();
  const stack = [];
  const found = [];
  const visit = (id) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) {
      const at = stack.indexOf(id);
      found.push([...stack.slice(at), id]);
      return;
    }
    state.set(id, 1);
    stack.push(id);
    for (const p of map[id]?.prereqs ?? []) if (map[p]) visit(p);
    stack.pop();
    state.set(id, 2);
  };
  for (const id of Object.keys(map)) visit(id);
  return found;
}
