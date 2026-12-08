import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, Compass, Orbit, Waves, Flame, Zap, Magnet, Aperture, Atom, Sigma, FlaskConical,
  BookOpen, GraduationCap, Layers, Calculator, Trophy, Radio, CalendarRange, Swords, type LucideIcon,
} from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Chip, SectionLabel, Stat, Card, Divider } from "@/components/ui/Primitives";
import { BtnLink } from "@/components/ui/Button";
import { DOMAINS, CHAPTERS, TOTAL_CHAPTERS, TOTAL_FORMULAS, chaptersByDomain } from "@/data/curriculum";
import { totalQuestionCapacity } from "@/lib/questions";
import { STAGES } from "@/data/questions/stages";
import { SIMS } from "@/data/sims";
import { BOOKS } from "@/data/library";
import { TOTAL_SEATS, CLASSROOMS } from "@/data/fpm";
import { TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  Compass, Orbit, Waves, Flame, Zap, Magnet, Aperture, Atom, Sigma, FlaskConical,
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── The problem we solve ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionLabel>The philosophy</SectionLabel>
            <h2 className="display mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Physics was never divided into classes. Only our teaching was.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              A chapter is not a Class 11 chapter or a JEE chapter or an olympiad chapter. It is one body of
              physics, with a foundation and a summit. We organise everything the way a physicist actually
              learns: one concept, pushed as far as you can take it.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-400">
              Class level is a <span className="text-ink-100">tag</span>, not a wall. Every chapter carries the
              same twelve-stage ladder — from intuition to a challenge arena with a leaderboard.
            </p>
            <div className="mt-8">
              <BtnLink href="/learn" variant="outline">
                Explore the tree <ArrowRight className="h-3.5 w-3.5" />
              </BtnLink>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Chapter-based, not class-based", "One knowledge tree from measurement to quantum field theory, with prerequisites shown as a graph."],
              ["Twelve stages, every chapter", "Intuition → lectures → notes → four difficulty tiers → exam archive → JEE Adv → olympiad → arena."],
              ["Calculus from day one, optionally", "Every concept taught five ways: no-calculus, algebraic, calculus, olympiad and engineering."],
              ["Practice that adapts", `${totalQuestionCapacity().toLocaleString("en")}+ graded problems with exact numeric answers, plus a curated conceptual bank.`],
              ["A real library", "Every free, legally available physics book and past paper, indexed by chapter and level."],
              ["Simulations you can touch", "Ten interactive labs where changing a slider changes the physics in real time."],
            ].map(([t, d], i) => (
              <Card key={t} hover className="p-5">
                <div className="mb-3 font-mono text-[10.5px] text-ink-500">0{i + 1}</div>
                <h3 className="text-[14px] font-medium leading-snug text-white">{t}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-400">{d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Domains ── */}
      <section className="relative mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>The knowledge tree</SectionLabel>
            <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Ten domains. {TOTAL_CHAPTERS} chapters. {TOTAL_FORMULAS} formulas.
            </h2>
          </div>
          <BtnLink href="/learn" variant="ghost" size="sm">
            All chapters <ArrowRight className="h-3.5 w-3.5" />
          </BtnLink>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {DOMAINS.map((d) => {
            const Icon = DOMAIN_ICONS[d.icon] ?? Compass;
            const count = chaptersByDomain(d.id).length;
            return (
              <Link
                key={d.id}
                href={`/learn?domain=${d.id}`}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 lg:col-span-1"
              >
                <div className={cn("mb-4 grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04]", TONE_TEXT[d.hue])}>
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-[13.5px] font-medium text-white">{d.title}</h3>
                <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-relaxed text-ink-400">{d.blurb}</p>
                <div className="mt-4 flex items-center justify-between text-[10.5px] text-ink-500">
                  <span>{count} chapters</span>
                  <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Stage ladder ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.05] to-white/[0.01]">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionLabel>The learning ladder</SectionLabel>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)] text-white">
                Every chapter is climbed the same way.
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-300">
                Do not move to the next chapter until the ladder is complete. The structure removes the single
                most common failure: reading a chapter and never testing whether you actually own it.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  ["Completeness", "12 stages, no gaps between reading and exam-level practice."],
                  ["Progression", "Difficulty rises in steps you can feel, not random jumps."],
                  ["Feedback", "Every question has a worked solution and a concept tag."],
                ].map(([t, d]) => (
                  <div key={t} className="flex gap-3">
                    <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-plasma-400 shadow-[0_0_10px_2px_rgba(91,141,255,0.7)]" />
                    <div>
                      <div className="text-[13px] font-medium text-white">{t}</div>
                      <div className="text-[12.5px] text-ink-400">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {STAGES.map((s) => (
                <div
                  key={s.n}
                  className="group flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.022] px-3.5 py-3 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                >
                  <span className={cn("mt-0.5 font-mono text-[10.5px] tabular", TONE_TEXT[s.hue])}>
                    {String(s.n).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-medium text-ink-100">{s.name}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-ink-500">{s.count}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FPM ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-white/[0.07] bg-[radial-gradient(1200px_400px_at_20%_0%,rgba(51,102,255,0.14),transparent_60%)] p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="solid">FPM Classes</Chip>
              <Chip tone="plasma">2-year programme</Chip>
              <Chip tone="gluon">{TOTAL_SEATS} seats / cohort</Chip>
            </div>
            <h2 className="display mt-6 text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              A structured class, if you want one.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
              Everything on this platform is free and self-paced. FPM is the optional mentored track: a daily
              schedule, seven classrooms, graded homework every day, weekly tests and a personal revision plan.
              Live lectures are replaced by curated video, so nothing depends on a timetable you cannot attend.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                ["Daily classes", "One lecture-track per day, assigned by your batch"],
                ["Homework every day", "Auto-graded, with solutions unlocked after submission"],
                ["Seven classrooms", "10th · JEE Main · JEE Adv · NSEP · INPhO · APhO · Calculus"],
                ["Everything included", "Theory, videos, problems, simulations, library"],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <div className="text-[12.5px] font-medium text-white">{t}</div>
                  <div className="mt-1 text-[11.5px] leading-snug text-ink-400">{d}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <BtnLink href="/fpm">Open FPM Classes <ArrowRight className="h-4 w-4" /></BtnLink>
              <BtnLink href="/fpm/schedule" variant="outline">See the timetable</BtnLink>
            </div>
          </div>

          <div className="space-y-2">
            {CLASSROOMS.slice(0, 7).map((c) => (
              <Link
                key={c.slug}
                href={`/fpm/classrooms/${c.slug}`}
                className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3 transition-all hover:border-white/18 hover:bg-white/[0.05]"
              >
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04]", TONE_TEXT[c.hue])}>
                  {(() => {
                    const I = c.icon as keyof typeof ICONS;
                    const C = ICONS[I] ?? BookOpen;
                    return <C className="h-3.5 w-3.5" />;
                  })()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-medium text-white">{c.name}</div>
                  <div className="truncate text-[11px] text-ink-400">{c.forWhom}</div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-ink-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 border-y border-white/[0.07] py-12 sm:grid-cols-4">
          <Stat value={TOTAL_CHAPTERS} label="Concept chapters" sub="with full theory, formulas and traps" />
          <Stat value="4,800+" label="Practice problems" sub="curated + procedurally generated" />
          <Stat value={SIMS.length} label="Interactive labs" sub="real-time canvas physics" />
          <Stat value={BOOKS.length} label="Free books & papers" sub="legally available online" />
        </div>
      </section>

      {/* ── Practice & sims CTA ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <Link href="/practice" className="group relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-plasma-600/15 via-transparent to-transparent p-7 transition-all hover:border-plasma-400/30">
            <Calculator className="h-6 w-6 text-plasma-300" />
            <h3 className="display mt-6 text-2xl text-white">Practice engine</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-400">
              Build a set by chapter, stage and exam. Every numerical answer is computed, never guessed.
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] text-plasma-300">
              Start solving <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/simulations" className="group relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-gluon-500/12 via-transparent to-transparent p-7 transition-all hover:border-gluon-400/30">
            <Radio className="h-6 w-6 text-gluon-300" />
            <h3 className="display mt-6 text-2xl text-white">Simulations</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-400">
              Ten interactive benches: projectiles, oscillators, interference, orbits, fields, lenses, light clocks.
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] text-gluon-300">
              Open the lab <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/library" className="group relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-photon-500/12 via-transparent to-transparent p-7 transition-all hover:border-photon-400/30">
            <BookOpen className="h-6 w-6 text-photon-300" />
            <h3 className="display mt-6 text-2xl text-white">Free library</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-400">
              NCERT, JEE and olympiad past papers, Feynman lectures, MIT OCW, Irodov, Pathfinder and more.
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] text-photon-300">
              Browse {BOOKS.length} books <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* ── Feature grid ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <SectionLabel>Built for depth</SectionLabel>
        <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
          Not a video site with a paywall. A complete system.
        </h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Layers, t: "Prerequisite graph", href: "/graph", d: "See exactly what a chapter needs before you open it — and what it unlocks afterwards." },
            { icon: GraduationCap, t: "Exam readiness", href: "/dashboard", d: "Live readiness estimates for JEE Main, JEE Advanced and olympiad, from your actual accuracy." },
            { icon: Trophy, t: "XP, ranks and streaks", href: "/dashboard/achievements", d: "Eight ranks from Apprentice to Laureate, badges per concept, and daily streaks." },
            { icon: Calculator, t: "Formula universe", href: "/formulas", d: `All ${TOTAL_FORMULAS} formulas searchable, each linked to its chapter, derivation and questions.` },
            { icon: BookOpen, t: "Mistake notebook", href: "/dashboard/mistakes", d: "Every wrong answer is logged by concept and scheduled for spaced revision." },
            { icon: Sigma, t: "Calculus ladder", href: "/learn", d: "Every chapter written at five levels — intuition, no calculus, calculus, olympiad and engineering — so you never read above your head." },
            { icon: Compass, t: "Socratic AI tutor", href: "/tutor", d: "A hints-only coach with voice input, spoken replies, a whiteboard and step-by-step derivation walkthroughs. It never gives the answer." },
            { icon: CalendarRange, t: "Study planner", href: "/planner", d: "6-month, 1-year and 2-year plans built from your real available hours — with an honest capacity check that says when it does not fit." },
            { icon: Orbit, t: "Seven roadmaps", href: "/roadmaps", d: "Boards, JEE Main, JEE Advanced, NSEP, INPhO, IPhO and engineering physics, each with milestones and chapter ordering." },
            { icon: Swords, t: "Challenge arena", href: "/arena", d: "Stage 12 problems, a weekly XP league and a global leaderboard with promotion and relegation." },
          ].map(({ icon: Icon, t, d, href }) => (
            <Link key={t} href={href} className="group">
              <Card hover className="card-sheen h-full p-6">
                <Icon className="h-5 w-5 text-ink-300 transition-colors group-hover:text-plasma-300" />
                <h3 className="mt-5 flex items-center gap-1.5 text-[14px] font-medium text-white">
                  {t}
                  <ArrowRight className="h-3 w-3 text-ink-600 transition-transform group-hover:translate-x-0.5 group-hover:text-plasma-300" />
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-400">{d}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(900px_400px_at_50%_0%,rgba(91,141,255,0.22),transparent_65%)] px-6 py-20 text-center">
          <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
          <div className="relative">
            <Chip tone="plasma">{CHAPTERS.length} chapters waiting</Chip>
            <h2 className="display mx-auto mt-6 max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)] text-white">
              Begin where you are. Keep going until the physics runs out.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
              No sign-up wall, no paid chapter. Pick a chapter, open stage 1, and start the ladder.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <BtnLink href="/learn" size="lg">Open the knowledge tree <ArrowRight className="h-4 w-4" /></BtnLink>
              <BtnLink href="/roadmaps" size="lg" variant="outline">Choose a roadmap</BtnLink>
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] text-ink-500">
              {["No paywall on theory", "Works offline after first load", "Progress saved locally", "Free books only"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-gluon-400" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider className="mx-auto max-w-[1400px]" />
    </>
  );
}

const ICONS = { BookOpen, GraduationCap, Calculator, Trophy, Sigma, Atom, Aperture, FlaskConical, Compass, Orbit, Waves, Flame, Zap, Magnet };
