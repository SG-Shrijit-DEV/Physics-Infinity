import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardCheck, Clock, Target } from "lucide-react";
import { CLASSROOMS } from "@/data/fpm";
import { getHomework, weekNumber } from "@/data/homework";
import { dayKey } from "@/lib/cn";
import { chapter as getChapter } from "@/data/curriculum";
import { SectionLabel, Card, Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Weekly Tests",
  description: "This week's FPM test papers — exam-pattern, timed, with solutions unlocked after submission.",
};

export default function TestsPage() {
  const week = weekNumber(new Date());
  const hw = getHomework(dayKey());

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/fpm" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> FPM Classes
      </Link>
      <SectionLabel className="mt-6">Weekly tests</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.4rem)] text-white">
        A test is the only honest feedback.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Wednesday is a 45-minute topic test; Saturday is a 90-minute exam-pattern paper that closes itself when the clock runs out. Both run here in exam mode, with
        the solution set unlocked only after you submit. Week {week} papers are below.
      </p>

      <div className="mt-8 space-y-3">
        {CLASSROOMS.map((c) => {
          const chapters = c.chapterIds.map(getChapter).filter((x): x is NonNullable<typeof x> => Boolean(x));
          const pick = chapters.slice(0, 3);
          const ids = pick.map((x) => x.id).join(",");
          return (
            <Card key={c.slug} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className={cn("h-3.5 w-3.5", TONE_TEXT[c.hue])} />
                    <Link href={`/fpm/classrooms/${c.slug}`} className="text-[13px] font-medium text-white hover:underline">{c.name}</Link>
                    <Chip tone="neutral">week {week}</Chip>
                  </div>
                  <p className="mt-1.5 text-[11.5px] text-ink-400">
                    {pick.map((x) => x.title).join(" · ") || "Full syllabus"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/practice/run?chapters=${ids}&stage=8&n=15&mode=timed&limit=45&seed=test-w${week}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3.5 text-[11px] font-semibold text-ink-950"
                  >
                    <Clock className="h-3 w-3" /> Topic test · 45 min
                  </Link>
                  <Link
                    href={`/practice/run?chapters=${ids}&stage=10&n=20&mode=timed&limit=90&seed=full-w${week}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/12 px-3.5 text-[11px] text-ink-200 hover:border-white/25"
                  >
                    <Target className="h-3 w-3" /> Full paper · 90 min
                  </Link>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {c.assessment.map((a) => (
                  <span key={a} className="rounded-full border border-white/[0.06] px-2 py-0.5 text-[9.5px] text-ink-500">{a}</span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.015] px-5 py-4">
        <span className="text-[11.5px] text-ink-400">
          Today&apos;s theme: <span className="text-ink-200">{hw.theme}</span>
        </span>
        <Link href="/fpm/homework" className="ml-auto inline-flex items-center gap-1 text-[11.5px] text-plasma-300 hover:text-plasma-200">
          Open today&apos;s homework <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
