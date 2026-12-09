# Physics Infinity

A complete physics learning universe — Class 10 through IPhO — built as one interconnected chapter tree instead of a video catalogue. Next.js 16 (App Router) · React 19 · Tailwind 4 · TypeScript · zero backend (local-first student state).

**New here? → [`SETUP.md`](SETUP.md)** — the site is prebuilt in [`docs/`](docs); Pages serves it
with *Settings → Pages → Deploy from a branch → `main` / `docs`*. The public link is
https://sg-shrijit-dev.github.io/Physics-Infinity/.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 177 prerendered pages, static export in out/
npm run serve   # serve out/ with no dependencies
npm test        # 31-assertion test suite (determinism, answer keys, coverage, planner, tutor)
npm run check   # content + planner integrity gate (44 checks)
npm run verify  # check + test + typecheck + lint + build
```

## The map

The build is a **static export** (`output: "export"` in `next.config.ts`), so the whole
site runs from plain files — GitHub Pages, any CDN, or a USB stick — with no Node server.
Query-string state (`?stage=`, `?chapter=&n=&seed=`) is read on the client, which is what
makes a shared practice link work on a static host.

| Area | Routes | What it is |
| --- | --- | --- |
| Knowledge tree | `/learn`, `/learn/<chapter>?stage=1…12` | 61 chapters in 10 domains, each with a 12-stage ladder |
| Dependency graph | `/graph` | Every prerequisite edge, traceable upstream and downstream |
| Practice engine | `/practice`, `/practice/run?chapter=…&stage=…&n=…&seed=…&mode=timed&limit=45` | Generated + curated problems; timed papers with a real countdown that closes the set at zero; XP and spaced-repetition scheduling |
| Simulations | `/simulations`, `/simulations/<slug>` | 10 live canvas labs (projectile, SHM, YDSE, orbit, field, lens, gas, relativity…) |
| AI tutor | `/tutor` | Socratic, hints-only coach with voice I/O, whiteboard and derivation lab |
| Roadmaps | `/roadmaps`, `/roadmaps/<slug>` | Seven paths: boards → JEE Main → JEE Adv → NSEP → INPhO → IPhO → engineering |
| Planner | `/planner` | 6-month / 1-year / 2-year plans from real hours; chapters that do not fit are listed, never silently dropped |
| FPM Classes | `/fpm`, `/fpm/classrooms`, `/fpm/schedule`, `/fpm/homework`, `/fpm/enroll`, `/pricing` | Seven mentored batches, YouTube video tracks, daily assignments |
| Library | `/library`, `/library/<id>` | 57 free books, courses and archives (NCERT, Irodov, Pathfinder, OCW, Feynman, IPhO/EuPhO/BPhO papers…) |
| Formulas | `/formulas` | Every equation in the tree, with conditions, copy-LaTeX and a print-to-paper sheet |
| Search | `/search` | One index across chapters, concepts, formulas, books, simulations and roadmaps; supports `/search?q=` |
| Encyclopedia | `/encyclopedia` | 50 entries on the ideas underneath the syllabus, each cross-linked to the chapters it explains |
| Olympiad lab | `/olympiad` | NSEP→IPhO pathway, experimental physics, error budgets |
| Offline | `/offline`, `/sw.js` | Runtime cache: pages you have opened stay readable with no network; a quiet banner says so |
| Student | `/dashboard`, `/dashboard/mistakes`, `/dashboard/achievements`, `/arena` | Mastery, readiness, mistake notebook, ranks, weekly league |
| Admin | `/admin` | Content coverage matrix and inventory (noindex) |

## Rules the product holds itself to

- **Nothing is behind a paywall.** All 61 chapters, all ladder stages, every problem, the simulations, the library and the planner are free with no account. Batches sell structure and feedback, never content.
- **No public schedules.** FPM batch timings are members-only; non-members see the shape of the week (`BatchGate`, `SchedulePanel`) but never the clock. `/fpm/schedule` is `noindex`.
- **The tutor never answers.** `src/lib/coach.ts` reads each chapter's ideas/pitfalls/tricks and returns one Socratic move at a time. It runs locally — no query leaves the device.
- **Timed means timed.** A paper started with `mode=timed&limit=<minutes>` counts down, turns red under a minute and closes itself at zero, leaving the unattempted questions marked on the result screen.
- **Offline is a first-class state.** A service worker caches visited pages and hashed assets; `/offline` explains what still works, and the app never pretends a failed request is a broken page.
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
    curriculum/            8 domain files + types + index (61 chapters); deep-dives-a/b/c + enrichment + formulas-extra merge long-form essays, extra pitfalls/tricks and formulas at load time
    questions/             generators (parametric numericals), mcqs, stages
    fpm.ts homework.ts roadmaps.ts encyclopedia.ts pricing.ts rivals.ts approaches.ts sims.ts library.ts
  lib/
    state.ts               learner model, XP/levels/ranks, readiness, spaced repetition
    questions.ts sets.ts planner.ts coach.ts cn.ts nav.ts
```

Design system lives in `src/app/globals.css` (`@theme inline`): ink-950 `#05060a` base, plasma/photon/gluon/quark/tachyon accents, self-hosted Geist + Fraunces (no network font fetch at build time), `.display .eyebrow .grid-bg .card-sheen .text-aurora .animate-*` utilities.

## Content notes

- Curriculum data is hand-written per chapter: ideas, formulas with conditions, pitfalls, tricks, history, real-world uses, prerequisites, exam tags, FPM week, video ids (verified YouTube ids only), and a deep dive. All 61 chapters have a deep dive essay (roughly 200 words each, ~11,000 words total) and at least three pitfalls, two tricks and four formulas.
- Numerical questions are generated parametrically with a seed, so `?seed=` reproduces a set exactly and every answer is computed rather than transcribed.
- Every question count shown in the UI is measured, not estimated. `totalReachableQuestions()` builds the largest set the runner can ask for (24) in every one of the 549 chapter × quiz-stage cells and counts distinct stems; the footer's "graded problems" figure adds the 24-seed parametric headroom of each numeric generator. Both are recomputed at build time: **52,956** graded problems, of which **39,415** are distinct stems before seeding.
- All 549 quiz cells have their own pool and can fill a full 24-question paper from their own stage — the content gate fails the build if any cell cannot. Pools are built from **163 distinct generator keys**: a new batch of ~60 physics-specific generators (`numericals-a/b/c.ts`) covering everything from capillary rise to cyclotron radii, wired per chapter by what the chapter actually teaches.
- All nine quiz stages carry a reasoning bank generated from the chapter itself — assertion–reason pairs, odd-one-out across chapters, formula ownership, formula recall and expression recall, conditions of validity, dependency chains, applications and history — **13,236 items**, each with a written explanation, no repeated wording inside a bank, and answer positions decorrelated so position 1 is not a shortcut (checked across all 13,525 curated items: 0 = 25.0%, 1 = 26.3%, 2 = 24.1%, 3 = 24.7%).

- Only free, legally linkable sources are listed in `/library`; the copyright note on the browser makes that explicit.

## Known gaps

Honest list of what is not finished; the content gate (`npm run check`) prints the ones it can detect.

- **Depth within a cell is bounded.** All 549 cells have a pool and can fill a 24-question paper from their own stage (gate-enforced), but a chapter with four numerical generators still has a finite supply per stage — the reasoning bank and the seed variation raise it, and repeated long sessions will eventually meet a repeat. Adding generators raises the floor; `npm run check` reports the register.
- **Question counts are lower bounds.** The footer figure (52,956) counts the largest set the runner can build per cell plus parametric headroom; it is a floor, not a total, because seeds are unbounded. Per-stage labels on chapter pages quote the measured distinct stems for that stage across the tree.
- **Most reasoning items are templated, not hand-authored.** They are true by construction (quoted from each chapter's own ideas, pitfalls, tricks, formulas or dependency edges), but the phrasing comes from a handful of stems per builder: 13,236 of the 13,525 curated questions come from the bank, against **289 written by hand**. The bespoke set covers all 61 chapters: 84 stage-7 depth items, 16 quantitative stage-8 items, 15 Challenge Arena problems at stage 12 (adiabatic invariants, Carnot limits, eddy-current drag, the sudden approximation, relativity of simultaneity), and the original items spread over stages 4–12. Hand-written items always sort first in a set.
- **Video coverage.** All 61 chapters now map to at least one lecture, including MIT OpenCourseWare / Stanford recordings for the five advanced chapters that previously had none. Each of those five currently has one to two verified lectures rather than the usual four tracks, so the "4 lectures" expectation only holds for the introductory chapters.
- **Single seed per generator sample.** Set contents change with `?seed=`, but the pools above are measured with one seed; treat ~39.4k measured stems as a floor.
- **No backend of any kind.** Progress, notes and enrolment live in `localStorage`; `/fpm/enroll` is a demo and takes no payment. The leaderboard's other 24 rows are deterministic training partners, labelled as such on `/arena`.
- **Browser tests are absent.** `npm test` covers the model deterministically (31 assertions: seed reproducibility, answer keys, solution-statement integrity, odd-one-out and assertion–reason integrity, cell coverage, URL clamping, learner maths, curriculum acyclicity, planner budgets, tutor behaviour). There is no DOM/e2e layer because Playwright cannot be installed in this environment, so rendering is checked with an HTML route sweep instead.
