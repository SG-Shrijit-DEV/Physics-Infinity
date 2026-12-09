"use client";

import Link from "next/link";
import { BookOpen, Calculator, ClipboardCheck, Clock, FlaskConical, Lock, MessageCircle, RotateCcw, Unlock } from "lucide-react";
import { CLASSROOMS, DAILY_RHYTHM } from "@/data/fpm";
import { useLearner } from "@/components/providers/LearnerProvider";
import { TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

const KIND_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  lecture: BookOpen,
  practice: Calculator,
  doubt: MessageCircle,
  test: ClipboardCheck,
  lab: FlaskConical,
  review: RotateCcw,
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function SchedulePanel() {
  const { state, ready } = useLearner();
  const enrolled = ready && state.track !== "self";

  if (!ready) {
    return <div className="h-72 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />;
  }

  if (!enrolled) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl border border-white/12 bg-white/[0.03]">
          <Lock className="h-4 w-4 text-ink-300" />
        </span>
        <h2 className="display mt-4 text-xl text-white">Timetable locked</h2>
        <p className="mx-auto mt-2 max-w-md text-[12px] leading-relaxed text-ink-400">
          Session times, the daily hour-by-hour rhythm and your batch&apos;s clock are released the moment you join a
          batch. We do not publish them — that is what keeps a programme a programme instead of a pile of links.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href="/fpm/enroll" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[11.5px] font-semibold text-ink-950">
            <Unlock className="h-3 w-3" /> Join a batch to unlock
          </Link>
          <Link href="/fpm/homework" className="inline-flex h-9 items-center rounded-full border border-white/12 px-4 text-[11.5px] text-ink-200 hover:border-white/25">
            Homework is public
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">A class day</h2>
          <span className="font-mono text-[10.5px] text-ink-500">
            {DAILY_RHYTHM.reduce((s, x) => s + parseInt(x.duration, 10), 0) / 60}h total
          </span>
        </div>
        <div className="mt-5 space-y-2">
          {DAILY_RHYTHM.map((s) => {
            const Icon = KIND_ICON[s.kind] ?? Clock;
            return (
              <div key={s.time} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5">
                <span className="w-14 shrink-0 font-mono text-[10.5px] text-ink-400">{s.time}</span>
                <Icon className="mt-0.5 h-3 w-3 shrink-0 text-ink-500" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11.5px] text-ink-100">{s.title}</div>
                  <div className="text-[10px] leading-relaxed text-ink-500">{s.detail}</div>
                </div>
                <span className="shrink-0 font-mono text-[9.5px] text-ink-600">{s.duration}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-6">
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">Your batch times</h2>
        <div className="mt-4 space-y-1.5">
          {CLASSROOMS.map((c) => {
            const mine = c.slug === state.classroom;
            return (
              <div
                key={c.slug}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg border px-3 py-2",
                  mine ? "border-plasma-400/35 bg-plasma-500/[0.08]" : "border-white/[0.06]",
                )}
              >
                <Link href={`/fpm/classrooms/${c.slug}`} className={cn("truncate text-[11.5px] hover:underline", TONE_TEXT[c.hue])}>
                  {c.short}
                </Link>
                <span className="shrink-0 font-mono text-[10px] text-ink-400">
                  {c.classDays.map((d) => DAYS[d]).join("·")} · {c.startTime}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-ink-600">
          Private to your account. Every session is prerecorded; the discussion slot is the only live hour.
        </p>
      </div>
    </div>
  );
}
