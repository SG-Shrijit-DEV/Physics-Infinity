"use client";

import Link from "next/link";
import { Lock, ArrowRight, Clock } from "lucide-react";
import { CLASSROOMS } from "@/data/fpm";
import { useLearner } from "@/components/providers/LearnerProvider";
import { TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Batch timings are members-only. Non-members see the structure of the week
 * but never the actual clock times — that is the "no public schedules" rule.
 */
export function BatchGate({ compact = false }: { compact?: boolean }) {
  const { state, ready } = useLearner();
  const enrolled = ready && state.track !== "self";

  if (enrolled) {
    return (
      <div className="space-y-1.5">
        {CLASSROOMS.map((c) => (
          <div key={c.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
            <Link href={`/fpm/classrooms/${c.slug}`} className={cn("truncate text-[11.5px] hover:underline", TONE_TEXT[c.hue])}>
              {c.short}
            </Link>
            <span className="shrink-0 font-mono text-[10.5px] text-ink-400">
              {c.classDays.map((d) => DAYS[d]).join("·")} · {c.startTime} IST
            </span>
          </div>
        ))}
        <p className="pt-1 text-[10.5px] text-ink-500">
          Your own batch is highlighted on the dashboard. Times are yours alone — do not repost them.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-6">
      {/* blurred placeholder rows */}
      <div aria-hidden className="space-y-1.5 select-none blur-[3px]">
        {CLASSROOMS.slice(0, compact ? 3 : 5).map((c) => (
          <div key={c.slug} className="flex items-center justify-between rounded-lg border border-white/[0.06] px-3 py-2">
            <span className={cn("text-[11.5px]", TONE_TEXT[c.hue])}>{c.short}</span>
            <span className="font-mono text-[10.5px] text-ink-500">
              {c.classDays.length}× / week · {c.weeklyHours}h
            </span>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-ink-950/40 via-ink-950/80 to-ink-950/40 px-6 text-center">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-ink-900/80">
          <Lock className="h-3.5 w-3.5 text-ink-300" />
        </span>
        <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-ink-200">
          Batch timings are private to enrolled students. What you can see publicly is the shape of the week — never
          the clock times.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Link href="/fpm/enroll" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[11.5px] font-semibold text-ink-950">
            Join a batch <ArrowRight className="h-3 w-3" />
          </Link>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 px-4 text-[11.5px] text-ink-400">
            <Clock className="h-3 w-3" /> Self-paced instead
          </span>
        </div>
      </div>
    </div>
  );
}
