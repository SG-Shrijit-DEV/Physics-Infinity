"use client";

import { Flame, Lock, Trophy, Zap, Star, Target, BookOpen, Clock, CircleCheck } from "lucide-react";
import { useLearner } from "@/components/providers/LearnerProvider";
import { levelOf, rankOf, RANKS, chapterPct } from "@/lib/state";
import { CHAPTERS } from "@/data/curriculum";
import { Card, Progress, Chip } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export function Achievements() {
  const { state } = useLearner();
  const lvl = levelOf(state.xp);
  const rank = rankOf(lvl.level);
  const mastered = CHAPTERS.filter((c) => chapterPct(state.chapters[c.id]) >= 80).length;
  const started = Object.keys(state.chapters).length;

  const badges = [
    { id: "first-step", name: "First Step", desc: "Open your first chapter", icon: BookOpen, got: started >= 1 },
    { id: "streak-3", name: "Consistent", desc: "3-day streak", icon: Flame, got: state.streak >= 3 },
    { id: "streak-7", name: "Unbroken", desc: "7-day streak", icon: Flame, got: state.streak >= 7 },
    { id: "fifty", name: "Problem Grinder", desc: "50 attempts logged", icon: Target, got: state.attempts.length >= 50 },
    { id: "hundred", name: "Century", desc: "100 attempts logged", icon: Zap, got: state.attempts.length >= 100 },
    { id: "master-1", name: "Chapter Master", desc: "Master one chapter", icon: Trophy, got: mastered >= 1 },
    { id: "master-5", name: "Five Pillars", desc: "Master five chapters", icon: Star, got: mastered >= 5 },
    { id: "hw-1", name: "Dutiful", desc: "Complete a daily assignment", icon: CircleCheck, got: Object.values(state.homework).some((h) => h.done) },
    { id: "hw-20", name: "Relentless", desc: "Complete 20 assignments", icon: Clock, got: Object.values(state.homework).filter((h) => h.done).length >= 20 },
    { id: "level-5", name: "Rising", desc: "Reach level 5", icon: Zap, got: lvl.level >= 5 },
    { id: "level-10", name: "Theorist", desc: "Reach level 10", icon: Trophy, got: lvl.level >= 10 },
    { id: "fpm", name: "Committed", desc: "Join an FPM classroom", icon: BookOpen, got: state.track !== "self" },
  ];

  const unlocked = badges.filter((b) => b.got).length;

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-6">
          <div className="relative">
            <div className="grid h-20 w-20 place-items-center rounded-3xl border border-white/12 bg-gradient-to-br from-plasma-600/25 to-quark-600/20">
              <span className="display text-3xl text-white">{lvl.level}</span>
            </div>
            <span className={cn("absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/12 bg-ink-900 px-2 py-0.5 text-[9.5px]", rank.hue)}>
              {rank.name}
            </span>
          </div>
          <div className="min-w-[220px] flex-1">
            <div className="flex items-baseline justify-between">
              <span className="text-[12px] text-ink-300">Level {lvl.level} progress</span>
              <span className="font-mono text-[11.5px] text-ink-400 tabular">{lvl.into} / {lvl.need} XP</span>
            </div>
            <Progress value={(lvl.into / lvl.need) * 100} className="mt-2" height={7} />
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Total XP", state.xp.toLocaleString()],
                ["Streak", `${state.streak}d`],
                ["Attempts", String(state.attempts.length)],
                ["Badges", `${unlocked}/${badges.length}`],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="font-mono text-[15px] text-white tabular">{v}</div>
                  <div className="text-[10px] text-ink-500">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Rank ladder</h2>
        <div className="mt-4 space-y-1.5">
          {RANKS.map((r, i) => {
            const active = r.name === rank.name;
            const reached = lvl.level >= r.min;
            const next = RANKS[i + 1];
            return (
              <div
                key={r.name}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-2.5",
                  active ? "border-plasma-400/35 bg-plasma-500/[0.08]" : reached ? "border-white/8 bg-white/[0.02]" : "border-white/5 bg-transparent opacity-60",
                )}
              >
                <span className={cn("grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[10px]", reached ? r.hue : "text-ink-600")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={cn("text-[12.5px]", reached ? "text-ink-100" : "text-ink-500")}>{r.name}</span>
                <span className="ml-auto font-mono text-[10.5px] text-ink-500">
                  level {r.min}{next ? `–${next.min - 1}` : "+"}
                </span>
                {active && <Chip tone="plasma">you</Chip>}
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Badges</h2>
          <span className="font-mono text-[10.5px] text-ink-500">{unlocked} unlocked</span>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => {
            const Icon = b.got ? b.icon : Lock;
            return (
              <div
                key={b.id}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3.5 py-3",
                  b.got ? "border-gluon-400/25 bg-gluon-400/[0.05]" : "border-white/6 bg-white/[0.012] opacity-60",
                )}
              >
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg border", b.got ? "border-gluon-400/30 bg-gluon-400/10 text-gluon-300" : "border-white/8 text-ink-600")}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className={cn("truncate text-[12px] font-medium", b.got ? "text-white" : "text-ink-400")}>{b.name}</div>
                  <div className="truncate text-[10px] text-ink-500">{b.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Chapter mastery badges</h2>
        <p className="mt-1 text-[11px] text-ink-500">A chapter badge unlocks at 80% ladder completion.</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {CHAPTERS.map((c) => {
            const pct = chapterPct(state.chapters[c.id]);
            return (
              <span
                key={c.id}
                title={`${c.title} — ${pct}%`}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[10.5px]",
                  pct >= 80
                    ? "border-gluon-400/35 bg-gluon-400/10 text-gluon-300"
                    : pct > 0
                      ? "border-plasma-400/25 bg-plasma-500/[0.07] text-plasma-300"
                      : "border-white/6 text-ink-600",
                )}
              >
                {c.title}
              </span>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
