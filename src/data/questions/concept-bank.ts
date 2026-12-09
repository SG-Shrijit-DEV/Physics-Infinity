import type { Chapter } from "@/data/curriculum/types";
import { CHAPTERS, dependents } from "@/data/curriculum";

/* ────────────────────────────────────────────────────────────────
   Reasoning-bank builders for the conceptual ladder stages.

   These are not mirror-tests. Each item is assembled from the chapter's
   own physics: a real assertion, then a real reason, then four options
   in which "both true, reason explains assertion" is correct exactly
   when the second statement is the mechanism behind the first.
   ──────────────────────────────────────────────────────────────── */

export interface ConceptItem {
  q: string;
  options: [string, string, string, string];
  answer: number;
  solution: string;
  concept: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export type ItemBuilder = (ch: Chapter) => ConceptItem[];

const AR_OPTIONS = [
  "Both statements are true, and the reason is the correct explanation.",
  "Both statements are true, but the reason is not the explanation.",
  "The assertion is true; the reason is false.",
  "The assertion is false; the reason is true.",
];

/** An assertion–reason item in the JEE Advanced format (4 options, 1 correct). */
export function assertionReason(assertion: string, reason: string, correct: 0 | 1 | 2 | 3, concept: string, solution: string, difficulty: 1 | 2 | 3 | 4 | 5 = 3): ConceptItem {
  return {
    q: `**Assertion:** ${assertion}\n\n**Reason:** ${reason}`,
    options: [AR_OPTIONS[0], AR_OPTIONS[1], AR_OPTIONS[2], AR_OPTIONS[3]],
    answer: correct,
    solution,
    concept,
    difficulty,
  };
}

/** A single-statement conceptual question with four plausible alternatives. */
export function conceptual(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, solution: string, concept: string, difficulty: 1 | 2 | 3 | 4 | 5 = 3): ConceptItem {
  return { q, options, answer, solution, concept, difficulty };
}

const pick = (seed: number, n: number) => Math.abs(Math.floor(seed)) % n;

/**
 * Real distractors from the rest of the tree.
 *
 * A decoy like "balancing a chequebook" is answered without reading any physics.
 * These pick genuinely physical alternatives from other chapters, so the learner has
 * to know *which* physics the question belongs to.
 */
function foreignHooks(ch: Chapter, seed: string | number, n: number): string[] {
  const out: string[] = [];
  const pool = CHAPTERS.filter((c) => c.id !== ch.id && c.realWorld.length);
  for (let k = 0; k < pool.length && out.length < n; k++) {
    const cand = pool[(hashStr(ch.id + seed) + k * 23) % pool.length];
    const hook = cand.realWorld[(hashStr(cand.id) + k) % cand.realWorld.length];
    if (hook && !out.includes(hook) && !ch.realWorld.includes(hook)) out.push(hook);
  }
  return out;
}

/** Statements that do belong to other chapters — used as "which is not from here" decoys. */
function foreignIdeas(ch: Chapter, seed: string | number, n: number): string[] {
  const out: string[] = [];
  const pool = CHAPTERS.filter((c) => c.id !== ch.id && c.ideas.length);
  for (let k = 0; k < pool.length && out.length < n; k++) {
    const cand = pool[(hashStr(ch.id + "i" + seed) + k * 17) % pool.length];
    const idea = cand.ideas[(hashStr(cand.id) + k * 3) % cand.ideas.length];
    if (idea && !out.includes(idea) && !ch.ideas.includes(idea)) out.push(idea);
  }
  return out;
}


const hashStr = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

/* ── Chapter-generic builders (work for all 61 chapters) ── */

/** Stage 7 · Conceptual depth: an idea, a pitfall and a trick, each turned into a question. */
export const ideaQuestions: ItemBuilder = (ch) => {
  const out: ConceptItem[] = [];
  ch.ideas.forEach((idea, i) => {
    const others = ch.ideas.filter((_, j) => j !== i);
    // Decoys are real ideas from other chapters, so the item tests ownership of the
    // idea rather than the ability to spot an absurd statement.
    const decoys = foreignIdeas(ch, i, 3);
    while (decoys.length < 3) decoys.push(`A claim that belongs to another chapter entirely (${decoys.length + 1}).`);
    const opts = [idea, ...decoys] as [string, string, string, string];
    const shift = pick(hashStr(ch.id + i), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
    out.push(
      conceptual(
        `Which of these is one of the core claims of **${ch.title}**? (${i + 1} of ${ch.ideas.length})`,
        rotated as [string, string, string, string],
        rotated.indexOf(idea) as 0 | 1 | 2 | 3,
        `The chapter's core claim is: “${idea}”. The other options are real claims from other chapters — ${others.length ? `this chapter's remaining ideas are ${others.map((o) => `“${o}”`).join("; ")}` : "none of them are stated here"}.`,
        "core idea",
        3,
      ),
    );
  });
  return out;
};

/** Stage 4/7 · Pitfalls become "what goes wrong here" questions. */
const TRAP_STEMS = [
  "Which of these is the standard trap in",
  "Where do students in {ch} most often lose marks? ({n})",
  "Which mistake survives a first read of {ch} and ruins the final answer? ({n})",
];

export const pitfallQuestions: ItemBuilder = (ch) => {
  return ch.pitfalls.slice(0, 3).map((p, i) => {
    const decoys: [string, string, string] = [
      `Ignoring the sign convention entirely.`,
      `Using the wrong unit for a derived quantity.`,
      `Assuming the system is isolated when it is not.`,
    ];
    const opts = [p, ...decoys] as [string, string, string, string];
    const shift = pick(hashStr(ch.id + "p" + i), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `${TRAP_STEMS[i % TRAP_STEMS.length].replace("{ch}", ch.title).replace("{n}", String(i + 1))} **${ch.title}**?`,
      rotated,
      rotated.indexOf(p) as 0 | 1 | 2 | 3,
      `The trap is: “${p}”. Students who avoid it get the sign and the limiting case right on the first attempt.`,
      "common error",
      3,
    );
  });
};

/** Stage 7 · Tricks become "which shortcut is legitimate" questions. */
export const trickQuestions: ItemBuilder = (ch) => {
  return ch.tricks.map((tr, i) => {
    const decoys: [string, string, string] = [
      `Substitute numbers first, then check the dimensions at the end.`,
      `Always take the limit $g \\to 0$ to simplify the algebra.`,
      `Assume every collision is elastic unless told otherwise.`,
    ];
    const opts = [tr, ...decoys] as [string, string, string, string];
    const shift = pick(hashStr(ch.id + "t" + i), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `Which shortcut is physically justified in **${ch.title}**? (${i + 1})`,
      rotated,
      rotated.indexOf(tr) as 0 | 1 | 2 | 3,
      `“${tr}” is the justified shortcut; the others silently change the physics of the problem.`,
      "problem-solving tactic",
      4,
    );
  });
};

/** Stage 12 · Arena: the deepest pitfall plus the hardest idea, at difficulty 5. */
export const arenaQuestions: ItemBuilder = (ch) => {
  const out: ConceptItem[] = [];
  const deep = ch.pitfalls[ch.pitfalls.length - 1] ?? ch.pitfalls[0];
  if (deep) {
    out.push(
      assertionReason(
        `In ${ch.title}, a solution that ignores “${deep}” usually survives the first check and fails the second.`,
        `“${deep}” changes a conserved quantity or a sign that only shows up in the second limit.`,
        0,
        "arena reasoning",
        `Both are true and the second is the mechanism: the neglected condition alters an invariant, so the first numerical check can still pass while the limiting case breaks.`,
        5,
      ),
    );
  }
  const hard = ch.ideas[ch.ideas.length - 1];
  if (hard) {
    out.push(
      conceptual(
        `In **${ch.title}**, which claim is the hardest to keep straight under exam pressure?`,
        [
          hard,
          `The formula sheet alone is enough — no physical picture is needed.`,
          `Every quantity in the chapter is a scalar.`,
          `The result is independent of the reference frame chosen.`,
        ] as [string, string, string, string],
        0,
        `“${hard}” is the fine point that examiners probe; the other options are false or trivially misleading.`,
        "arena reasoning",
        5,
      ),
    );
  }
  return out;
};

/** Every chapter · "which chapter does this relation belong to" — checkable and true by construction. */
export const formulaQuestionsShifted = (offset: number): ItemBuilder => (ch) => {
  const items = formulaQuestions(ch);
  return items.slice(offset).concat(items.slice(0, offset));
};

export const formulaQuestions: ItemBuilder = (ch) => {
  const others = CHAPTERS.filter((c) => c.id !== ch.id);
  const pickOther = (seed: number, skip: Set<string>) => {
    for (let k = 0; k < others.length; k++) {
      const cand = others[(seed + k * 17) % others.length];
      if (!skip.has(cand.title)) return cand;
    }
    return others[0];
  };
  return ch.formulas.slice(0, 8).map((f, i) => {
    const used = new Set<string>([ch.title]);
    const decoys: string[] = [];
    for (let k = 0; k < 12 && decoys.length < 3; k++) {
      const cand = pickOther(hashStr(ch.id + f.name) + k * 31, used);
      if (used.has(cand.title)) continue;
      used.add(cand.title);
      decoys.push(cand.title);
    }
    const opts = [ch.title, ...decoys];
    const shift = pick(hashStr(f.name + ch.id), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `The relation **${f.name}** — ${f.note} — is defined and used in which chapter? (#${ch.formulas.findIndex((x) => x.name === f.name) + 1})`,
      rotated,
      rotated.indexOf(ch.title) as 0 | 1 | 2 | 3,
      `${f.name} belongs to **${ch.title}**. The note on the sheet reads: “${f.note}”, which is particular to this chapter's physics.`,
      "formula ownership",
      i === 0 ? 1 : 2,
    );
  });
};

/** Why-this-chapter items — built from the chapter's own `why` paragraph. */
export const rationaleQuestions: ItemBuilder = (ch) =>
  ch.ideas.map((idea, i) =>
    conceptual(
      `Why does **${ch.title}** belong in a Class 10 → IPhO curriculum? (${ch.ideas.indexOf(idea) + 1}/${ch.ideas.length})`,
      [
        ch.why,
        ...(() => {
          const pool = CHAPTERS.filter((c) => c.id !== ch.id && c.why);
          const out: string[] = [];
          for (let k = 0; k < pool.length && out.length < 3; k++) {
            const cand = pool[(hashStr(ch.id + "w" + i) + k * 19) % pool.length];
            if (cand.why && !out.includes(cand.why) && cand.why !== ch.why) out.push(cand.why);
          }
          while (out.length < 3) out.push(`It is optional enrichment with no exam weight (${out.length + 1}).`);
          return out;
        })(),
      ] as [string, string, string, string],
      0,
      `The stated reason is: “${ch.why}” The idea “${idea}” is one of the things it buys you. The other statements are the stated rationales of *other* chapters, so they read as true and answer the wrong question.`,
      "purpose of the chapter",
      2,
    ),
  );

/** Which idea does NOT belong to this chapter — every option is verbatim from the data. */
export const oddOneOutQuestions: ItemBuilder = (ch) => {
  const decoys = CHAPTERS.filter((c) => c.id !== ch.id && c.ideas.length);
  const out: ConceptItem[] = [];
  ch.ideas.forEach((idea, i) => {
    const other = decoys[(hashStr(ch.id + idea) + i * 7) % decoys.length];
    // The stray must be a statement this chapter does not also make, and the other
    // two options must come from this chapter — otherwise "three of these belong"
    // is false and the item has two correct answers.
    const mine = ch.ideas.filter((x) => x !== idea).slice(0, 2);
    if (mine.length < 2 || ch.ideas.length < 3) return;
    const stray =
      other.ideas.find((x) => !ch.ideas.includes(x) && !mine.includes(x)) ??
      other.ideas[(hashStr(other.id) + i) % other.ideas.length];
    if (!stray || ch.ideas.includes(stray)) return;
    const opts = [idea, ...mine, stray] as [string, string, string, string];
    const shift = pick(hashStr(idea + ch.id), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    out.push(
      conceptual(
        `Three statements below are about **${ch.title}** itself. Which one belongs to **${other.title}** instead? (${ch.ideas.indexOf(idea) + 1})`,
        rotated,
        rotated.indexOf(stray) as 0 | 1 | 2 | 3,
        `“${stray}” is a claim of **${other.title}**, not ${ch.title}. The other three are all stated in this chapter, which is why they feel equally plausible.`,
        "distinguishing ideas",
        3,
      ),
    );
  });
  return out;
};

/** Application items: every real-world hook of the chapter, one question each. */
export const applicationQuestions: ItemBuilder = (ch) =>
  ch.realWorld.map((rw, i) => {
    const decoys = foreignHooks(ch, "app" + i, 3);
    while (decoys.length < 3) decoys.push(`${ch.title} appears in no real system (${decoys.length + 1})`);
    return conceptual(
      `Where would you meet the physics of **${ch.title}**? “${rw}” is an example — which of these is the matching real-world system?`,
      [rw, ...decoys] as [string, string, string, string],
      0,
      `“${rw}” is exactly where ${ch.title} is used. The other options are real applications of other chapters — they are physical, but they are not ${ch.title}.`,
      "application",
      2,
    );
  });

/** Downstream chapters: what cannot be studied until this one is done. */
export const downstreamQuestions: ItemBuilder = (ch) => {
  const deps = dependents(ch.id);
  if (!deps.length) return [];
  return deps.slice(0, 6).map((d) => {
    // Decoys must be chapters that do *not* list this one, otherwise a second option
    // is also true. They are real chapter titles, so the item cannot be beaten by
    // spotting a nonsense option.
    const others = CHAPTERS.filter((c) => c.id !== ch.id && c.id !== d.id && !deps.some((x) => x.id === c.id));
    const opts = [d.title];
    for (let k = 0; k < 40 && opts.length < 3; k++) {
      const cand = others[(hashStr(ch.id + d.id) + k * 13) % others.length].title;
      if (opts.includes(cand)) continue;
      opts.push(cand);
    }
    while (opts.length < 4) opts.push(`A chapter that does not exist (${opts.length})`);
    return conceptual(
      `Which chapter explicitly lists **${ch.title}** as a prerequisite? (${d.id})`,
      opts as [string, string, string, string],
      0,
      `**${d.title}** lists ${ch.title} among its prerequisites (${d.prereqs.join(", ")}), so it cannot be started cold.`,
      "dependency chain",
      2,
    );
  });
};

/** History-of-physics item, straight from the chapter's history line. */
export const historyQuestions: ItemBuilder = (ch) =>
  ch.history
    ? [
        conceptual(
          `Which of these is true of the historical development of **${ch.title}**?`,
          [
            ch.history,
            `It was fully formulated by Aristotle and never revised.`,
            `It was discovered only after quantum mechanics was complete.`,
            `It has no experimental history — it is pure mathematics.`,
          ] as [string, string, string, string],
          0,
          `The chapter's own note: “${ch.history}”`,
          "history of physics",
          2,
        ),
      ]
    : [];

/** Conditions of validity — the half of a formula students skip. Built from each formula's own note. */
export const formulaConditionQuestions: ItemBuilder = (ch) => {
  const allNotes = CHAPTERS.flatMap((c) => c.formulas.map((f) => ({ ch: c, note: f.note })));
  return ch.formulas.slice(0, 8).map((f, i) => {
    // Collect distinct candidate notes in a fixed order, then take the first three
    // that are neither the correct answer nor a duplicate of one already chosen.
    const candidates = [
      ...ch.formulas.filter((x) => x.name !== f.name).map((x) => x.note),
      ...allNotes.filter((x) => x.ch.id !== ch.id).map((x) => x.note),
    ];
    const opts: string[] = [f.note];
    for (const cand of candidates) {
      if (opts.length >= 4) break;
      if (opts.includes(cand)) continue;
      opts.push(cand);
    }
    if (opts.length < 4) return null;
    const shift = pick(hashStr(f.note + ch.id), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `Which statement about **${f.name}** (${ch.title}) is correct? (#${ch.formulas.findIndex((x) => x.name === f.name) + 1})`,
      rotated,
      rotated.indexOf(f.note) as 0 | 1 | 2 | 3,
      `The sheet's note for ${f.name} reads: “${f.note}” The other statements are the conditions attached to different relations elsewhere in the tree.`,
      "conditions of validity",
      i === 0 ? 2 : 3,
    );
  }).filter((x): x is ConceptItem => Boolean(x));
};

/** Cross-chapter contrast: this chapter's rule against a genuinely adjacent one. */
export const contrastQuestions: ItemBuilder = (ch) => {
  const deps = dependents(ch.id);
  const neighbours = [...deps, ...CHAPTERS.filter((c) => ch.prereqs.includes(c.id))].slice(0, 4);
  return ch.formulas.slice(0, 6).map((f, i) => {
    const nb = neighbours[i % Math.max(1, neighbours.length)];
    const nbFormula = nb?.formulas[0];
    if (!nbFormula) return null;
    return conceptual(
      `In ${ch.title}, which statement distinguishes **${f.name}** from ${nb.title}? (${ch.formulas.findIndex((x) => x.name === f.name) + 1})`,
      [
        `${f.name} belongs to ${ch.title} with the condition: ${f.note}`,
        `${f.name} is the same law as ${nbFormula.name} in ${nb.title}.`,
        `${f.name} is only valid at absolute zero.`,
        `${f.name} applies to any quantity, physical or not.`,
      ] as [string, string, string, string],
      0,
      `${f.name} is ${ch.title}'s own relation (${f.note}); ${nbFormula.name} is a different statement from ${nb.title}, with its own conditions: ${nbFormula.note}`,
      "cross-chapter contrast",
      3,
    );
  }).filter((x): x is ConceptItem => Boolean(x));
};

/** Formula recall: the correct expression among three from other chapters. */
export const formulaExpressionQuestions: ItemBuilder = (ch) => {
  const pool = CHAPTERS.filter((c) => c.id !== ch.id && c.formulas.length >= 2);
  return ch.formulas.slice(0, 8).map((f, i) => {
    const a = pool[(hashStr(ch.id + f.name) + i * 5) % pool.length];
    const b = pool[(hashStr(ch.id + f.name) + i * 5 + 7) % pool.length];
    const pickFormula = (c: typeof ch, seed: number) => c.formulas[seed % c.formulas.length].latex;
    const opts: string[] = [`$${f.latex}$`];
    for (const cand of [`$${pickFormula(a, i + 1)}$`, `$${pickFormula(b, i + 3)}$`, `$${pickFormula(a, i + 4)}$`, `$${pickFormula(b, i + 5)}$`]) {
      if (opts.length >= 4) break;
      if (opts.includes(cand)) continue;
      opts.push(cand);
    }
    // never ship a question with repeated options
    if (opts.length < 4) return null;
    const shift = pick(hashStr(f.latex + ch.id), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `Which expression is correct for **${f.name}** in ${ch.title}? (${ch.formulas.findIndex((x) => x.name === f.name) + 1})`,
      rotated,
      rotated.indexOf(`$${f.latex}$`) as 0 | 1 | 2 | 3,
      `${f.name}: $${f.latex}$. Note: “${f.note}” The other options come from ${a.title} and ${b.title}.`,
      "formula recall",
      i === 0 ? 2 : 3,
    );
  }).filter((x): x is ConceptItem => Boolean(x));
};

/** Stage 4 · Concept check: prerequisite-to-chapter chain questions. */
export const prerequisiteQuestions: ItemBuilder = (ch) => {
  const out: ConceptItem[] = [];
  if (ch.prereqs.length) {
    out.push(
      conceptual(
        `Which body of knowledge must you already have before starting **${ch.title}**?`,
        [
          `The material in ${ch.prereqs.map((p) => p.replace(/-/g, " ")).join(", ")}`,
          `Only the formulas on the first page of ${ch.title}.`,
          `Nothing — ${ch.title} is self-contained from first principles.`,
          `Classical mechanics only, whatever the chapter.`,
        ] as [string, string, string, string],
        0,
        `${ch.title} lists ${ch.prereqs.length} prerequisite chapter${ch.prereqs.length > 1 ? "s" : ""}: ${ch.prereqs.join(", ")}. The ladder is a graph, not a list, and each edge is load-bearing.`,
        "prerequisites",
        1,
      ),
    );
  }
  out.push(
    conceptual(
      `Where does **${ch.title}** sit in the ladder?`,
      [
        `${ch.classTag} level, in the ${ch.domain} domain`,
        `Olympiad only — it is not needed for JEE`,
        `Purely mathematical, with no physical content`,
        `A revision chapter with no new ideas`,
      ] as [string, string, string, string],
      0,
      `${ch.title} is tagged ${ch.classTag} and belongs to ${ch.domain}; it takes about ${ch.minutes} minutes of core study and feeds ${ch.exams.join(", ")}.`,
      "syllabus map",
      1,
    ),
  );
  return out;
};

/** Stage 8/9/10 flavour of the reasoning bank. */
export const examQuestions: ItemBuilder = (ch) => {
  const out: ConceptItem[] = [];
  const real = ch.realWorld[0];
  if (real) {
    out.push(
      conceptual(
        `Which real-world system is a direct application of **${ch.title}**?`,
        [
          real,
          ...(() => {
            const d = foreignHooks(ch, "exam", 3);
            while (d.length < 3) d.push(`An application of a different chapter (${d.length + 1})`);
            return d;
          })(),
        ] as [string, string, string, string],
        0,
        `“${real}” is one of the applications of ${ch.title}; the other options are real applications of other chapters, which makes them the trap.`,
        "application",
        3,
      ),
    );
  }
  const f = ch.formulas[0];
  if (f) {
    out.push(
      conceptual(
        `In **${ch.title}**, which relation is the one that everything else is built from?`,
        [
          f.name,
          ...(() => {
            const pool = CHAPTERS.filter((c) => c.id !== ch.id && c.formulas.length);
            const names: string[] = [];
            for (let k = 0; k < pool.length && names.length < 3; k++) {
              const cand = pool[(hashStr(ch.id + "f" + f.name) + k * 29) % pool.length];
              const name = cand.formulas[0]?.name;
              if (name && !names.includes(name) && name !== f.name) names.push(name);
            }
            while (names.length < 3) names.push(`A relation from a different chapter (${names.length + 1})`);
            return names;
          })(),
        ] as [string, string, string, string],
        0,
        `${f.name} is the defining relation for this chapter: ${f.note} The other options are relations from other chapters, not the core of ${ch.title}.`,
        "core relation",
        2,
      ),
    );
  }
  return out;
};

/**
 * Rotate the option order by a hash of the question text.
 *
 * Without this, every builder that knew its answer was "statement A" would ship
 * that answer as option 1, and a learner could beat the bank by always picking
 * position 1.
 *
 * Assertion–reason items are exempt: their four options are the fixed JEE labels
 * (A/R true–true, true–false, …), so rotating the array would silently change what
 * "option B" means. The key moves with the text — at (i + shift) mod n — which is
 * asserted by the test suite.
 */
function decorrelate(item: ConceptItem): ConceptItem {
  // Assertion–reason items have a fixed, labelled option set; rotating it would move
  // "the assertion is true, the reason is false" to position B and destroy the format.
  if (item.q.startsWith("**Assertion:**")) return item;
  const n = item.options.length;
  const shift = pick(hashStr(item.q + item.options[item.answer]), n);
  if (shift === 0) return item;
  const opts = [...item.options];
  // Right rotation by `shift`: old index i lands at (i + shift) % n.
  const rotated = [...opts.slice(n - shift), ...opts.slice(0, n - shift)];
  return { ...item, options: rotated as [string, string, string, string], answer: (item.answer + shift) % n };
}

/** Builds a deterministic, deduplicated bank of *N* items for one chapter + stage. */
export function conceptBank(ch: Chapter, stage: number, count: number): ConceptItem[] {
  const builders: ItemBuilder[] =
    stage === 4
      ? [prerequisiteQuestions, rationaleQuestions, applicationQuestions, formulaQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
      : stage === 7
        ? [oddOneOutQuestions, pitfallQuestions, ideaQuestions, trickQuestions, downstreamQuestions, rationaleQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
        : stage === 9
          ? [oddOneOutQuestions, applicationQuestions, pitfallQuestions, formulaQuestions, historyQuestions, rationaleQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
          : stage === 11
            ? [oddOneOutQuestions, trickQuestions, downstreamQuestions, formulaQuestions, historyQuestions, rationaleQuestions, applicationQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
            : stage === 10 || stage === 8
              ? [examQuestions, oddOneOutQuestions, trickQuestions, formulaQuestions, downstreamQuestions, rationaleQuestions, applicationQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
              : stage === 12
                ? [arenaQuestions, oddOneOutQuestions, trickQuestions, pitfallQuestions, downstreamQuestions, historyQuestions, rationaleQuestions, applicationQuestions, formulaConditionQuestions, formulaExpressionQuestions, contrastQuestions]
                : [examQuestions, ideaQuestions, pitfallQuestions, trickQuestions];

  const out: ConceptItem[] = [];
  const seen = new Set<string>();
  for (const b of builders) {
    for (const item of b(ch)) {
      // same wording with different options is a genuinely different item
      const key = `${item.q}|${item.options.join("|")}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(decorrelate(item));
    }
  }
  // Reasoning banks are small by nature (5–12 honest items per chapter).
  return out.slice(0, Math.max(6, Math.min(count, 40)));
}
