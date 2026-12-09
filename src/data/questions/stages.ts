export interface LadderStage {
  n: number;
  name: string;
  goal: string;
  count: string;
  kind: "reading" | "video" | "quiz" | "numeric" | "mixed" | "arena";
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
}

export const STAGES: LadderStage[] = [
  { n: 1, name: "Intuition", goal: "Build the picture before the algebra — why this chapter exists and what it explains.", count: "concept map", kind: "reading", hue: "plasma" },
  { n: 2, name: "Best Lectures", goal: "Watch the best available explanation for your level — beginner, JEE, olympiad and university.", count: "4 tracks", kind: "video", hue: "quark" },
  { n: 3, name: "Theory Notes", goal: "Definitions, derivations, traps and insights — the complete written core.", count: "full notes", kind: "reading", hue: "plasma" },
  { n: 4, name: "Concept Check", goal: "Very easy questions that expose whether the idea actually landed.", count: "concept bank", kind: "quiz", hue: "gluon" },
  { n: 5, name: "Basic Numericals", goal: "Direct formula application. Build speed and accuracy on the fundamentals.", count: "solved numericals", kind: "numeric", hue: "gluon" },
  { n: 6, name: "Intermediate Mixed", goal: "Two concepts combined. This is where real understanding is forged.", count: "mixed set", kind: "mixed", hue: "photon" },
  { n: 7, name: "Conceptual Depth", goal: "Assertion–reason, thought experiments and 'what if' questions.", count: "assertion–reason", kind: "quiz", hue: "photon" },
  { n: 8, name: "JEE Main Level", goal: "Extensive timed practice at exam difficulty.", count: "exam-grade", kind: "mixed", hue: "photon" },
  { n: 9, name: "Exam Archive", goal: "Exam-style problems grouped the way papers group them. No third-party questions are reproduced — every item here is original and built from this tree's physics.", count: "exam archive", kind: "mixed", hue: "quark" },
  { n: 10, name: "JEE Advanced", goal: "Integer, multiple correct, comprehension, matrix match and subjective.", count: "advanced set", kind: "mixed", hue: "tachyon" },
  { n: 11, name: "Olympiad Problems", goal: "NSEP, INPhO, APhO, IPhO and Pathfinder-style creative problems.", count: "olympiad set", kind: "arena", hue: "tachyon" },
  { n: 12, name: "Challenge Arena", goal: "Extremely hard problems with a global leaderboard. Only for the committed.", count: "ranked", kind: "arena", hue: "tachyon" },
];

export const APPROACHES = [
  { name: "No calculus", tag: "Class 10", desc: "Graphs, symmetry and averaged quantities only." },
  { name: "Algebraic", tag: "Class 11", desc: "Standard school method with the three equations." },
  { name: "Calculus", tag: "Class 12", desc: "Differentiate and integrate the defining relation directly." },
  { name: "Olympiad", tag: "NSEP+", desc: "Energy, momentum and invariants chosen for elegance." },
  { name: "Engineering", tag: "University", desc: "Differential equations, damping and numerical sanity checks." },
] as const;
