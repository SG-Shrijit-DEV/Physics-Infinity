import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, Check, X, BookOpen, Calculator, Trophy, Compass, FlaskConical, Atom, Sigma,
  Clock, Users, CalendarDays, GraduationCap, Sparkles, ChevronRight,
} from "lucide-react";
import { CLASSROOMS, DAILY_RHYTHM, WEEK_PATTERN, FPM_PHASES, TOTAL_SEATS } from "@/data/fpm";
import { CHAPTERS } from "@/data/curriculum";
import { BatchGate } from "@/components/fpm/BatchGate";
import { Chip, SectionLabel, Card, TONE_TEXT, Divider } from "@/components/ui/Primitives";
import { Btn, BtnLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "FPM Classes",
  description: "FPM Classes — a structured mentored physics programme: seven classrooms, a daily timetable, homework every day, weekly tests and a two-year plan from Class 10 to IPhO.",
};

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, Calculator, Trophy, Compass, FlaskConical, Atom, Sigma,
};

const KIND_STYLE: Record<string, { tone: string; label: string }> = {
  lecture: { tone: "text-plasma-300", label: "Lecture" },
  practice: { tone: "text-photon-300", label: "Practice" },
  doubt: { tone: "text-quark-300", label: "Doubt" },
  test: { tone: "text-tachyon-400", label: "Test" },
  lab: { tone: "text-gluon-300", label: "Lab" },
  review: { tone: "text-ink-200", label: "Review" },
};

export default function FpmPage() {
  const weekChapters = (week: number) =>
    CHAPTERS.filter((c) => c.fpmWeek !== undefined && c.fpmWeek >= week && c.fpmWeek < week + 4);

  return (
    <div className="pb-10">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="solid">FPM Classes</Chip>
                <Chip tone="plasma">2-year programme</Chip>
                <Chip tone="neutral">{TOTAL_SEATS} seats</Chip>
              </div>
              <h1 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)] text-white">
                A real class, <span className="text-aurora">without the timetable trap.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-ink-300">
                FPM is the structured track for students who want a programme rather than a library. Daily
                classes, homework every single day, weekly tests, a personal doubt window and a revision queue
                that keeps everything you learnt from leaking away.
              </p>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-400">
                Lectures are curated video, so you are never blocked by a live slot. Classes are for
                consolidation, problem discussion and doubt-clearing — the part that actually needs a room.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BtnLink href="/fpm/enroll" size="lg">Join FPM Classes <ArrowRight className="h-4 w-4" /></BtnLink>
                <BtnLink href="/fpm/schedule" size="lg" variant="outline">See the daily rhythm</BtnLink>
              </div>
              <p className="mt-4 text-[11.5px] text-ink-500">
                Everything outside FPM is free — you never need the programme to use this platform.
              </p>
            </div>

            <div className="relative rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Today in FPM</span>
                <span className="font-mono text-[10.5px] text-plasma-300">week 1 · foundations</span>
              </div>
              <div className="mt-4 space-y-1.5">
                {DAILY_RHYTHM.slice(0, 6).map((s, i) => (
                  <div key={s.title} className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.025] px-3 py-2">
                    <span className="w-6 shrink-0 font-mono text-[10px] text-ink-600 tabular">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1 truncate text-[12px] text-ink-100">{s.title}</span>
                    <span className="shrink-0 font-mono text-[9.5px] text-ink-600">{s.duration}</span>
                    <span className={cn("shrink-0 text-[10px]", KIND_STYLE[s.kind].tone)}>{KIND_STYLE[s.kind].label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-plasma-400/20 bg-plasma-500/[0.07] px-3 py-2">
                <span className="text-[11px] text-plasma-200">Homework is published every morning, batch by batch</span>
                <Link href="/fpm/homework" className="text-[10.5px] text-plasma-300 hover:text-white">Open →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What FPM is / is not ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-7">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gluon-400" />
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">What FPM gives you</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {[
                "A fixed daily rhythm — morning problem, lecture, practice set, class, doubt window, revision",
                "Homework assigned and auto-graded every day, with solutions after submission",
                "Weekly tests in the exact format of your target exam",
                "A personal error log that becomes your revision syllabus",
                "Batch-paced syllabus so you are never guessing what to study next",
                "Progress reports with JEE Main, JEE Advanced and olympiad readiness estimates",
              ].map((t) => (
                <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-200">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gluon-400" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-7">
            <div className="flex items-center gap-2">
              <X className="h-4 w-4 text-ink-400" />
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">What it is not</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {[
                "Not a live-lecture service — there is no session you can miss",
                "Not a paywall on the material — all theory and practice stays free",
                "Not a class-based syllabus — every batch is built from the same knowledge tree",
                "Not a shortcut — the programme increases your workload, it does not reduce it",
                "Not recorded lectures only — the classes are for problems and doubts, not for first exposure",
                "Not a rank guarantee — it is a structure, and structure is what ranks are made from",
              ].map((t) => (
                <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-300">
                  <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-500" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ── Classrooms ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Seven classrooms</SectionLabel>
            <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
              Pick the batch that matches your target, not your age.
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-ink-300">
              Each classroom is a different combination of pace, depth and assessment. You can move between them
              if your target changes — the underlying chapters are the same.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSROOMS.map((c) => {
            const Icon = ICONS[c.icon] ?? BookOpen;
            return (
              <Link key={c.slug} href={`/fpm/classrooms/${c.slug}`} className="group">
                <Card hover className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between">
                    <span className={cn("grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04]", TONE_TEXT[c.hue])}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10.5px] text-ink-500">{c.duration}</span>
                  </div>
                  <h3 className="display mt-5 text-xl text-white">{c.name}</h3>
                  <p className="mt-1 text-[11px] text-ink-400">{c.forWhom}</p>
                  <p className="mt-3 flex-1 line-clamp-3 text-[12.5px] leading-relaxed text-ink-400">{c.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <Chip tone="neutral">{c.chapterIds.length} chapters</Chip>
                    <Chip tone="neutral">{c.weeklyHours}h / week</Chip>
                    <Chip tone="neutral">{c.seats} seats</Chip>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className={cn("text-[11px]", TONE_TEXT[c.hue])}>{c.target}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-500 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Daily rhythm ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.01]">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="border-b border-white/[0.07] p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <SectionLabel>The daily rhythm</SectionLabel>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] text-white">
                The programme is a day, repeated well.
              </h2>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink-300">
                Nothing here is exotic. The difference between a top-1000 rank and a top-100 rank is almost never
                a secret technique — it is the number of days on which a student did the boring parts properly.
              </p>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                The order is fixed and public. The clock times belong to your batch and are released when you join.
              </p>
              <div className="mt-6 space-y-2">
                {[
                  ["Morning problem", "before anything else"],
                  ["Active lecture", "pause, predict, then verify"],
                  ["Timed practice", "no solutions until the end"],
                  ["Error log", "every single night"],
                ].map(([t, d]) => (
                  <div key={t} className="flex items-baseline gap-2 text-[12px]">
                    <span className="text-ink-100">{t}</span>
                    <span className="text-ink-500">— {d}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="space-y-1.5">
                {DAILY_RHYTHM.map((s, i) => (
                  <div key={s.title} className="group rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/15">
                    <div className="flex items-center gap-3">
                      <span className="w-6 shrink-0 font-mono text-[11px] text-ink-500 tabular">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-[12.5px] font-medium text-ink-100">{s.title}</span>
                      <span className={cn("text-[10px]", KIND_STYLE[s.kind].tone)}>{KIND_STYLE[s.kind].label}</span>
                      <span className="w-14 shrink-0 text-right font-mono text-[10px] text-ink-500">{s.duration}</span>
                    </div>
                    <p className="mt-1 pl-9 text-[11px] leading-relaxed text-ink-500">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Week pattern ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <SectionLabel>The week</SectionLabel>
        <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
          Every week ends the same way: with evidence.
        </h2>
        <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {WEEK_PATTERN.map((d) => (
            <Card key={d.day} className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-white">{d.day}</span>
                <span
                  className={cn(
                    "text-[9.5px] uppercase tracking-wider",
                    d.kind === "test" ? "text-tachyon-400" : d.kind === "review" ? "text-gluon-300" : d.kind === "lecture" ? "text-plasma-300" : "text-photon-300",
                  )}
                >
                  {d.kind}
                </span>
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">{d.focus}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── 2-year plan ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <SectionLabel>The two-year plan</SectionLabel>
        <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
          96 weeks, from measurement to relativity.
        </h2>
        <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-ink-300">
          The 2-year FPM programme runs one chapter at a time through the whole tree. Weeks 85–96 are reserved for
          olympiad physics and JEE Advanced integration — the material that separates a good rank from a great one.
        </p>

        <div className="mt-9 space-y-3">
          {FPM_PHASES.map((p) => (
            <div key={p.name} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className={cn("font-mono text-[11px]", TONE_TEXT[p.hue as "plasma"])}>
                  WEEK {p.from}–{p.to}
                </span>
                <h3 className="text-[13.5px] font-medium text-white">{p.name}</h3>
                <span className="ml-auto text-[10.5px] text-ink-500">
                  {CHAPTERS.filter((c) => c.fpmWeek && c.fpmWeek >= p.from && c.fpmWeek <= p.to).length} chapters
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CHAPTERS.filter((c) => c.fpmWeek && c.fpmWeek >= p.from && c.fpmWeek <= p.to)
                  .slice(0, 12)
                  .map((c) => (
                    <Link key={c.id} href={`/learn/${c.id}`} className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 text-[10.5px] text-ink-300 hover:border-white/20 hover:text-white">
                      {c.title}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-[11px] text-ink-500">
          First four-chapter block of week {FPM_PHASES[0].from}:{" "}
          {weekChapters(FPM_PHASES[0].from).slice(0, 4).map((c) => c.title).join(" · ")}
        </div>
      </section>

      {/* ── Batch timings (members only) ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <SectionLabel>Class timetable</SectionLabel>
        <h2 className="display mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">When each batch meets</h2>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink-400">
          Seven batches, each on a fixed weekly rhythm. Exact clock times are released inside your classroom after
          enrollment — not published here, and not reposted anywhere else.
        </p>
        <div className="mt-7">
          <BatchGate />
        </div>
        <div className="mt-4 flex items-center gap-2 text-[11px] text-ink-500">
          <Clock className="h-3 w-3" /> Every session is a recorded-in-advance video track plus a live discussion
          slot. Nothing is lost if you miss a day.
        </div>
      </section>

      {/* ── Outcomes ── */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, k: "Cohort size", v: `${TOTAL_SEATS} across 7 batches`, d: "Small enough that doubt windows stay real conversations." },
            { icon: CalendarDays, k: "Homework", v: "365 assignments / year", d: "Published daily, auto-graded, with solutions unlocked after submission." },
            { icon: GraduationCap, k: "Assessment", v: "Weekly + monthly", d: "Exam-format papers with rank comparison inside your batch." },
            { icon: Sparkles, k: "Everything included", v: "All chapters, all stages", d: "Practice engine, simulations, formula universe, library and dashboard." },
          ].map(({ icon: Icon, k, v, d }) => (
            <Card key={k} className="p-5">
              <Icon className="h-4 w-4 text-ink-300" />
              <div className="mt-4 text-[10.5px] uppercase tracking-wider text-ink-500">{k}</div>
              <div className="mt-1 text-[14px] font-medium text-white">{v}</div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">{d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="mx-auto max-w-[900px] px-4 py-16 sm:px-6">
        <SectionLabel>Questions</SectionLabel>
        <h2 className="display mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] text-white">Before you join</h2>
        <div className="mt-8 space-y-2">
          {[
            ["Do I have to join FPM to use the platform?", "No. Every chapter, every practice set, every simulation and the entire library are free and always will be. FPM adds structure, assessment and human feedback — not content."],
            ["Why are lectures video instead of live?", "A live slot is a scheduling constraint, not a teaching method. Curated video means you can pause, rewind and watch at the right level for you, and the class time is spent on problems and doubts where a teacher actually adds value."],
            ["Can I switch classrooms?", "Yes. Your progress is stored on the knowledge tree, not on a batch, so moving from JEE Main to JEE Advanced or from NSEP to INPhO keeps everything you have done."],
            ["How much time does it need per day?", "The full rhythm is about 5–6 hours on a class day, which is what serious JEE and olympiad preparation genuinely requires. The self-paced path has no such demand."],
            ["What if I am already in Class 12?", "Join the JEE Main or JEE Advanced classroom and follow the compressed two-year plan. Your existing chapters will show as partially complete, and the dashboard will tell you what to fill first."],
            ["Is there any rank guarantee?", "No, and any programme that promises one is selling you something. What FPM guarantees is a structure, an assessment loop and an error log — the things that reliably produce ranks."],
          ].map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-[13.5px] font-medium text-ink-100">
                {q}
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-500 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-400">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-[1400px] px-4 pb-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(900px_400px_at_50%_0%,rgba(91,141,255,0.2),transparent_65%)] px-6 py-16 text-center">
          <div className="absolute inset-0 grid-bg opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
          <div className="relative">
            <Chip tone="plasma">Admissions open</Chip>
            <h2 className="display mx-auto mt-6 max-w-2xl text-[clamp(1.9rem,4.2vw,3.2rem)] text-white">
              Join the batch that matches your target.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-ink-300">
              Pick a classroom, complete the diagnostic, and your first week of homework is ready immediately.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <BtnLink href="/fpm/enroll" size="lg">Choose your classroom <ArrowRight className="h-4 w-4" /></BtnLink>
              <BtnLink href="/fpm/homework" size="lg" variant="outline">See today&apos;s homework</BtnLink>
            </div>
          </div>
        </div>
      </section>

      <Divider className="mx-auto max-w-[1400px]" />
    </div>
  );
}
