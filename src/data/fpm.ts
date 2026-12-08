/* FPM Classes — the mentored programme layer that sits on top of the platform. */

export interface Classroom {
  slug: string;
  name: string;
  short: string;
  forWhom: string;
  target: string;
  duration: string;
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  icon: string;
  blurb: string;
  outcomes: string[];
  chapterIds: string[];
  weeklyHours: number;
  classDays: number[]; // 0=Sun
  startTime: string;
  videoTrack: "beginner" | "jee" | "olympiad" | "university";
  assessment: string[];
  seats: number;
}

export const CLASSROOMS: Classroom[] = [
  {
    slug: "class-10",
    name: "Class 10 Physics",
    short: "10th",
    forWhom: "Students in Class 9–10 who want more than the board syllabus",
    target: "Boards + early JEE foundation",
    duration: "1 year",
    hue: "gluon",
    icon: "BookOpen",
    blurb:
      "Light, electricity, magnetic effects and the human eye — taught properly, with the mathematical honesty the textbook skips. Ends with a bridge into Class 11 mechanics.",
    outcomes: [
      "Board-level mastery of every Class 10 physics chapter",
      "Comfort with ray diagrams, circuit analysis and sign conventions",
      "First exposure to vectors, graphs and error bars",
      "A clean transition plan into Class 11 kinematics",
    ],
    chapterIds: ["ray-optics", "current-electricity", "magnetic-effects", "ohms-law-circuits", "graphs-data-analysis", "math-trigonometry", "math-coordinate-geometry", "units-dimensions"],
    weeklyHours: 4,
    classDays: [1, 3, 5],
    startTime: "18:00",
    videoTrack: "beginner",
    assessment: ["Weekly 20-question concept test", "Monthly full board-pattern paper", "Practical: circuit + ray-diagram lab"],
    seats: 120,
  },
  {
    slug: "jee-main",
    name: "JEE Main Physics",
    short: "JEE Main",
    forWhom: "Class 11–12 students targeting NTA JEE Main",
    target: "JEE Main 99+ percentile",
    duration: "2 years",
    hue: "plasma",
    icon: "Calculator",
    blurb:
      "Complete Class 11 and 12 physics at JEE Main depth, with chapter-wise PYQ drilling and full-length timed papers every fortnight. Speed and accuracy are treated as separate skills.",
    outcomes: [
      "Full syllabus coverage at JEE Main difficulty",
      "10+ years of PYQs solved chapter-wise",
      "A personal formula sheet you built yourself",
      "Mock-test stamina and a predictable revision cycle",
    ],
    chapterIds: [
      "units-dimensions", "kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion",
      "work-energy-power", "centre-of-mass", "momentum-collisions", "rotation", "gravitation", "shm", "waves",
      "fluid-statics", "fluid-dynamics", "thermal-expansion", "kinetic-theory", "thermodynamics",
      "electrostatics", "electric-potential", "capacitance", "current-electricity", "ohms-law-circuits",
      "magnetic-effects", "emi", "alternating-current", "em-waves", "ray-optics", "wave-optics",
      "photoelectric", "atoms", "nuclei", "semiconductors",
    ],
    weeklyHours: 6,
    classDays: [1, 2, 4, 5],
    startTime: "19:00",
    videoTrack: "jee",
    assessment: ["Fortnightly full paper (75 questions)", "Chapter test after every 2 chapters", "Error-log review every Sunday"],
    seats: 200,
  },
  {
    slug: "jee-adv",
    name: "JEE Advanced Physics",
    short: "JEE Adv",
    forWhom: "Students who already clear JEE Main level and want the top-1000 band",
    target: "JEE Advanced AIR < 1000",
    duration: "2 years",
    hue: "quark",
    icon: "Trophy",
    blurb:
      "The hard chapter. Multi-concept problems, integer and matrix-match formats, and the specific skill of extracting a solvable model from a messy statement.",
    outcomes: [
      "Fluency with every JEE Advanced question format",
      "Multi-concept integration across mechanics, electricity and optics",
      "Deliberate practice on your own error patterns",
      "Exam-day time allocation strategy",
    ],
    chapterIds: [
      "rotation", "momentum-collisions", "gravitation", "shm", "waves", "fluid-dynamics", "thermodynamics",
      "electrostatics", "capacitance", "ohms-law-circuits", "electrostatics-conductors", "magnetic-effects",
      "emi", "alternating-current", "ray-optics", "wave-optics", "diffraction", "photoelectric", "relativity",
      "math-calculus-2", "math-differential-equations", "vectors",
    ],
    weeklyHours: 8,
    classDays: [1, 2, 3, 4, 5, 6],
    startTime: "20:00",
    videoTrack: "jee",
    assessment: ["Weekly Advanced-format paper", "Subjective problem set (10 per week)", "Monthly rank test"],
    seats: 120,
  },
  {
    slug: "nsep",
    name: "NSEP Physics Olympiad",
    short: "NSEP",
    forWhom: "Class 9–12 students aiming for the National Standard Examination",
    target: "NSEP qualification → INPhO",
    duration: "1 year",
    hue: "photon",
    icon: "Compass",
    blurb:
      "NSEP rewards breadth and intuition more than formula speed. This batch trains estimation, dimensional reasoning and the 'see the physics before the equations' habit.",
    outcomes: [
      "Confident with estimation and order-of-magnitude reasoning",
      "Complete coverage of the NSEP syllabus beyond boards",
      "Practice with 10 years of NSEP papers",
      "Experimental reasoning for the INPhO stage",
    ],
    chapterIds: [
      "units-dimensions", "error-analysis", "vectors", "kinematics-1d", "kinematics-2d", "newtons-laws",
      "friction", "circular-motion", "work-energy-power", "momentum-collisions", "rotation", "gravitation",
      "shm", "waves", "elasticity", "fluid-statics", "fluid-dynamics", "surface-tension",
      "thermal-expansion", "kinetic-theory", "thermodynamics", "heat-transfer",
      "electrostatics", "electric-potential", "capacitance", "current-electricity", "ohms-law-circuits",
      "magnetic-effects", "emi", "alternating-current", "ray-optics", "wave-optics",
      "photoelectric", "atoms", "nuclei", "semiconductors", "relativity",
    ],
    weeklyHours: 5,
    classDays: [2, 4, 6],
    startTime: "18:30",
    videoTrack: "jee",
    assessment: ["Weekly timed 50-question paper", "Monthly NSEP mock", "Estimation challenge every Friday"],
    seats: 80,
  },
  {
    slug: "inpho",
    name: "INPhO Training",
    short: "INPhO",
    forWhom: "NSEP qualifiers preparing for the Indian National Physics Olympiad",
    target: "INPhO medal → APhO/IPhO camp",
    duration: "8 months",
    hue: "tachyon",
    icon: "FlaskConical",
    blurb:
      "INPhO is a written olympiad: long, multi-part problems and a real experimental section. This batch trains structured writing, error budgets and the Lagrangian approach.",
    outcomes: [
      "Solve multi-part olympiad problems under time pressure",
      "Complete experimental write-ups with proper uncertainty analysis",
      "Working knowledge of Lagrangian mechanics and special relativity",
      "IPhO-style problem fluency",
    ],
    chapterIds: [
      "rotation", "gravitation", "shm", "waves", "thermodynamics", "advanced-thermodynamics",
      "electrostatics", "ohms-law-circuits", "emi", "ray-optics", "wave-optics",
      "photoelectric", "relativity", "quantum-intro", "lmathematical-physics", "mathematical-physics",
      "advanced-electrodynamics", "olympiad-lab-experiments", "problem-solving-masterclass",
    ].filter((c) => c !== "lmathematical-physics"),
    weeklyHours: 8,
    classDays: [1, 3, 5, 6],
    startTime: "17:30",
    videoTrack: "olympiad",
    assessment: ["Fortnightly INPhO-pattern paper", "Weekly experimental write-up", "One research-style problem per week"],
    seats: 40,
  },
  {
    slug: "apho",
    name: "APhO / IPhO Elite",
    short: "APhO",
    forWhom: "INPhO medalists and camp selectees",
    target: "APhO and IPhO medals",
    duration: "6 months",
    hue: "tachyon",
    icon: "Atom",
    blurb:
      "The final tier. Problems from APhO and IPhO archives, current research-adjacent physics, and the writing discipline the international juries actually reward.",
    outcomes: [
      "Comfort with IPhO-level theoretical problems",
      "Independent experimental design under lab constraints",
      "Advanced mathematical methods (tensors, Fourier, PDEs)",
      "International-level presentation and rigour",
    ],
    chapterIds: [
      "rotation", "gravitation", "waves", "advanced-thermodynamics", "advanced-electrodynamics",
      "relativity", "quantum-intro", "mathematical-physics", "tensor-basics", "lagrangian-mechanics",
      "olympiad-lab-experiments", "problem-solving-masterclass", "engineering-physics",
    ],
    weeklyHours: 10,
    classDays: [2, 3, 5, 6, 0],
    startTime: "16:00",
    videoTrack: "university",
    assessment: ["Weekly IPhO-pattern 5-hour paper", "Experimental project per month", "Peer-graded solution writing"],
    seats: 20,
  },
  {
    slug: "calculus",
    name: "Calculus for Physics",
    short: "Calculus",
    forWhom: "Anyone who wants to stop being scared of d/dx and ∫",
    target: "Calculus fluency for physics",
    duration: "3 months",
    hue: "plasma",
    icon: "Sigma",
    blurb:
      "A special batch that teaches only the calculus physics needs: rates, accumulation, differential equations and vector calculus — always tied to a physical situation.",
    outcomes: [
      "Differentiate and integrate fluently without a table",
      "Set up and solve first- and second-order ODEs",
      "Use calculus to re-derive kinematics, SHM and circuits",
      "Read university-level physics notation",
    ],
    chapterIds: ["math-calculus-1", "math-calculus-2", "math-differential-equations", "mathematical-physics", "vectors"],
    weeklyHours: 3,
    classDays: [3, 6],
    startTime: "19:30",
    videoTrack: "university",
    assessment: ["Weekly problem sheet", "Derivation portfolio", "Final applied-calculus paper"],
    seats: 150,
  },
];

export const TOTAL_SEATS = CLASSROOMS.reduce((s, c) => s + c.seats, 0);

export function classroom(slug: string) {
  return CLASSROOMS.find((c) => c.slug === slug);
}

/* ───────── Daily timetable (the FPM rhythm) ───────── */

export interface Slot {
  time: string;
  title: string;
  kind: "lecture" | "practice" | "doubt" | "test" | "lab" | "review";
  duration: string;
  detail: string;
  classroom?: string;
}

export const DAILY_RHYTHM: Slot[] = [
  { time: "06:30", title: "Morning problem", kind: "practice", duration: "20 min", detail: "One hard problem from yesterday's chapter, before anything else. This is the single highest-leverage habit in the programme." },
  { time: "08:00", title: "Concept lecture", kind: "lecture", duration: "75 min", detail: "The day's video track, assigned per batch. Watch actively: pause at every derivation and close the video before writing it yourself." },
  { time: "10:00", title: "Notes & derivation", kind: "review", duration: "45 min", detail: "Rewrite the derivation from memory. If you cannot, you did not learn it — go back 20 minutes." },
  { time: "14:00", title: "Practice set", kind: "practice", duration: "90 min", detail: "The chapter's current ladder stage. Timed. No solutions until the set is finished." },
  { time: "16:30", title: "Simulation lab", kind: "lab", duration: "30 min", detail: "Open the chapter's simulation and change one variable. Write down what surprised you." },
  { time: "18:00", title: "Batch class", kind: "lecture", duration: "60 min", detail: "Your classroom's scheduled session: concept consolidation plus the day's hardest three problems." },
  { time: "20:00", title: "Doubt window", kind: "doubt", duration: "45 min", detail: "Post the specific line where you got stuck — not 'I didn't understand'. Vague doubts get vague answers." },
  { time: "21:30", title: "Error log + revision", kind: "review", duration: "25 min", detail: "Add today's mistakes to the notebook and clear every revision due today. Never skip this." },
];

export interface WeekDay {
  day: string;
  focus: string;
  kind: "lecture" | "practice" | "test" | "review";
}

export const WEEK_PATTERN: WeekDay[] = [
  { day: "Monday", focus: "New concept — stage 1 to 3", kind: "lecture" },
  { day: "Tuesday", focus: "Concept + basic numericals (stages 4–5)", kind: "practice" },
  { day: "Wednesday", focus: "Intermediate mixed problems (stage 6)", kind: "practice" },
  { day: "Thursday", focus: "Conceptual depth + hard problems (stages 7–8)", kind: "practice" },
  { day: "Friday", focus: "PYQs and JEE Advanced formats (stages 9–10)", kind: "practice" },
  { day: "Saturday", focus: "Weekly test + olympiad set (stages 11–12)", kind: "test" },
  { day: "Sunday", focus: "Review, revision queue, next-week planning", kind: "review" },
];

/* 2-year week-by-week programme — generated from the curriculum's fpmWeek tags */
export interface FpmWeekPlan {
  week: number;
  title: string;
  chapterIds: string[];
  phase: string;
}

export const FPM_PHASES = [
  { from: 1, to: 12, name: "Foundations & Measurement", hue: "plasma" },
  { from: 13, to: 26, name: "Mechanics & Motion", hue: "photon" },
  { from: 27, to: 40, name: "Waves, Heat & Fluids", hue: "quark" },
  { from: 41, to: 56, name: "Electricity & Magnetism", hue: "gluon" },
  { from: 57, to: 72, name: "Optics & Modern Physics", hue: "plasma" },
  { from: 73, to: 84, name: "JEE Advanced Integration", hue: "photon" },
  { from: 85, to: 96, name: "Olympiad & Advanced Physics", hue: "tachyon" },
];

export function phaseFor(week: number) {
  return FPM_PHASES.find((p) => week >= p.from && week <= p.to) ?? FPM_PHASES[0];
}
