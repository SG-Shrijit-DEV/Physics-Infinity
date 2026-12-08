import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock, Users, CalendarDays, BookOpen } from "lucide-react";
import { CLASSROOMS } from "@/data/fpm";
import { chapter as getChapter } from "@/data/curriculum";
import { Chip, SectionLabel, Card, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "FPM Classrooms",
  description: "Seven FPM classrooms: Class 10, JEE Main, JEE Advanced, NSEP, INPhO, APhO/IPhO and Calculus for Physics.",
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function ClassroomsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/fpm" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> FPM Classes
      </Link>
      <SectionLabel className="mt-6">Classrooms</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Seven batches. One knowledge tree.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        A classroom is a pace and a target, not a different syllabus. Every batch draws its theory and problems
        from the same chapters — what changes is depth, assessment format and how far above school level we go.
      </p>

      <div className="mt-10 grid gap-3 lg:grid-cols-2">
        {CLASSROOMS.map((c) => (
          <Card key={c.slug} className="flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="display text-xl text-white">{c.name}</h2>
                <p className="mt-1 text-[11.5px] text-ink-400">{c.forWhom}</p>
              </div>
              <Chip tone={c.hue}>{c.target}</Chip>
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-ink-300">{c.blurb}</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Duration", c.duration],
                ["Hours / week", `${c.weeklyHours}h`],
                ["Seats", String(c.seats)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-white/8 bg-white/[0.025] px-2.5 py-2">
                  <div className="text-[9.5px] text-ink-500">{k}</div>
                  <div className="font-mono text-[11.5px] text-ink-100">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="text-[10px] uppercase tracking-wider text-ink-500">Outcomes</div>
              <ul className="mt-2 space-y-1.5">
                {c.outcomes.slice(0, 3).map((o) => (
                  <li key={o} className="flex gap-2 text-[11.5px] leading-relaxed text-ink-300">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-gluon-400" /> {o}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {c.classDays.map((d) => (
                <span key={d} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-ink-300">{DAYS[d]}</span>
              ))}
              <span className="ml-1 flex items-center gap-1 text-[10.5px] text-ink-500">
                <Clock className="h-2.5 w-2.5" /> {c.classDays.length}× / week · times inside the batch
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1">
              {c.chapterIds.slice(0, 6).map((id) => {
                const ch = getChapter(id);
                return ch ? (
                  <Link key={id} href={`/learn/${id}`} className="rounded-full border border-white/8 px-1.5 py-0.5 text-[10px] text-ink-400 hover:border-white/25 hover:text-ink-200">
                    {ch.title}
                  </Link>
                ) : null;
              })}
              {c.chapterIds.length > 6 && (
                <span className="rounded-full border border-white/8 px-1.5 py-0.5 text-[10px] text-ink-500">+{c.chapterIds.length - 6}</span>
              )}
            </div>

            <div className="mt-auto flex items-center gap-2 pt-5">
              <Link
                href={`/fpm/classrooms/${c.slug}`}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-white text-[12px] font-semibold text-ink-950"
              >
                Open classroom <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/fpm/enroll"
                className="inline-flex h-9 items-center justify-center rounded-full border border-white/12 px-4 text-[12px] text-ink-200 hover:border-white/25"
              >
                Enroll
              </Link>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-6 py-5">
        <BookOpen className={cn("h-4 w-4", TONE_TEXT.plasma)} />
        <p className="flex-1 text-[12px] leading-relaxed text-ink-400">
          Not in a batch? You can follow any classroom&apos;s chapter list on your own — open a chapter and use
          the free ladder. The programme adds schedule and feedback, not access.
        </p>
        <Link href="/learn" className="text-[12px] text-plasma-300 hover:text-plasma-200">Browse the tree →</Link>
      </div>
    </div>
  );
}

