# Run Physics Infinity

Everything is in this repository. No database, no API key, no domain, no build server.

**The public link is** `https://sg-shrijit-dev.github.io/Physics-Infinity/`

It returns 404 today for exactly one reason: **GitHub Pages has never been switched on**
for this repository (`has_pages: false`). The site itself is built, committed and ready —
the files are in [`docs/`](docs) on `main`, and `docs/index.html` exists. Nothing is
missing; a hosting switch is off.

Pick **Option A** (one dropdown, no build minutes) or **Option B** (auto-rebuilds).
Either takes under a minute and needs no terminal.

---

## Option A — fastest, uses the files already in `docs/`

1. Repository → **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. **Branch:** `main`  **Folder:** `/docs`  → **Save**.
4. Wait ~30–60 seconds, reload the Pages settings page until it shows the URL.

Open: **https://sg-shrijit-dev.github.io/Physics-Infinity/**

The export in `docs/` was built with `basePath=/Physics-Infinity`, so every asset,
stylesheet and font resolves under that exact URL. Regenerate it any time with:

```bash
npm run export:docs
```

## Option B — auto-deploys on every push (needs one more switch)

1. **Settings → Pages → Source: GitHub Actions.**
2. Push to `main` (or run **Actions → Deploy to GitHub Pages → Run workflow**).

`.github/workflows/pages.yml` then type-checks, runs the content gate and the tests,
builds the export with the right base path, and publishes it. It also creates the Pages
site itself on the first run (`configure-pages` with `enablement: true`).

> If Pages is not publishing from Actions, that workflow now **skips with a notice**
> instead of failing, so `main` never shows a red X because of a hosting setting.

### Why I could not switch it on for you

Both routes to enabling Pages from here are blocked by design:

- `gh api -X POST .../pages` → **403 Resource not accessible by integration**
  (the API token here has no Pages administration scope)
- the Actions `GITHUB_TOKEN` → same 403 when it tries to create the site

So this one click is genuinely yours. Everything after it is automatic.

---

## Run it on your own machine

Requires **Node.js 22 or newer**.

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build, served by a dependency-free server:

```bash
npm install
npm run build    # static export → out/ (177 pages)
npm run serve    # http://localhost:3000
```

`scripts/serve-out.mjs` is 40 lines with no dependencies. Because the build is a plain
static export (`output: "export"`), **any** host works — Netlify, Vercel, S3, nginx, or
a USB stick pointed at `out/`.

## Prove nothing is broken

```bash
npm run verify
```

| Step | What it proves |
| --- | --- |
| `npm run check` | 44 content-gate checks: unique ids, no dangling prerequisites, no repeated options, answer positions not skewed, every one of the 549 chapter×stage cells fills a 24-question paper, no vague quantity claims in shipped copy |
| `npm test` | 31 assertions: seed reproducibility, the keyed option is the computed answer, the worked solution states the marked value, odd-one-out and assertion–reason integrity, URL clamping, planner budgets, tutor behaviour |
| `tsc --noEmit` | zero type errors |
| `npm run lint` | zero lint errors, zero warnings |
| `npm run build` | all 177 pages prerender |

## Where things live

| Path | What it is |
| --- | --- |
| [`docs/`](docs) | the prebuilt site that GitHub Pages serves (Option A) |
| [`src/data/curriculum/`](src/data/curriculum) | the 61 chapters: ideas, formulas with conditions, pitfalls, tricks, history, prerequisites |
| [`src/data/questions/`](src/data/questions) | the question bank: 13,525 curated MCQs and 163 numeric generators |
| [`src/lib/questions.ts`](src/lib/questions.ts) | the engine that turns `chapter`, `stage`, `n`, `seed` into a deterministic paper |
| [`src/lib/state.ts`](src/lib/state.ts) | the learner model (XP, streaks, spaced repetition) — all in `localStorage` |
| [`scripts/check-content.mjs`](scripts/check-content.mjs) | the content gate |
| [`scripts/test.mjs`](scripts/test.mjs) | the test suite |
| [`next.config.ts`](next.config.ts) | static-export configuration |

## Sharing links that work on a static host

Query state is read in the browser, so these are shareable and work on Pages:

```
/learn/atoms/?stage=9
/practice/run/?chapter=atoms&stage=8&n=24&seed=y&mode=timed&limit=20
```

The question engine is deterministic and fully local, so the device builds the paper —
no server call at all.

## Changing the URL later

No domain is needed. When you get one:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example NEXT_PUBLIC_BASE_PATH= npm run build
```

- `NEXT_PUBLIC_BASE_PATH` — empty at a domain root; `/Physics-Infinity` under `github.io`.
- `NEXT_PUBLIC_SITE_URL` — canonical links, sitemap, robots.txt and social cards.

## What it does not have

Stated plainly:

- **No backend.** Progress, notes and enrolment live in `localStorage`; clearing site
  data clears progress. `/fpm/enroll` is a demo and takes no payment.
- **No accounts**, so nothing syncs between devices.
- **Most curated items are bank-generated** (13,236 of 13,525); 289 are hand-written and
  those rank first in a set.
- **Thin video tracks** for the five advanced chapters: one or two verified lectures each.
