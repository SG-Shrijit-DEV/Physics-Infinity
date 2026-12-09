# Run Physics Infinity

Everything is in this repository. There is nothing to buy, no database, no API key,
no domain. Pick the line that matches what you want.

---

## 1. Just read it — no install at all

The site is a **static export**: plain HTML, CSS and JS. Once it is built, any static
host can serve it, and every device (phone, tablet, laptop) can open it in a browser.

**One-time setup, done in the browser — no terminal:**

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab and wait for “Deploy to GitHub Pages” to finish (about 3 minutes).

The site is then live at:

```
https://sg-shrijit-dev.github.io/Physics-Infinity/
```

That link works on any device, shares like a normal web page, needs no domain, and is
rebuilt automatically on every push to `main`.

> The workflow file is [`.github/workflows/pages.yml`](.github/workflows/pages.yml).
> It type-checks, runs the content gate and the test suite, builds the export, and
> publishes `out/`. If Pages is not switched on, the workflow cannot deploy — that is
> the only manual step.

---

## 2. Run it locally (one command)

Requires **Node.js 22 or newer**.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build, served by a tiny zero-dependency server:

```bash
npm install
npm run build        # writes out/  (177 pages)
npm run serve        # http://localhost:3000
```

`npm run serve` is [`scripts/serve-out.mjs`](scripts/serve-out.mjs) — 40 lines, no
dependencies. Point any static host (Netlify, Vercel, S3, nginx, a USB stick) at the
`out/` folder and it works identically.

---

## 3. Check that nothing is broken

```bash
npm run verify
```

That runs, in order:

| Step | What it proves |
| --- | --- |
| `npm run check` | 44 content-gate checks: no duplicate ids, no dangling prerequisites, no repeated options, answer positions not skewed, every one of the 549 chapter×stage cells can fill a 24-question paper, no vague quantity claims in shipped copy |
| `npm test` | 31 assertions: seed reproducibility, the keyed option really is the computed answer, the worked solution states the marked value, odd-one-out and assertion–reason integrity, URL clamping, planner budgets, tutor behaviour |
| `tsc --noEmit` | zero type errors |
| `npm run lint` | zero lint errors and zero warnings |
| `npm run build` | all 177 pages prerender |

---

## 4. Where things live

| Path | What it is |
| --- | --- |
| [`src/data/curriculum/`](src/data/curriculum) | the 61 chapters: ideas, formulas with conditions, pitfalls, tricks, history, prerequisites |
| [`src/data/questions/`](src/data/questions) | the question bank: 13,525 curated MCQs and 163 numeric generators |
| [`src/lib/questions.ts`](src/lib/questions.ts) | the engine that builds a deterministic paper from `chapter`, `stage`, `n`, `seed` |
| [`src/lib/state.ts`](src/lib/state.ts) | the learner model (XP, streaks, spaced repetition) — all in `localStorage` |
| [`scripts/check-content.mjs`](scripts/check-content.mjs) | the content gate |
| [`scripts/test.mjs`](scripts/test.mjs) | the test suite |
| [`next.config.ts`](next.config.ts) | static-export configuration |

## 5. Changing the URL later

No domain is needed. When you do get one, set one environment variable and rebuild —
nothing else changes:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example NEXT_PUBLIC_BASE_PATH= npm run build
```

- `NEXT_PUBLIC_BASE_PATH` — empty for a domain root, `/<repo-name>` for `github.io` hosting.
- `NEXT_PUBLIC_SITE_URL` — used for canonical links, the sitemap, robots.txt and social cards.

## 6. What it does not have

Stated plainly, because it matters:

- **No backend.** Progress, notes and enrolment live in the browser's `localStorage`.
  Clearing site data clears progress. `/fpm/enroll` is a demo and takes no payment.
- **No accounts.** There is nothing to sign into and nothing to sync between devices.
- **Most curated items are bank-generated** (13,236 of 13,525); 289 are hand-written and
  those always rank first in a set.
- **Video tracks for the five advanced chapters are thin** — one or two verified
  lectures each rather than the usual four.
