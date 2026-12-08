"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, RefreshCw, Filter, CircleAlert, CheckCircle2, Trash2 } from "lucide-react";
import { useLearner } from "@/components/providers/LearnerProvider";
import { mistakeLog, dueRevisions } from "@/lib/state";
import { chapter as getChapter } from "@/data/curriculum";
import { Card, Chip, Progress, EmptyState } from "@/components/ui/Primitives";
import { BtnLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function MistakeNotebook() {
  const { state, update } = useLearner();
  const [filter, setFilter] = useState<string>("all");
  const mistakes = useMemo(() => mistakeLog(state), [state]);
  const due = useMemo(() => dueRevisions(state), [state]);
  const dueIds = new Set(due.map((d) => d.id));

  const byChapter = useMemo(() => {
    const m = new Map<string, { total: number; wrong: number; concepts: Map<string, number> }>();
    for (const a of state.attempts) {
      const e = m.get(a.chapterId) ?? { total: 0, wrong: 0, concepts: new Map() };
      e.total++;
      if (!a.correct) {
        e.wrong++;
        e.concepts.set(a.concept, (e.concepts.get(a.concept) ?? 0) + 1);
      }
      m.set(a.chapterId, e);
    }
    return Array.from(m.entries())
      .filter(([, v]) => v.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong);
  }, [state.attempts]);

  const filtered = filter === "all" ? mistakes : mistakes.filter((m) => m.chapterId === filter);

  if (state.attempts.length === 0) {
    return (
      <EmptyState
        title="No attempts yet"
        body="Solve a practice set and every mistake will be captured here automatically, tagged by concept."
        action={<BtnLink href="/practice" size="sm">Start practising</BtnLink>}
      />
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      {/* chapter summary */}
      <div className="space-y-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Error by chapter</span>
            <Filter className="h-3 w-3 text-ink-500" />
          </div>
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "mt-3 flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11.5px] transition-colors",
              filter === "all" ? "bg-white/[0.07] text-white" : "text-ink-300 hover:bg-white/[0.04]",
            )}
          >
            All chapters <span className="font-mono text-[10.5px] text-ink-500">{mistakes.length}</span>
          </button>
          <div className="mt-1 space-y-0.5">
            {byChapter.map(([id, v]) => {
              const ch = getChapter(id);
              if (!ch) return null;
              const rate = 1 - v.wrong / v.total;
              return (
                <button
                  key={id}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "w-full rounded-lg px-2.5 py-1.5 text-left transition-colors",
                    filter === id ? "bg-white/[0.07]" : "hover:bg-white/[0.04]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11.5px] text-ink-200">{ch.title}</span>
                    <span className={cn("shrink-0 font-mono text-[10px]", rate < 0.5 ? "text-tachyon-400" : "text-photon-400")}>
                      {Math.round(rate * 100)}%
                    </span>
                  </div>
                  <Progress value={rate * 100} tone={rate < 0.5 ? "tachyon" : "photon"} className="mt-1" height={2} />
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="eyebrow">Spaced repetition</div>
            <span className={cn("font-mono text-[10px]", due.length > 0 ? "text-tachyon-400" : "text-ink-500")}>
              {due.length} due
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-400">
            Chapters you solve well enter a 1 → 2 → 4 → 8 → 15 → 30 → 60 day revision cycle. Every pass you mark
            done on the dashboard pushes the chapter one step further out; a set you fail resets the schedule.
          </p>
          <div className="mt-3 flex flex-wrap gap-1">
            {Object.entries(state.revision).slice(0, 6).map(([id, due]) => {
              const ch = getChapter(id);
              const overdue = dueIds.has(id);
              return ch ? (
                <Chip key={id} tone={overdue ? "tachyon" : "neutral"}>
                  {ch.title.slice(0, 18)} · {overdue ? "due" : new Date(due).toLocaleDateString("en", { day: "numeric", month: "short" })}
                </Chip>
              ) : null;
            })}
            {Object.keys(state.revision).length === 0 && <span className="text-[10.5px] text-ink-500">No cards scheduled yet.</span>}
          </div>
        </Card>

        <button
          onClick={() => update((s) => { s.attempts = s.attempts.filter((a) => a.correct); })}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/8 px-3 py-2 text-[11px] text-ink-400 transition-colors hover:border-tachyon-400/30 hover:text-tachyon-400"
        >
          <Trash2 className="h-3 w-3" /> Clear resolved mistakes
        </button>
      </div>

      {/* log */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card className="p-10 text-center">
            <CheckCircle2 className="mx-auto h-5 w-5 text-gluon-400" />
            <p className="mt-3 text-[13px] text-ink-200">No mistakes recorded for this filter.</p>
            <p className="mt-1 text-[11.5px] text-ink-500">Either you have not attempted it, or you got everything right.</p>
          </Card>
        ) : (
          filtered.map((m) => {
            const ch = getChapter(m.chapterId);
            return (
              <Card key={m.id} className="p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-tachyon-400/30 bg-tachyon-400/10">
                    <CircleAlert className="h-3 w-3 text-tachyon-400" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-medium text-white">{m.concept}</span>
                      <Chip tone="neutral">{ch?.title ?? m.chapterId}</Chip>
                      <Chip tone="neutral">stage {m.stage}</Chip>
                      <span className="ml-auto font-mono text-[10px] text-ink-500">
                        {new Date(m.at).toLocaleDateString("en", { day: "numeric", month: "short" })}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-ink-500">{m.source}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <Link
                        href={`/learn/${m.chapterId}?stage=${m.stage}`}
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1 text-[10.5px] text-ink-200 hover:border-white/30"
                      >
                        Re-study stage {m.stage} <ArrowRight className="h-2.5 w-2.5" />
                      </Link>
                      <Link
                        href={`/practice/run?chapter=${m.chapterId}&stage=${m.stage}&n=10&seed=revisit`}
                        className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1 text-[10.5px] text-ink-200 hover:border-white/30"
                      >
                        <RefreshCw className="h-2.5 w-2.5" /> Re-attempt
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
