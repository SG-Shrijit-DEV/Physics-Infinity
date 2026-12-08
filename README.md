# Physics Infinity

A complete physics learning universe — Class 10 through IPhO — built as one interconnected chapter tree instead of a video catalogue. Next.js 16 (App Router) · React 19 · Tailwind 4 · TypeScript · zero backend (local-first student state).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 143 prerendered routes
```

## The map

| Area | Routes | What it is |
| --- | --- | --- |
| Knowledge tree | `/learn`, `/learn/<chapter>?stage=1…12` | 62 chapters in 10 domains, each with a 12-stage ladder |
| Dependency graph | `/graph` | Every prerequisite edge, traceable upstream and downstream |
| Practice engine | `/practice`, `/practice/run?chapter=…&stage=…&n=…&seed=…` | Generated + curated problems, timed runner, XP, revision scheduling |
| Simulations | `/simulations`, `/simulations/<slug>` | 10 live canvas labs (projectile, SHM, YDSE, orbit, field, lens, gas, relativity…) |
| AI tutor | `/tutor` | Socratic, hints-only coach with voice I/O, whiteboard and derivation lab |
| Roadmaps | `/roadmaps`, `/roadmaps/<slug>` | Seven paths: boards → JEE Main → JEE Adv → NSEP → INPhO → IPhO → engineering |
| Planner | `/planner` | 6-month / 1-year / 2-year plans with an honest capacity check |
| FPM Classes | `/fpm`, `/fpm/classrooms`, `/fpm/schedule`, `/fpm/homework`, `/fpm/enroll`, `/pricing` | Seven mentored batches, YouTube video tracks, daily assignments |
| Library | `/library`, `/library/<id>` | 28 free books and paper archives (NCERT, Irodov, Pathfinder, OCW, Feynman…) |
| Formulas | `/formulas` | Every equation in the tree, with conditions and a copy-LaTeX button |
| Encyclopedia | `/encyclopedia` | 23 entries on the ideas underneath the syllabus |
| Olympiad lab | `/olympiad` | NSEP→IPhO pathway, experimental physics, error budgets |
| Student | `/dashboard`, `/dashboard/mistakes`, `/dashboard/achievements`, `/arena` | Mastery, readiness, mistake notebook, ranks, weekly league |
| Admin | `/admin` | Content coverage matrix and inventory (noindex) |

## Rules the product holds itself to

- **Nothing is behind a paywall.** All 62 chapters, all ladder stages, every problem, the simulations, the library and the planner are free with no account. Batches sell structure and feedback, never content.
- **No public schedules.** FPM batch timings are members-only; non-members see the shape of the week (`BatchGate`, `SchedulePanel`) but never the clock. `/fpm/schedule` is `noindex`.
- **The tutor never answers.** `src/lib/coach.ts` reads each chapter's ideas/pitfalls/tricks and returns one Socratic move at a time. It runs locally — no query leaves the device.
- **Progress is local-first.** `LearnerProvider` + `localStorage` (`physics-infinity:learner:v1`), so the whole platform works offline after first load with no sign-up.

## Architecture

```
src/
  app/                     route segments (all server components unless marked "use client")
  components/
    shell/                 AppShell, Nav, Footer, CommandPalette
    chapters/              ChapterBrowser, ChapterView, DependencyGraph, FormulaExplorer
    practice/              PracticeBuilder, Runner
    dashboard/             Dashboard, MistakeNotebook, Achievements, Planner
    fpm/                   HomeworkBoard, EnrollWizard, BatchGate, SchedulePanel
    arena/ ai/ sims/ library/ ui/
  data/
    curriculum/            8 domain files + types + index (62 chapters, formulas, videos)
    questions/             generators (parametric numericals), mcqs, stages
    fpm.ts homework.ts roadmaps.ts encyclopedia.ts pricing.ts rivals.ts approaches.ts sims.ts library.ts
  lib/
    state.ts               learner model, XP/levels/ranks, readiness, spaced repetition
    questions.ts sets.ts planner.ts coach.ts cn.ts nav.ts
```

Design system lives in `src/app/globals.css` (`@theme inline`): ink-950 `#05060a` base, plasma/photon/gluon/quark/tachyon accents, self-hosted Geist + Fraunces (no network font fetch at build time), `.display .eyebrow .grid-bg .card-sheen .text-aurora .animate-*` utilities.

## Content notes

- Curriculum data is hand-written per chapter: ideas, formulas with conditions, pitfalls, tricks, history, real-world uses, prerequisites, exam tags, FPM week, video ids (verified YouTube ids only), and an optional deep dive.
- Numerical questions are generated parametrically with a seed, so `?seed=` reproduces a set exactly and every answer is computed rather than transcribed.
- Only free, legally linkable sources are listed in `/library`; the copyright note on the browser makes that explicit.
