import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, Target, Trophy, BookOpen, Calculator, ExternalLink, Ruler } from "lucide-react";
import { SectionLabel, Card, Chip, TONE_TEXT, Stat } from "@/components/ui/Primitives";
import { CHAPTERS } from "@/data/curriculum";
import { BOOKS } from "@/data/library";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Olympiad Lab",
  description: "The olympiad path: NSEP → INPhO → APhO → IPhO, with experimental physics, error budgets and research-style problems.",
};

const STAGES = [
  {
    name: "NSEP",
    full: "National Standard Examination in Physics",
    when: "November, Class 9–12",
    format: "~80 MCQ questions in 2 hours",
    skill: "Breadth, intuition, estimation and speed",
    chapters: ["units-dimensions", "error-analysis", "kinematics-1d", "newtons-laws", "work-energy-power", "electrostatics", "current-electricity", "ray-optics"],
    href: "/fpm/classrooms/nsep",
  },
  {
    name: "INPhO",
    full: "Indian National Physics Olympiad",
    when: "January–February, NSEP qualifiers",
    format: "5–6 long-form problems + an experimental section",
    skill: "Structured multi-part solutions and real error analysis",
    chapters: ["rotation", "gravitation", "shm", "waves", "thermodynamics", "emi", "wave-optics", "relativity"],
    href: "/fpm/classrooms/inpho",
  },
  {
    name: "APhO",
    full: "Asian Physics Olympiad",
    when: "May, camp selectees",
    format: "5-hour theory paper + 5-hour experiment",
    skill: "International-level theory and independent experimental design",
    chapters: ["lagrangian-mechanics", "advanced-electrodynamics", "advanced-thermodynamics", "quantum-intro", "mathematical-physics"],
    href: "/fpm/classrooms/apho",
  },
  {
    name: "IPhO",
    full: "International Physics Olympiad",
    when: "July, national teams",
    format: "Theory + experiment, 5 hours each",
    skill: "Breadth, precision and writing that a jury rewards",
    chapters: ["tensor-basics", "olympiad-lab-experiments", "problem-solving-masterclass", "mathematical-physics"],
    href: "/fpm/classrooms/apho",
  },
];

const EXPERIMENTS = [
  { title: "Simple pendulum — measure g", aim: "Extract g from a T² vs L plot and build a full error budget.", kit: "string, bob, stopwatch, metre scale", skill: "linearisation, timing error, dominant-term analysis" },
  { title: "Metre bridge — unknown resistance", aim: "Find an unknown resistance and the bridge wire's resistivity.", kit: "metre bridge, galvanometer, resistance box", skill: "null measurement, systematic error" },
  { title: "Vernier & screw gauge calibration", aim: "Measure a wire's diameter and compute its volume with uncertainty.", kit: "vernier calliper, screw gauge, wire", skill: "least count, zero error, propagation" },
  { title: "Specific heat by calorimetry", aim: "Determine the specific heat of a metal with a heat-loss correction.", kit: "calorimeter, thermometer, heater", skill: "heat-loss correction, uncertainty in ΔT" },
  { title: "Resistivity of a wire", aim: "Plot V–I and extract resistivity including the contact-resistance offset.", kit: "battery, ammeter, voltmeter, wire", skill: "linear fit, intercept interpretation" },
  { title: "Focal length of a lens (two ways)", aim: "Compare u–v and displacement methods for f and discuss which is better.", kit: "convex lens, optical bench, screen", skill: "method comparison, precision" },
  { title: "Speed of sound by resonance", aim: "Use resonance tube end corrections to find the true antinode position.", kit: "resonance tube, tuning forks", skill: "end-correction analysis" },
  { title: "Young's modulus by elongation", aim: "Measure Y with a travelling microscope and full uncertainty.", kit: "wire, weights, micrometer", skill: "small-measurement precision" },
];

export default function OlympiadPage() {
  const olympiadChapters = CHAPTERS.filter((c) => c.exams.includes("nsep") || c.exams.includes("inpho") || c.exams.includes("ipho"));
  const arenaStage = 11;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Olympiad lab</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        The part of olympiad training nobody teaches.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Indian students routinely lose 30–40% of INPhO marks in the experimental section because the discipline is
        never taught. Error budgets, least-squares fitting, end corrections and honest reporting are learnable
        skills — and they are worth more than one extra hard problem.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-6 border-y border-white/[0.07] py-8 sm:grid-cols-4">
        <Stat value={olympiadChapters.length} label="Olympiad-tagged chapters" sub="NSEP through IPhO" />
        <Stat value={EXPERIMENTS.length} label="Core experiments" sub="with full error budgets" />
        <Stat value="5" label="Past-paper archives" sub="NSEP, INPhO, APhO, IPhO, JEE" />
        <Stat value="12" label="Ladder stages" sub="ending in the challenge arena" />
      </div>

      {/* pathway */}
      <section className="mt-14">
        <SectionLabel>The pathway</SectionLabel>
        <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">Four filters, one trajectory</h2>
        <div className="mt-7 grid gap-3 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <Card key={s.name} className="flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="display text-2xl text-white">{s.name}</span>
                <span className="font-mono text-[10px] text-ink-600">0{i + 1}</span>
              </div>
              <div className="mt-1 text-[10.5px] text-ink-500">{s.full}</div>
              <div className="mt-4 space-y-2 text-[11px]">
                <div>
                  <span className="text-ink-500">When · </span>
                  <span className="text-ink-300">{s.when}</span>
                </div>
                <div>
                  <span className="text-ink-500">Format · </span>
                  <span className="text-ink-300">{s.format}</span>
                </div>
                <div>
                  <span className="text-ink-500">Tests · </span>
                  <span className="text-ink-300">{s.skill}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1">
                {s.chapters.slice(0, 4).map((id) => {
                  const ch = CHAPTERS.find((c) => c.id === id);
                  return ch ? (
                    <Link key={id} href={`/learn/${id}`} className="rounded border border-white/8 px-1.5 py-0.5 text-[9.5px] text-ink-400 hover:border-white/25 hover:text-ink-200">
                      {ch.title}
                    </Link>
                  ) : null;
                })}
              </div>
              <Link href={s.href} className="mt-auto pt-4">
                <span className="flex items-center justify-between text-[11px] text-plasma-300 hover:text-plasma-200">
                  Training batch <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* experiments */}
      <section className="mt-14">
        <SectionLabel>Experimental physics</SectionLabel>
        <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">Eight experiments you must be able to write up</h2>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink-400">
          For each one, the write-up matters more than the number: aim, apparatus, procedure, observations table,
          graph, calculation, error budget, sources of error and conclusion.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {EXPERIMENTS.map((e) => (
            <Card key={e.title} className="p-5">
              <div className="flex items-start gap-3">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-gluon-300" />
                <div>
                  <h3 className="text-[13px] font-medium text-white">{e.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-400">{e.aim}</p>
                  <div className="mt-2.5 space-y-1 text-[10.5px]">
                    <div className="flex gap-1.5"><Ruler className="h-2.5 w-2.5 shrink-0 text-ink-500" /><span className="text-ink-500">{e.kit}</span></div>
                    <div className="flex gap-1.5"><Target className="h-2.5 w-2.5 shrink-0 text-ink-500" /><span className="text-ink-400">{e.skill}</span></div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/learn/olympiad-lab-experiments" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[12.5px] font-semibold text-ink-950">
            Open the lab chapter <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/learn/error-analysis" className="inline-flex h-10 items-center rounded-full border border-white/12 px-5 text-[12.5px] text-ink-200 hover:border-white/25">
            Error analysis first
          </Link>
        </div>
      </section>

      {/* olympiad chapters */}
      <section className="mt-14">
        <SectionLabel>Olympiad-grade chapters</SectionLabel>
        <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">
          {olympiadChapters.length} chapters carry olympiad tags
        </h2>
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {olympiadChapters.map((c) => (
            <Link key={c.id} href={`/learn/${c.id}?stage=${arenaStage}`} className="group rounded-xl border border-white/[0.07] bg-white/[0.022] px-4 py-3 transition-colors hover:border-white/20">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[12px] text-ink-100">{c.title}</span>
                <ArrowRight className="h-3 w-3 shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5" />
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {c.exams.filter((e) => ["nsep", "inpho", "apho", "ipho"].includes(e)).map((e) => (
                  <span key={e} className={cn("text-[9.5px] uppercase tracking-wider", e === "ipho" || e === "apho" ? "text-tachyon-400" : "text-photon-400")}>
                    {e}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* problem sources */}
      <section className="mt-14">
        <SectionLabel>Problem archives</SectionLabel>
        <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">Where the real problems live</h2>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {BOOKS.filter((b) => b.level === "Olympiad" || b.tags.includes("olympiad")).map((b) => (
            <a key={b.id} href={b.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.022] px-4 py-3 transition-colors hover:border-white/20">
              <BookOpen className="h-4 w-4 shrink-0 text-ink-400" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] text-ink-100">{b.title}</div>
                <div className="truncate text-[10.5px] text-ink-500">{b.author} · {b.source}</div>
              </div>
              <ExternalLink className="h-3 w-3 shrink-0 text-ink-500" />
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-14 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Trophy, t: "Challenge arena", d: "Stage 12 problems with a ranked ladder", href: "/practice?chapter=problem-solving-masterclass" },
          { icon: Calculator, t: "Olympiad practice", d: "Stage 11 sets across every chapter", href: "/practice" },
          { icon: BookOpen, t: "Full library", d: "IPhO, APhO and NSEP archives", href: "/library" },
        ].map(({ icon: Icon, t, d, href }) => (
          <Link key={t} href={href}>
            <Card hover className="flex h-full items-center gap-3 p-4">
              <Icon className="h-4 w-4 shrink-0 text-ink-400" />
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-white">{t}</div>
                <div className="truncate text-[10.5px] text-ink-500">{d}</div>
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}

void TONE_TEXT;
void Chip;
