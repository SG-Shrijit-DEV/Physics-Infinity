"use client";

import { CHAPTERS } from "@/data/curriculum";
import type { Chapter } from "@/data/curriculum/types";
import { ENTRIES } from "@/data/encyclopedia";

/* ────────────────────────────────────────────────────────────────
   A deterministic Socratic coach. It never gives the answer.
   It reads the chapter's ideas / pitfalls / tricks / formulas and
   returns the next most useful question or nudge.
   ──────────────────────────────────────────────────────────────── */

export type CoachMove =
  | { kind: "scope"; text: string }
  | { kind: "question"; text: string }
  | { kind: "nudge"; text: string; formula?: { name: string; latex: string } }
  | { kind: "pitfall"; text: string }
  | { kind: "check"; text: string };

export interface CoachTurn {
  move: CoachMove;
  chapterTitle: string;
  /** encyclopedia entry worth reading alongside this turn */
  entry?: { id: string; term: string };
}

const OPENERS = [
  "Before anything else: what is the system, and what is outside it?",
  "Which quantity is actually being conserved here — and why is it conserved?",
  "What does the problem look like in the limit where one number becomes very large?",
  "Draw it. What are the two directions worth resolving along?",
  "Which of the given numbers do you not actually need?",
  "What is the units of the answer you expect? Work backwards from that.",
  "If you cannot solve it exactly, what is the simplest special case you can solve?",
  "Which variable is the independent one, and which is being solved for?",
  "Is there a symmetry you can exploit before writing any equations?",
  "What would a physicist guess the answer is, to within a factor of two?",
];

const DEEPEN = [
  "Good — now say the same thing in symbols. Which equation expresses it?",
  "Which assumption did you just make silently? Is it justified here?",
  "What happens to your answer if the mass doubles? If the distance halves?",
  "Can you get the same result a second way? If not, you do not own it yet.",
  "Which of the two competing effects dominates in the physical regime of the problem?",
  "Where in this derivation would a sign error hurt you most?",
  "What is the boundary case where your formula must reduce to something you already know?",
  "Which term in your expression is negligible, and by what ratio?",
];

const CLOSERS = [
  "Write the final answer with its units and one sentence on why it makes sense.",
  "Now state the method in one line you could reuse on a different problem.",
  "Which single step, if you got it wrong, would survive a sanity check and still be wrong?",
  "Name the concept this problem was really testing.",
];

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function chapterFromMessage(message: string): Chapter | undefined {
  const t = message.toLowerCase();
  const scored = CHAPTERS.map((c) => {
    let s = 0;
    if (t.includes(c.title.toLowerCase())) s += 100;
    // Word-level title overlap: "stuck on rotation" should find Rotational Motion,
    // not a chapter that mentions rotation once in its ideas.
    for (const w of c.title.toLowerCase().split(/\W+/)) {
      if (w.length > 4 && t.includes(w)) s += 45;
      else if (w.length > 4 && t.includes(w.slice(0, Math.max(5, w.length - 3)))) s += 18;
    }
    for (const tag of c.tags) if (tag.length > 3 && t.includes(tag.toLowerCase())) s += 12;
    for (const kw of c.ideas) {
      const words = kw.toLowerCase().split(/\W+/).filter((w) => w.length > 4);
      for (const w of words) if (t.includes(w)) s += 3;
    }
    for (const f of c.formulas) {
      const words = f.name.toLowerCase().split(/\W+/).filter((w) => w.length > 4);
      for (const w of words) if (t.includes(w)) s += 4;
    }
    return { c, s };
  }).sort((a, b) => b.s - a.s);
  return scored[0]?.s > 0 ? scored[0].c : undefined;
}

/** Match an encyclopedia concept so the coach can point at the deep idea, not just the chapter. */
function entryFromMessage(message: string) {
  const t = message.toLowerCase();
  return ENTRIES.map((e) => {
    let s = 0;
    if (t.includes(e.term.toLowerCase())) s += 80;
    for (const w of e.term.toLowerCase().split(/\W+/)) if (w.length > 4 && t.includes(w)) s += 20;
    for (const w of e.short.toLowerCase().split(/\W+/)) if (w.length > 6 && t.includes(w)) s += 2;
    return { e, s };
  }).sort((a, b) => b.s - a.s)[0];
}

/** Detect what the student is doing so the coach responds to the move, not the topic. */
function classify(message: string): "question" | "stuck" | "attempt" | "answer" | "meta" {
  const t = message.toLowerCase().trim();
  if (/^(hi|hello|hey|who are you|what can you do)/.test(t)) return "meta";
  if (/\?$/.test(t) || /^(how|why|what|when|which|can|does|is|are)\b/.test(t)) return "question";
  if (/(i (don'?t|do not) know|stuck|no idea|help|confused|give up|lost)/.test(t)) return "stuck";
  if (/(=|equals|so therefore|thus|hence|\d)/.test(t) && t.length > 25) return "attempt";
  if (/^(is it|the answer is|answer:)/.test(t)) return "answer";
  return "attempt";
}

export function coach(message: string, turnIndex: number): CoachTurn {
  const ch = chapterFromMessage(message);
  const mode = classify(message);
  const best = entryFromMessage(message);
  const entry = best && best.s >= 20 ? { id: best.e.id, term: best.e.term } : undefined;
  const seed = turnIndex * 7919 + message.length * 31;

  if (mode === "meta") {
    return {
      move: {
        kind: "scope",
        text: "I am a Socratic coach, not an answer machine. Give me the problem statement or say which chapter you are in, and I will ask the questions that get you unstuck — one at a time. I will never hand you the final expression.",
      },
      chapterTitle: "Coach",
    };
  }

  if (!ch) {
    if (entry) {
      const full = ENTRIES.find((e) => e.id === entry.id)!;
      return {
        move: {
          kind: "nudge",
          text: `You are asking about ${full.term}: ${full.short} Before I start questioning you — what do you already believe about it, and which chapter did you meet it in?`,
        },
        chapterTitle: full.category,
        entry,
      };
    }
    return {
      move: {
        kind: "scope",
        text: "I cannot tell which chapter this belongs to yet. Name the chapter — or paste the problem statement with the given quantities — and I will start from the right end.",
      },
      chapterTitle: "Unscoped",
    };
  }

  if (mode === "stuck") {
    const idea = pick(ch.ideas, seed);
    return {
      move: {
        kind: "nudge",
        text: `Start smaller. In ${ch.title}, the first thing that must be true is: ${idea} Does that hold in your problem? If not, which assumption breaks?`,
      },
      chapterTitle: ch.title,
      entry,
    };
  }

  if (mode === "answer") {
    const pit = pick(ch.pitfalls, seed);
    return {
      move: {
        kind: "check",
        text: `Do not commit yet. Check the most common failure here: ${pit} Recompute with the opposite sign or the doubled quantity and see whether your answer survives.`,
      },
      chapterTitle: ch.title,
    };
  }

  if (mode === "question") {
    const idea = pick(ch.ideas, seed + 3);
    const f = pick(ch.formulas, seed);
    return {
      move: {
        kind: "nudge",
        text: `The core idea you need is: ${idea} From there, ask which conserved quantity or which relation connects what you know to what you want.`,
        formula: { name: f.name, latex: f.latex },
      },
      chapterTitle: ch.title,
      entry,
    };
  }

  // attempt
  if (turnIndex % 3 === 2) {
    const trick = pick(ch.tricks, seed);
    return {
      move: {
        kind: "nudge",
        text: `You are close on the algebra. The standard shortcut for ${ch.title}: ${trick} Try it and compare with what you wrote.`,
      },
      chapterTitle: ch.title,
    };
  }
  if (turnIndex % 4 === 3) {
    return { move: { kind: "check", text: pick(CLOSERS, seed) }, chapterTitle: ch.title };
  }
  if (turnIndex % 2 === 1) {
    return { move: { kind: "pitfall", text: `Careful: ${pick(ch.pitfalls, seed)}` }, chapterTitle: ch.title };
  }
  return { move: { kind: "question", text: pick(DEEPEN, seed) }, chapterTitle: ch.title };
}

export function openingLine(): CoachTurn {
  return { move: { kind: "question", text: pick(OPENERS, 3) }, chapterTitle: "Coach" };
}

export const COACH_RULES = [
  "Never gives a final numeric answer.",
  "One question at a time — no walls of text.",
  "Reads the chapter's ideas, pitfalls and tricks, not the internet.",
  "Interrupts overconfidence with a counter-check.",
  "Refuses to explain a step you can derive yourself.",
];
