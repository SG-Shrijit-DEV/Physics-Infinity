export interface Plan {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  period: string;
  months: number;
  includes: string[];
  excludes?: string[];
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  popular?: boolean;
  classrooms: string[];
}

export const PLANS: Plan[] = [
  {
    slug: "self-paced",
    name: "Self-paced",
    tagline: "Everything free, forever",
    price: 0,
    period: "no account needed",
    months: 0,
    hue: "gluon",
    classrooms: [],
    includes: [
      "All 62 chapters, all 12 stages",
      "The full practice engine and question bank",
      "Daily homework and quizzes",
      "Simulations, formula universe, library and encyclopedia",
      "Planner, mistake notebook and dashboard",
    ],
    excludes: ["Daily lecture feed", "Batch timetable", "Mentor doubt windows", "Ranked tests"],
  },
  {
    slug: "single-batch",
    name: "One batch",
    tagline: "Pick a single classroom",
    price: 18000,
    period: "per year",
    months: 12,
    hue: "plasma",
    classrooms: ["class-10", "jee-main", "nsep", "calculus"],
    includes: [
      "One classroom of your choice",
      "Daily lecture feed (YouTube tracks, curated and ordered)",
      "Batch timetable and daily homework with solutions",
      "Weekly tests with in-batch ranking",
      "Two mentor doubt windows per week",
    ],
    excludes: ["Cross-batch access", "Olympiad experimental lab"],
  },
  {
    slug: "two-year-adv",
    name: "Two-year JEE Advanced",
    tagline: "The full programme",
    price: 42000,
    period: "for 24 months",
    months: 24,
    hue: "quark",
    popular: true,
    classrooms: ["jee-main", "jee-adv", "calculus"],
    includes: [
      "All JEE classrooms, both years",
      "Daily lecture feed and the complete 96-week plan",
      "All tests, all solutions, full PYQ archive",
      "Daily doubt windows plus weekend clinics",
      "Olympiad lab access and stage-12 arena",
      "Parent-facing progress reports",
    ],
  },
  {
    slug: "olympiad",
    name: "Olympiad track",
    tagline: "NSEP → INPhO → APhO → IPhO",
    price: 56000,
    period: "for 30 months",
    months: 30,
    hue: "tachyon",
    classrooms: ["nsep", "inpho", "apho"],
    includes: [
      "All olympiad classrooms plus JEE Advanced",
      "Experimental physics module with error budgets",
      "Past-paper drilling with examiner-style marking",
      "Weekly one-to-one problem review",
      "Camp-selection mock series",
    ],
  },
];

export function inr(n: number) {
  return n === 0 ? "Free" : `₹${n.toLocaleString("en-IN")}`;
}
