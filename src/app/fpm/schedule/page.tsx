import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { FPM_PHASES } from "@/data/fpm";
import { CHAPTERS } from "@/data/curriculum";
import { Chip, SectionLabel, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";
import { weekNumber, getHomework } from "@/data/homework";
import { dayKey } from "@/lib/cn";
import { SchedulePanel } from "@/components/fpm/SchedulePanel";

export const metadata: Metadata = {
  title: "FPM Timetable",
  description: "The FPM daily rhythm and 96-week plan — timetable details are private to enrolled batches.",
  robots: { index: false },
};

export default function SchedulePage() {
  const week = weekNumber(new Date());
  const hw = getHomework(dayKey(new Date()));

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/fpm" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> FPM Classes
      </Link>
      <SectionLabel className="mt-6">Timetable</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        The rhythm that makes the rank.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        A day template, a week pattern and a 96-week plan. You always know exactly what today requires — that is
        the entire value of a programme. Session times stay inside the batch.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Chip tone="plasma">Week {week} of 96</Chip>
        <Chip tone="gluon">{hw.theme}</Chip>
        <Chip tone="neutral">
          <Lock className="mr-1 inline h-2.5 w-2.5" /> members only
        </Chip>
        <Link href="/fpm/homework" className="text-[11.5px] text-plasma-300 hover:text-plasma-200">
          Homework is open to everyone →
        </Link>
      </div>

      <div className="mt-9">
        <SchedulePanel />
      </div>

      {/* 96-week plan — curriculum order is public; clock times are not */}
      <div className="mt-14">
        <SectionLabel>96-week plan</SectionLabel>
        <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-white">The full two years, week by week</h2>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink-400">
          Chapters follow the knowledge tree order. Weeks 73–84 integrate JEE Advanced; 85–96 are olympiad and
          advanced physics. This syllabus sequence is public; your batch&apos;s daily clock is not.
        </p>

        <div className="mt-7 space-y-4">
          {FPM_PHASES.map((p) => {
            const chs = CHAPTERS.filter((c) => c.fpmWeek && c.fpmWeek >= p.from && c.fpmWeek <= p.to);
            const current = week >= p.from && week <= p.to;
            return (
              <div key={p.name} className={cn("rounded-2xl border p-5", current ? "border-plasma-400/30 bg-plasma-500/[0.05]" : "border-white/[0.07] bg-white/[0.02]")}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={cn("font-mono text-[11px]", TONE_TEXT[p.hue as "plasma"])}>WEEK {p.from}–{p.to}</span>
                  <h3 className="text-[13.5px] font-medium text-white">{p.name}</h3>
                  {current && <Chip tone="plasma">you are here</Chip>}
                  <span className="ml-auto text-[10.5px] text-ink-500">{chs.length} chapters</span>
                </div>
                <div className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                  {chs.map((c) => (
                    <Link key={c.id} href={`/learn/${c.id}`} className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 transition-colors hover:border-white/20">
                      <span className="truncate text-[11px] text-ink-200">{c.title}</span>
                      <span className="shrink-0 font-mono text-[9.5px] text-ink-600">w{c.fpmWeek}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
