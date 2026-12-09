"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight, BookOpen, Calculator, Check, PenLine, Play, RefreshCw, FlaskConical,
  CalendarDays, Flame, Clock, ChevronLeft, ChevronRight,
} from "lucide-react";
import { getHomework, recentDays, KIND_META, type HomeworkTask } from "@/data/homework";
import { chapter as getChapter } from "@/data/curriculum";
import { Chip, Progress, Card } from "@/components/ui/Primitives";
import { useLearner } from "@/components/providers/LearnerProvider";
import { addXp } from "@/lib/state";
import { cn, dayKey } from "@/lib/cn";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen, Play, Calculator, FlaskConical, PenLine, RefreshCw,
};

export function HomeworkBoard() {
  const days = useMemo(() => recentDays(7), []);
  const [date, setDate] = useState(dayKey());
  const { state, update } = useLearner();
  const hw = useMemo(() => getHomework(date), [date]);

  const dayIdx = days.indexOf(date);
  const doneCount = hw.tasks.filter((t) => state.homework[t.id]?.done).length;
  const pct = Math.round((doneCount / hw.tasks.length) * 100);

  function toggle(t: HomeworkTask) {
    update((s) => {
      const cur = s.homework[t.id];
      if (cur?.done) {
        s.homework[t.id] = { done: false };
        addXp(s, -t.xp);
      } else {
        s.homework[t.id] = { done: true, submittedAt: Date.now() };
        addXp(s, t.xp);
      }
    });
  }

  return (
    <div>
      {/* day strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          onClick={() => dayIdx > 0 && setDate(days[dayIdx - 1])}
          disabled={dayIdx <= 0}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-ink-300 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {days.map((d) => {
          const dh = getHomework(d);
          const done = dh.tasks.filter((t) => state.homework[t.id]?.done).length;
          const full = done === dh.tasks.length;
          const active = d === date;
          const isToday = d === dayKey();
          return (
            <button
              key={d}
              onClick={() => setDate(d)}
              className={cn(
                "flex h-16 min-w-[68px] shrink-0 flex-col items-center justify-center rounded-xl border px-2 transition-colors",
                active ? "border-white/30 bg-white/[0.08]" : "border-white/8 bg-white/[0.02] hover:border-white/18",
              )}
            >
              <span className="text-[9.5px] uppercase tracking-wider text-ink-500">
                {new Date(d + "T00:00:00").toLocaleDateString("en", { weekday: "short" })}
              </span>
              <span className={cn("mt-0.5 text-[12px] font-medium", active ? "text-white" : "text-ink-200")}>
                {new Date(d + "T00:00:00").getDate()}
              </span>
              <span className="mt-1 flex items-center gap-0.5">
                {Array.from({ length: dh.tasks.length }).slice(0, 5).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 w-1 rounded-full",
                      i < done ? "bg-gluon-400" : "bg-white/15",
                    )}
                  />
                ))}
              </span>
              {isToday && <span className="mt-0.5 text-[8px] text-plasma-300">today</span>}
              {full && !isToday && <span className="sr-only">complete</span>}
            </button>
          );
        })}
        <button
          onClick={() => dayIdx >= 0 && dayIdx < days.length - 1 && setDate(days[dayIdx + 1])}
          disabled={dayIdx >= days.length - 1}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-ink-300 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* header */}
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="plasma">Week {hw.week}</Chip>
            <Chip tone="neutral">{hw.dayName}</Chip>
            <Chip tone="gluon">{hw.theme}</Chip>
          </div>
          <h2 className="display mt-3 text-2xl text-white">
            {date === dayKey() ? "Today" : new Date(date + "T00:00:00").toLocaleDateString("en", { day: "numeric", month: "long" })}
            <span className="ml-2 text-[13px] font-normal text-ink-400">
              {hw.tasks.length} tasks · {hw.totalMinutes} min · {hw.totalXp} XP
            </span>
          </h2>
        </div>
        <div className="w-full max-w-[220px]">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-ink-400">{doneCount} / {hw.tasks.length} done</span>
            <span className="font-mono text-[12px] text-white tabular">{pct}%</span>
          </div>
          <Progress value={pct} className="mt-1.5" tone={pct === 100 ? "gluon" : "plasma"} height={5} />
        </div>
      </div>

      {pct === 100 && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-gluon-400/25 bg-gluon-400/[0.08] px-4 py-3">
          <Check className="h-4 w-4 text-gluon-300" />
          <span className="text-[12.5px] text-gluon-200">Assignment complete. Streak protected — see you tomorrow.</span>
          <Link href="/dashboard" className="ml-auto text-[11.5px] text-gluon-300 hover:text-white">View streak →</Link>
        </div>
      )}

      {/* tasks */}
      <div className="mt-6 space-y-2.5">
        {hw.tasks.map((t, i) => {
          const meta = KIND_META[t.kind];
          const Icon = ICONS[meta.icon] ?? BookOpen;
          const done = state.homework[t.id]?.done;
          const ch = t.chapterId ? getChapter(t.chapterId) : undefined;
          return (
            <Card key={t.id} className={cn("p-4 transition-colors", done && "border-gluon-400/20 bg-gluon-400/[0.03]")}>
              <div className="flex gap-4">
                <button
                  onClick={() => toggle(t)}
                  aria-label={done ? "Mark incomplete" : "Mark complete"}
                  className={cn(
                    "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition-colors",
                    done ? "border-gluon-400/60 bg-gluon-400/20 text-gluon-300" : "border-white/15 text-transparent hover:border-white/40",
                  )}
                >
                  <Check className="h-3.5 w-3.5" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Icon className={cn("h-3 w-3", meta.hue)} />
                    <span className={cn("text-[10px] uppercase tracking-wider", meta.hue)}>{meta.label}</span>
                    <span className="font-mono text-[10px] text-ink-600">TASK {i + 1}</span>
                    <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-ink-500">
                      <Clock className="h-2.5 w-2.5" /> {t.estimate}m
                      <span className="text-photon-400">+{t.xp} XP</span>
                    </span>
                  </div>

                  <h3 className={cn("mt-1.5 text-[13.5px] font-medium", done ? "text-ink-400 line-through" : "text-white")}>
                    {t.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ink-400">{t.detail}</p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {t.href && (
                      <Link
                        href={t.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-[11px] text-ink-200 transition-colors hover:border-white/30 hover:text-white"
                      >
                        Start <ArrowRight className="h-2.5 w-2.5" />
                      </Link>
                    )}
                    {ch && (
                      <Link href={`/learn/${ch.id}`} className="text-[10.5px] text-ink-500 hover:text-plasma-300">
                        {ch.title}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* footer summary */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Flame, k: "Streak", v: `${state.streak} day${state.streak === 1 ? "" : "s"}` },
          { icon: CalendarDays, k: "Assignments done", v: String(Object.values(state.homework).filter((h) => h.done).length) },
          { icon: Clock, k: "Time logged today", v: `${hw.tasks.filter((t) => state.homework[t.id]?.done).reduce((s, t) => s + t.estimate, 0)} min` },
        ].map(({ icon: Icon, k, v }) => (
          <Card key={k} className="flex items-center gap-3 p-4">
            <Icon className="h-4 w-4 text-ink-400" />
            <div>
              <div className="text-[10px] text-ink-500">{k}</div>
              <div className="font-mono text-[13px] text-white">{v}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
