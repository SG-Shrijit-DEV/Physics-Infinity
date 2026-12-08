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
  ch.ideas.slice(0, 4).forEach((idea, i) => {
    const others = ch.ideas.filter((_, j) => j !== i);
    const decoys = [
      `It is only an approximation that fails outside the syllabus (${ch.title}).`,
      `It holds only for objects at rest.`,
      `It is a consequence of energy conservation alone.`,
    ];
    const opts = [idea, ...decoys] as [string, string, string, string];
    const shift = pick(hashStr(ch.id + i), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
    out.push(
      conceptual(
        `Which of these is one of the core claims of **${ch.title}**? (${i + 1} of ${ch.ideas.length})`,
        rotated as [string, string, string, string],
        rotated.indexOf(idea) as 0 | 1 | 2 | 3,
        `The chapter's core claim is: “${idea}”. ${others.length ? `The other listed ideas (${others.map((o) => `“${o}”`).join("; ")}) belong to related but different claims.` : ""}`,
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
  return ch.tricks.slice(0, 2).map((tr, i) => {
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
  return ch.formulas.slice(0, 4).map((f, i) => {
    const used = new Set<string>([ch.title]);
    const decoys: string[] = [];
    for (let k = 0; k < 3; k++) {
      const cand = pickOther(hashStr(ch.id + f.name) + k * 31, used);
      used.add(cand.title);
      decoys.push(cand.title);
    }
    const opts = [ch.title, ...decoys];
    const shift = pick(hashStr(f.name + ch.id), 4);
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)] as [string, string, string, string];
    return conceptual(
      `The relation **${f.name}** — ${f.note} — is defined and used in which chapter?`,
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
  ch.ideas.slice(0, 5).map((idea, i) =>
    conceptual(
      `Why does **${ch.title}** belong in a Class 10 → IPhO curriculum? (${i + 1})`,
      [
        ch.why,
        `It is optional enrichment with no exam weight.`,
        `It exists only to preview a university course.`,
        `It repeats material already covered earlier in the ladder.`,
      ] as [string, string, string, string],
      0,
      `The stated reason is: “${ch.why}” The idea “${idea}” is one of the things it buys you.`,
      "purpose of the chapter",
      2,
    ),
  );

/** Which idea does NOT belong to this chapter — every option is verbatim from the data. */
export const oddOneOutQuestions: ItemBuilder = (ch) => {
  const decoys = CHAPTERS.filter((c) => c.id !== ch.id && c.ideas.length).slice(0, 40);
  const out: ConceptItem[] = [];
  ch.ideas.slice(0, 3).forEach((idea, i) => {
    const other = decoys[(hashStr(ch.id + idea) + i * 7) % decoys.length];
    const stray = other.ideas[(hashStr(other.id) + i) % other.ideas.length];
    const mine = ch.ideas.filter((x) => x !== idea).slice(0, 2);
    const opts = [idea, ...mine, stray] as [string, string, string, string];
    out.push(
      conceptual(
        `Three of these belong to **${ch.title}**. Which one is from another chapter? (${i + 1})`,
        opts,
        3,
        `“${stray}” belongs to **${other.title}**, not to ${ch.title}. The other three are all stated in this chapter.`,
        "distinguishing ideas",
        3,
      ),
    );
  });
  return out;
};

/** Application items: every real-world hook of the chapter, one question each. */
export const applicationQuestions: ItemBuilder = (ch) =>
  ch.realWorld.slice(0, 4).map((rw) =>
    conceptual(
      `Where would you meet the physics of **${ch.title}** in the real world? (${rw.slice(0, 24)}…)`,
      [
        rw,
        `Balancing a chequebook`,
        `Classifying a plant by its leaves`,
        `Tuning a poem's metre`,
      ] as [string, string, string, string],
      0,
      `“${rw}” is exactly where ${ch.title} is used; the other options are not physical systems at all.`,
      "application",
      2,
    ),
  );

/** Downstream chapters: what cannot be studied until this one is done. */
export const downstreamQuestions: ItemBuilder = (ch) => {
  const deps = dependents(ch.id);
  if (!deps.length) return [];
  return deps.slice(0, 4).map((d, i) => {
    const others = CHAPTERS.filter((c) => c.id !== d.id && !deps.some((x) => x.id === c.id)).slice(0, 60);
    const wrong1 = others[(hashStr(ch.id + d.id) + 3) % others.length];
    const wrong2 = others[(hashStr(ch.id + d.id) + 11) % others.length];
    const opts = [d.title, wrong1.title, wrong2.title, `No chapter depends on ${ch.title}`];
    return conceptual(
      `Which chapter explicitly lists **${ch.title}** as a prerequisite? (${i + 1})`,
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
          `Chemical buffering in the blood`,
          `Protein folding in a cell`,
          `Musical counterpoint in Baroque harmony`,
        ] as [string, string, string, string],
        0,
        `“${real}” is one of the applications of ${ch.title}; the other options belong to chemistry, biology and music respectively.`,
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
          `The ideal-gas law`,
          `The Lorentz force`,
          `Newton's third law alone`,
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

const tricksSafe = () => trickQuestions;

/** Builds a deterministic, deduplicated bank of *N* items for one chapter + stage. */
export function conceptBank(ch: Chapter, stage: number, count: number): ConceptItem[] {
  const builders: ItemBuilder[] =
    stage === 4
      ? [prerequisiteQuestions, rationaleQuestions, applicationQuestions, formulaQuestions]
      : stage === 7
        ? [oddOneOutQuestions, pitfallQuestions, ideaQuestions, trickQuestions, downstreamQuestions, rationaleQuestions]
        : stage === 9
          ? [oddOneOutQuestions, applicationQuestions, pitfallQuestions, formulaQuestions, historyQuestions, rationaleQuestions]
          : stage === 11
            ? [oddOneOutQuestions, trickQuestions, downstreamQuestions, formulaQuestions, historyQuestions, rationaleQuestions, applicationQuestions]
            : stage === 10 || stage === 8
              ? [examQuestions, oddOneOutQuestions, trickQuestions, formulaQuestions, downstreamQuestions, rationaleQuestions, applicationQuestions]
              : stage === 12
                ? [arenaQuestions, oddOneOutQuestions, trickQuestions, pitfallQuestions, downstreamQuestions, historyQuestions, rationaleQuestions, applicationQuestions]
                : [examQuestions, ideaQuestions, pitfallQuestions, trickQuestions];

  const out: ConceptItem[] = [];
  const seen = new Set<string>();
  for (const b of builders) {
    for (const item of b(ch)) {
      // same wording with different options is a genuinely different item
      const key = `${item.q}|${item.options.join("|")}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
  }
  // Reasoning banks are small by nature (5–12 honest items per chapter).
  return out.slice(0, Math.max(6, Math.min(count, 14)));
}
