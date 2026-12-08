export type DomainId =
  | "foundations"
  | "mechanics"
  | "gravitation-oscillations"
  | "fluids-thermal"
  | "electricity"
  | "magnetism"
  | "optics"
  | "modern"
  | "advanced"
  | "olympiad-lab";

export type ExamTag =
  | "board"
  | "jee-main"
  | "jee-adv"
  | "nsep"
  | "inpho"
  | "apho"
  | "ipho"
  | "university";

export type ClassTag = "10" | "11" | "12" | "Olympiad" | "University";

export type Level = 1 | 2 | 3 | 4 | 5;

export interface Formula {
  /** Human name, e.g. "Third equation of motion" */
  name: string;
  /** KaTeX source */
  latex: string;
  /** When / why to use it, and any conditions */
  note: string;
}

export interface ChapterVideo {
  /** YouTube video id */
  id: string;
  title: string;
  channel: string;
  /** rough length label, e.g. "3h 53m" */
  length?: string;
  kind: "beginner" | "jee" | "olympiad" | "university";
}

export interface Chapter {
  id: string;
  title: string;
  domain: DomainId;
  classTag: ClassTag;
  level: Level;
  /** typical focused study time in minutes */
  minutes: number;
  blurb: string;
  /** why this matters — one or two sentences */
  why: string;
  ideas: string[];
  formulas: Formula[];
  pitfalls: string[];
  tricks: string[];
  history: string;
  realWorld: string[];
  prereqs: string[];
  exams: ExamTag[];
  tags: string[];
  videos?: ChapterVideo[];
  /** week in the 2-year FPM programme where this chapter is taught */
  fpmWeek?: number;
  /** extra long-form essay shown in the Deep Dive tab */
  deepDive?: string;
}

export interface Domain {
  id: DomainId;
  title: string;
  short: string;
  blurb: string;
  /** tailwind-safe colour tokens */
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  icon: string;
  order: number;
}

export const DOMAINS: Domain[] = [
  {
    id: "foundations",
    title: "Foundations",
    short: "Foundations",
    blurb:
      "The language physics is written in — units, errors, vectors, graphs, trigonometry and calculus. Skip these and every later chapter stays half-learned.",
    hue: "plasma",
    icon: "Compass",
    order: 1,
  },
  {
    id: "mechanics",
    title: "Mechanics",
    short: "Mechanics",
    blurb:
      "Motion, force, energy, rotation and equilibrium — the largest and most examined block of physics, and the training ground for all problem-solving.",
    hue: "photon",
    icon: "Orbit",
    order: 2,
  },
  {
    id: "gravitation-oscillations",
    title: "Gravitation, Oscillations & Waves",
    short: "Waves & Gravity",
    blurb:
      "From planetary orbits to the music of a string. One mathematical idea — the restoring force — unifies clocks, tides, sound and light.",
    hue: "quark",
    icon: "Waves",
    order: 3,
  },
  {
    id: "fluids-thermal",
    title: "Fluids, Heat & Thermodynamics",
    short: "Fluids & Heat",
    blurb:
      "Why ships float, why wings lift, why engines can never be perfect, and how billions of molecules conspire to create temperature and pressure.",
    hue: "tachyon",
    icon: "Flame",
    order: 4,
  },
  {
    id: "electricity",
    title: "Electricity",
    short: "Electricity",
    blurb:
      "Charge, field, potential and current. The most predictable physics in the syllabus — and the most rewarding once symmetry clicks.",
    hue: "plasma",
    icon: "Zap",
    order: 5,
  },
  {
    id: "magnetism",
    title: "Magnetism & Induction",
    short: "Magnetism",
    blurb:
      "Moving charges create fields; changing fields create currents. This is where mechanics and electricity finally speak the same language.",
    hue: "gluon",
    icon: "Magnet",
    order: 6,
  },
  {
    id: "optics",
    title: "Optics",
    short: "Optics",
    blurb:
      "Rays for instruments, waves for interference. Two models, one light — and the experiment that broke classical physics forever.",
    hue: "photon",
    icon: "Aperture",
    order: 7,
  },
  {
    id: "modern",
    title: "Modern Physics",
    short: "Modern",
    blurb:
      "Quanta, atoms, nuclei and semiconductors. The physics of the twentieth century, and the technology of the twenty-first.",
    hue: "quark",
    icon: "Atom",
    order: 8,
  },
  {
    id: "advanced",
    title: "Advanced & University",
    short: "Advanced",
    blurb:
      "Relativity, Lagrangian mechanics, tensors and quantum theory. Written for INPhO/APhO/IPhO and first-year engineering physics.",
    hue: "tachyon",
    icon: "Sigma",
    order: 9,
  },
  {
    id: "olympiad-lab",
    title: "Olympiad Lab",
    short: "Olympiad Lab",
    blurb:
      "Experimental physics, error budgets, graphical analysis and research-style problem craft — the part of olympiad training most students never practise.",
    hue: "gluon",
    icon: "FlaskConical",
    order: 10,
  },
];

export const EXAM_LABEL: Record<ExamTag, string> = {
  board: "Boards",
  "jee-main": "JEE Main",
  "jee-adv": "JEE Advanced",
  nsep: "NSEP",
  inpho: "INPhO",
  apho: "APhO",
  ipho: "IPhO",
  university: "University",
};

export const LEVEL_LABEL: Record<Level, string> = {
  1: "Starter",
  2: "Core",
  3: "Advanced",
  4: "Olympiad",
  5: "Research",
};
