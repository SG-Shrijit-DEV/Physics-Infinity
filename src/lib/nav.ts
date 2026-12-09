export interface NavItem {
  label: string;
  href: string;
  desc?: string;
  group: string;
}

export const NAV: NavItem[] = [
  { label: "Home", href: "/", desc: "The universe", group: "Learn" },
  { label: "Knowledge Tree", href: "/learn", desc: "Every chapter, one map", group: "Learn" },
  { label: "Roadmaps", href: "/roadmaps", desc: "Class 10 → IPhO", group: "Learn" },
  { label: "Practice", href: "/practice", desc: "Problem engine", group: "Learn" },
  { label: "AI Tutor", href: "/tutor", desc: "Socratic coach", group: "Learn" },
  { label: "Dependency Graph", href: "/graph", desc: "How concepts connect", group: "Learn" },
  { label: "Simulations", href: "/simulations", desc: "Interactive physics", group: "Learn" },
  { label: "Question Bank", href: "/questions", desc: "Browse with solutions", group: "Learn" },
  { label: "Virtual Lab", href: "/lab", desc: "All ten benches at once", group: "Learn" },
  { label: "Olympiad Lab", href: "/olympiad", desc: "NSEP → IPhO", group: "Learn" },
  { label: "FPM Classes", href: "/fpm", desc: "Mentored programme", group: "FPM" },
  { label: "Classrooms", href: "/fpm/classrooms", desc: "10th · JEE Main · JEE Adv · NSEP · INPhO · APho · Calculus", group: "FPM" },
  { label: "Timetable", href: "/fpm/schedule", desc: "Members only", group: "FPM" },
  { label: "Enroll", href: "/fpm/enroll", desc: "Join a batch", group: "FPM" },
  { label: "Pricing", href: "/pricing", desc: "Batches & scholarships", group: "FPM" },
  { label: "Homework", href: "/fpm/homework", desc: "Daily assignments", group: "FPM" },
  { label: "Weekly Tests", href: "/fpm/tests", desc: "Exam-pattern papers", group: "FPM" },
  { label: "Library", href: "/library", desc: "Free books & papers", group: "Resources" },
  { label: "Formula Universe", href: "/formulas", desc: "Every equation", group: "Resources" },
  { label: "Encyclopedia", href: "/encyclopedia", desc: "Concepts & history", group: "Resources" },
  { label: "Search", href: "/search", desc: "Everything, indexed", group: "Resources" },
  { label: "Mistake Notebook", href: "/dashboard/mistakes", desc: "Your error log", group: "You" },
  { label: "Dashboard", href: "/dashboard", desc: "Progress & readiness", group: "You" },
  { label: "Achievements", href: "/dashboard/achievements", desc: "Ranks & badges", group: "You" },
  { label: "Study Planner", href: "/planner", desc: "6mo / 1yr / 2yr", group: "You" },
  { label: "Leaderboard", href: "/arena", desc: "Challenge arena", group: "You" },
  { label: "Admin", href: "/admin", desc: "Content & analytics", group: "You" },
];

export const NAV_GROUPS = ["Learn", "FPM", "Resources", "You"];

export const FOOTER_LINKS: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Learn",
    items: [
      { label: "Knowledge Tree", href: "/learn" },
      { label: "Roadmaps", href: "/roadmaps" },
      { label: "Practice", href: "/practice" },
      { label: "Simulations", href: "/simulations" },
      { label: "Virtual Lab", href: "/lab" },
      { label: "Question Bank", href: "/questions" },
      { label: "Olympiad Lab", href: "/olympiad" },
      { label: "AI Tutor", href: "/tutor" },
      { label: "Dependency Graph", href: "/graph" },
    ],
  },
  {
    title: "FPM Classes",
    items: [
      { label: "Programme", href: "/fpm" },
      { label: "Classrooms", href: "/fpm/classrooms" },
      { label: "Timetable", href: "/fpm/schedule" },
      { label: "Homework", href: "/fpm/homework" },
      { label: "Weekly Tests", href: "/fpm/tests" },
      { label: "Enroll", href: "/fpm/enroll" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Library", href: "/library" },
      { label: "Search", href: "/search" },
      { label: "Formula Universe", href: "/formulas" },
      { label: "Encyclopedia", href: "/encyclopedia" },
    ],
  },
  {
    title: "You",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Mistake Notebook", href: "/dashboard/mistakes" },
      { label: "Achievements", href: "/dashboard/achievements" },
      { label: "Study Planner", href: "/planner" },
      { label: "Leaderboard", href: "/arena" },
      { label: "Admin", href: "/admin" },
    ],
  },
];
