"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  Flame, Trophy, Target, ArrowRight, BookOpen, Clock, TrendingUp, Sparkles, RefreshCw,
  CircleAlert, GraduationCap, Zap, BarChart3,
} from "lucide-react";
import { useLearner } from "@/components/providers/LearnerProvider";
import { CHAPTERS, chapter as getChapter, DOMAINS } from "@/data/curriculum";
import { STAGES } from "@/data/questions/stages";
import {
  levelOf, rankOf, overallProgress, examReadiness, chapterPct, weakChapters, dueRevisions, xpForLevel,
  scheduleRevision, retentionOf,
} from "@/lib/state";
import { getHomework } from "@/data/homework";
import { dayKey, cn, fmtMinutes } from "@/lib/cn";
import { Card, Chip, Progress, EmptyState } from "@/components/ui/Primitives";
import { BtnLink } from "@/components/ui/Button";

export function Dashboard() {
  const { state, ready, update } = useLearner();
  const lvl = levelOf(state.xp);
  const rank = rankOf(lvl.level);
  const overall = overallProgress(state);
  const readiness = examReadiness(state);
  const weak = weakChapters(state, 5);
  const due = dueRevisions(state);
  const hw = getHomework(dayKey());
  const hwDone = hw.tasks.filter((t) => state.homework[t.id]?.done).length;

  const started = useMemo(
    () =>
      CHAPTERS.filter((c) => (state.chapters[c.id]?.stagesDone.length ?? 0) > 0 || chapterPct(state.chapters[c.id]) > 0)
        .map((c) => {
          const p = state.chapters[c.id];
          const done = p?.stagesDone ?? [];
          const total = STAGES.length;
          // first stage not yet marked done is where the learner left off
          const open = Array.from({ length: total }, (_, i) => i + 1).find((n) => !done.includes(n)) ?? total;
          return { ch: c, pct: chapterPct(p), next: open, seen: p?.lastVisit ?? 0 };
        })
        // most recently touched first — that is what "continue" means
        .sort((a, b) => b.seen - a.seen || b.pct - a.pct),
    [state.chapters],
  );

  const recentAttempts = state.attempts.slice(-8).reverse();
  const accuracy = state.attempts.length
    ? Math.round((state.attempts.filter((a) => a.correct).length / state.attempts.length) * 100)
    : 0;

  const domainMastery = DOMAINS.map((d) => {
    const chs = CHAPTERS.filter((c) => c.domain === d.id);
    const avg = chs.reduce((s, c) => s + chapterPct(state.chapters[c.id]), 0) / Math.max(1, chs.length);
    return { d, avg: Math.round(avg) };
  });

  if (!ready) {
    return <div className="mt-8 h-64 animate-pulse rounded-3xl border border-white/5 bg-white/[0.02]" />;
  }

  return (
    <div className="mt-8">
      {/* identity row */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/12 bg-gradient-to-br from-plasma-600/30 to-quark-600/25 text-2xl font-semibold text-white">
              {state.name.slice(0, 1).toUpperCase()}
            </div>
            <span className="absolute -bottom-1.5 -right-1.5 grid h-6 min-w-6 place-items-center rounded-lg border border-white/15 bg-ink-900 px-1 font-mono text-[10px] text-plasma-300">
              {lvl.level}
            </span>
          </div>
          <div>
            <h1 className="display text-3xl text-white">{state.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11.5px]">
              <span className={cn("font-medium", rank.hue)}>{rank.name}</span>
              <span className="text-ink-600">·</span>
              <span className="text-ink-400">{state.xp.toLocaleString()} XP</span>
              <span className="text-ink-600">·</span>
              <span className="flex items-center gap-1 text-photon-400"><Flame className="h-3 w-3" /> {state.streak} day streak</span>
              <span className="text-ink-600">·</span>
              <Chip tone={state.track === "self" ? "neutral" : "plasma"}>{state.track === "self" ? "self-paced" : "FPM programme"}</Chip>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <BtnLink href="/fpm/homework" size="sm"><Sparkles className="h-3.5 w-3.5" /> Today&apos;s homework</BtnLink>
          <BtnLink href="/practice" size="sm" variant="outline">Practice</BtnLink>
        </div>
      </div>

      {/* XP progress */}
      <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="text-ink-400">Level {lvl.level} → {lvl.level + 1}</span>
          <span className="font-mono text-ink-300 tabular">{lvl.into} / {lvl.need} XP</span>
        </div>
        <Progress value={(lvl.into / lvl.need) * 100} className="mt-2" height={6} />
        <div className="mt-2 text-[10.5px] text-ink-500">
          Next rank: {rankOf(lvl.level + 1).name} at level {[...Array(40)].map((_, i) => i + 1).find((l) => rankOf(l).name !== rank.name) ?? lvl.level + 1}
        </div>
      </div>

      {/* stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: BookOpen, k: "Chapters started", v: String(overall.chaptersStarted), s: `of ${overall.total}` },
          { icon: Trophy, k: "Chapters mastered", v: String(overall.chaptersMastered), s: "≥ 80% ladders" },
          { icon: Target, k: "Overall mastery", v: `${overall.pct}%`, s: "weighted across tree" },
          { icon: BarChart3, k: "Answer accuracy", v: `${accuracy}%`, s: `${state.attempts.length} attempts` },
        ].map(({ icon: Icon, k, v, s }) => (
          <Card key={k} className="p-4">
            <Icon className="h-3.5 w-3.5 text-ink-400" />
            <div className="mt-3 font-mono text-2xl text-white tabular">{v}</div>
            <div className="mt-1 text-[11px] text-ink-300">{k}</div>
            <div className="text-[10px] text-ink-500">{s}</div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        {/* readiness */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Exam readiness estimate</h2>
            <span className="text-[10px] text-ink-500">from your accuracy + coverage</span>
          </div>
          <div className="mt-6 space-y-5">
            {[
              { label: "JEE Main", value: readiness.jeeMain, tone: "plasma" as const, note: "percentile projection" },
              { label: "JEE Advanced", value: readiness.jeeAdv, tone: "quark" as const, note: "rank-band projection" },
              { label: "Olympiad (NSEP→IPhO)", value: readiness.olympiad, tone: "tachyon" as const, note: "relative standing" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[12.5px] text-ink-200">{r.label}</span>
                  <span className="font-mono text-[13px] text-white tabular">{r.value}%</span>
                </div>
                <Progress value={r.value} tone={r.tone} className="mt-1.5" height={6} />
                <div className="mt-1 text-[10px] text-ink-500">{r.note}</div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[10.5px] leading-relaxed text-ink-500">
            This is a study-planning heuristic, not a prediction. It rises when you complete ladder stages and
            stays honest when your accuracy drops.
          </p>
        </Card>

        {/* revisions */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Revision due</h2>
            <RefreshCw className="h-3.5 w-3.5 text-ink-500" />
          </div>
          {due.length === 0 ? (
            <p className="mt-4 text-[11.5px] leading-relaxed text-ink-400">
              Nothing due right now. Revisions are scheduled automatically once you solve five questions correctly
              in a stage.
            </p>
          ) : (
            <div className="mt-3 space-y-1.5">
              {due.slice(0, 5).map(({ id, overdueDays }) => {
                const ch = getChapter(id);
                if (!ch) return null;
                const keep = retentionOf(state, id);
                return (
                  <div key={id} className="flex items-center gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                    <Clock className="h-3 w-3 shrink-0 text-photon-400" />
                    <Link href={`/practice/run?chapter=${id}&stage=6&n=8&mode=timed`} className="min-w-0 flex-1 truncate text-[11.5px] text-ink-200 hover:text-white">
                      {ch.title}
                    </Link>
                    <span className="shrink-0 font-mono text-[9.5px] text-photon-300/80">
                      {overdueDays > 0 ? `${overdueDays}d late` : "due"}
                      {keep !== null && <span className="text-ink-500"> · {keep}%</span>}
                    </span>
                    <button
                      onClick={() => update((s) => scheduleRevision(s, id))}
                      className="shrink-0 rounded-md border border-white/10 px-1.5 py-0.5 text-[9.5px] text-ink-300 hover:border-white/30 hover:text-white"
                      title="I revised this — push it further down the ladder"
                    >
                      done
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mt-4 border-t border-white/8 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-ink-400">Today&apos;s homework</span>
              <span className="font-mono text-[11px] text-ink-200">{hwDone}/{hw.tasks.length}</span>
            </div>
            <Progress value={(hwDone / hw.tasks.length) * 100} className="mt-1.5" tone="gluon" height={4} />
            <Link href="/fpm/homework" className="mt-3 flex items-center gap-1 text-[11px] text-plasma-300 hover:text-plasma-200">
              Open assignment <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Card>
      </div>

      {/* domain mastery */}
      <Card className="mt-4 p-6">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Mastery by domain</h2>
        <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {domainMastery.map(({ d, avg }) => (
            <div key={d.id}>
              <div className="flex items-baseline justify-between">
                <Link href={`/learn?domain=${d.id}`} className="text-[11.5px] text-ink-200 hover:text-white">{d.title}</Link>
                <span className="font-mono text-[10.5px] text-ink-400 tabular">{avg}%</span>
              </div>
              <Progress value={avg} className="mt-1" tone={d.hue as "plasma"} height={3} />
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* continue */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Continue learning</h2>
            <TrendingUp className="h-3.5 w-3.5 text-ink-500" />
          </div>
          {started.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="Nothing started yet"
                body="Open any chapter and begin at stage 1. Progress appears here immediately."
                action={<BtnLink href="/learn" size="sm">Open the knowledge tree</BtnLink>}
              />
            </div>
          ) : (
            <div className="mt-4 space-y-1.5">
              {started.slice(0, 5).map(({ ch, pct, next }) => (
                <Link key={ch.id} href={`/learn/${ch.id}?stage=${next}`} className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-white/20">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12px] text-ink-100">{ch.title}</div>
                    <Progress value={pct} className="mt-1.5" height={3} />
                    <div className="mt-1 text-[10px] text-ink-500">
                      {pct >= 100 ? "All stages done · revise" : `Up next: stage ${next}`}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] text-ink-400">{pct}%</span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-300" />
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* weak chapters */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Weakest chapters</h2>
            <CircleAlert className="h-3.5 w-3.5 text-ink-500" />
          </div>
          {weak.length === 0 ? (
            <p className="mt-4 text-[11.5px] leading-relaxed text-ink-400">
              Not enough attempts yet to identify weak chapters. Solve at least three questions in a chapter and it
              will appear here with an accuracy figure.
            </p>
          ) : (
            <div className="mt-4 space-y-1.5">
              {weak.map((w) => {
                const ch = getChapter(w.id);
                if (!ch) return null;
                return (
                  <Link key={w.id} href={`/learn/${w.id}?stage=6`} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 hover:border-tachyon-400/30">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] text-ink-100">{ch.title}</div>
                      <Progress value={w.rate * 100} tone="tachyon" className="mt-1.5" height={3} />
                    </div>
                    <span className={cn("shrink-0 font-mono text-[10.5px]", w.rate < 0.5 ? "text-tachyon-400" : "text-photon-400")}>
                      {Math.round(w.rate * 100)}%
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
          <Link href="/dashboard/mistakes" className="mt-4 flex items-center gap-1 text-[11px] text-plasma-300 hover:text-plasma-200">
            Open mistake notebook <ArrowRight className="h-3 w-3" />
          </Link>
        </Card>
      </div>

      {/* recent activity */}
      <Card className="mt-4 p-6">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Recent attempts</h2>
        {recentAttempts.length === 0 ? (
          <p className="mt-4 text-[11.5px] text-ink-400">No attempts logged yet.</p>
        ) : (
          <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
            {recentAttempts.map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.015] px-3 py-2">
                <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", a.correct ? "bg-gluon-400" : "bg-tachyon-400")} />
                <span className="min-w-0 flex-1 truncate text-[11.5px] text-ink-200">{a.concept}</span>
                <span className="shrink-0 text-[10px] text-ink-500">{getChapter(a.chapterId)?.title.slice(0, 22)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* quick links */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { icon: GraduationCap, t: "Olympiad lab", d: "Experimental physics & error budgets", href: "/olympiad" },
          { icon: Zap, t: "Formula universe", d: "Every equation with its conditions", href: "/formulas" },
          { icon: BookOpen, t: "Free library", d: "Books and past papers", href: "/library" },
        ].map(({ icon: Icon, t, d, href }) => (
          <Link key={t} href={href}>
            <Card hover className="flex items-center gap-4 p-4">
              <Icon className="h-4 w-4 shrink-0 text-ink-400" />
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-white">{t}</div>
                <div className="truncate text-[10.5px] text-ink-500">{d}</div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.015] px-5 py-4 text-[11px] text-ink-500">
        <span>
          {fmtMinutes(CHAPTERS.reduce((s, c) => s + (state.chapters[c.id]?.stagesDone.length ?? 0) * 20, 0))} of
          ladder work logged · XP next milestone {xpForLevel(lvl.level)} XP
        </span>
        <BtnLink href="/dashboard/achievements" variant="ghost" size="sm" className="ml-auto">Achievements →</BtnLink>
      </div>
    </div>
  );
}

