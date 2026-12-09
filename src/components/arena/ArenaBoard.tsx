"use client";

import { useMemo } from "react";
import { Flame, Trophy, TrendingUp, TrendingDown, Minus, Crown } from "lucide-react";
import { useLearner } from "@/components/providers/LearnerProvider";
import { RIVALS, leagueFor, TIER_STYLE, weeklyXpFor } from "@/data/rivals";
import { levelOf, rankOf, weekKey, xpThisWeek, weeklyHistory } from "@/lib/state";
import { Card, Chip, Progress } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export function ArenaBoard() {
  const { state, ready } = useLearner();

  const wk = weekKey();
  const weekXp = xpThisWeek(state);
  const history = weeklyHistory(state);

  const rows = useMemo(() => {
    const me = {
      name: state.name || "You",
      city: "—",
      xp: weekXp,
      streak: state.streak,
      accuracy: state.attempts.length
        ? Math.round((state.attempts.filter((a) => a.correct).length / state.attempts.length) * 100)
        : 0,
      batch: state.track === "self" ? "Self-paced" : "FPM",
      badge: rankOf(levelOf(state.xp).level).name,
      me: true,
    };
    return [...RIVALS.map((r) => ({ ...r, xp: weeklyXpFor(r, wk), me: false })), me].sort((a, b) => b.xp - a.xp);
  }, [state.name, weekXp, state.streak, state.attempts, state.track, state.xp, wk]);

  const myIndex = rows.findIndex((r) => r.me);
  const tier = leagueFor(state.xp);
  const tierStyle = TIER_STYLE[tier];
  const nextTierThreshold = state.xp > 30000 ? null : state.xp > 15000 ? 30000 : state.xp > 6000 ? 15000 : state.xp > 1500 ? 6000 : 1500;

  if (!ready) {
    return <div className="h-96 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Trophy className="h-3.5 w-3.5 text-photon-400" />
            <span className="text-[12px] font-medium text-white">Weekly league</span>
            <Chip tone="neutral">{tier}</Chip>
          </div>
          <span className="font-mono text-[10px] text-ink-500">resets Monday 00:00 IST</span>
        </div>
        <p className="border-b border-white/[0.04] bg-white/[0.012] px-5 py-2 text-[10px] leading-relaxed text-ink-500">
          Your row is real. The other {RIVALS.length} are deterministic training partners, generated from the same
          seed each week — no other people&apos;s data is shown or collected.
        </p>
        <div className="divide-y divide-white/[0.04]">
          {rows.map((r, i) => {
            const move = i < myIndex ? -1 : i > myIndex ? 1 : 0;
            return (
              <div
                key={r.name + i}
                className={cn(
                  "flex items-center gap-3 px-5 py-2.5",
                  r.me && "bg-plasma-500/[0.07]",
                )}
              >
                <span className={cn("w-6 shrink-0 font-mono text-[11px]", i < 3 ? "text-photon-300" : "text-ink-500")}>
                  {r.me ? `#${i + 1}` : String(i + 1).padStart(2, "0")}
                </span>
                {i === 0 && <Crown className="h-3 w-3 shrink-0 text-photon-400" />}
                <span className={cn("h-6 w-6 shrink-0 place-items-center rounded-full text-[9.5px] font-semibold", r.me ? "grid bg-gradient-to-br from-plasma-500 to-quark-500 text-white" : "hidden")}>
                  {r.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={cn("truncate text-[12px]", r.me ? "font-medium text-white" : "text-ink-200")}>{r.name}</span>
                    {r.me && <span className="rounded bg-plasma-500/20 px-1 py-px text-[8.5px] text-plasma-200">you</span>}
                  </div>
                  <div className="truncate text-[9.5px] text-ink-500">{r.city} · {r.batch} · {r.badge}</div>
                </div>
                <span className="hidden items-center gap-1 text-[10px] text-photon-400 sm:flex">
                  <Flame className="h-2.5 w-2.5" /> {r.streak}
                </span>
                <span className="hidden w-10 text-right font-mono text-[10px] text-ink-400 sm:block">{r.accuracy}%</span>
                <span className="w-16 text-right font-mono text-[11.5px] text-ink-100 tabular">{r.xp.toLocaleString()}</span>
                <span className="w-4 shrink-0 text-right">
                  {r.me ? (
                    <Minus className="ml-auto h-3 w-3 text-ink-600" />
                  ) : move < 0 ? (
                    <TrendingDown className="ml-auto h-3 w-3 text-tachyon-400/60" />
                  ) : (
                    <TrendingUp className="ml-auto h-3 w-3 text-gluon-400/60" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="space-y-3">
        <Card className={cn("p-5", tierStyle.ring)}>
          <div className="text-[10px] uppercase tracking-wider text-ink-500">Your standing this week</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="display text-3xl text-white">#{myIndex + 1}</span>
            <span className="text-[11px] text-ink-500">of {rows.length} shown</span>
          </div>
          <div className={cn("mt-1 text-[12px] font-medium", tierStyle.text)}>{tier} league</div>
          <p className="mt-1 text-[10.5px] leading-relaxed text-ink-500">{tierStyle.blurb}</p>

          {nextTierThreshold && (
            <div className="mt-4">
              <div className="flex justify-between text-[10px] text-ink-500">
                <span>next tier</span>
                <span className="font-mono">{state.xp.toLocaleString()} / {nextTierThreshold.toLocaleString()}</span>
              </div>
              <Progress value={(state.xp / nextTierThreshold) * 100} className="mt-1.5" height={4} />
            </div>
          )}

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3 text-center">
            {[
              [weekXp.toLocaleString(), "week XP"],
              [state.xp.toLocaleString(), "total XP"],
              [`${rows[myIndex]?.accuracy ?? 0}%`, "accuracy"],
            ].map(([v, k]) => (
              <div key={k}>
                <div className="font-mono text-[13px] text-white tabular">{v}</div>
                <div className="text-[9px] text-ink-500">{k}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] font-medium text-ink-200">How the league works</div>
          <ul className="mt-2.5 space-y-2 text-[10.5px] leading-relaxed text-ink-400">
            <li>• Every correct answer earns XP; harder stages pay more per question.</li>
            <li>• Weekly leagues of 30 learners in the same XP band.</li>
            <li>• Top five are promoted, bottom five relegated every Monday.</li>
            <li>• Five consecutive active days protects your week from relegation.</li>
            <li>• Streak freezes cannot be bought — they are earned at 30-day milestones.</li>
          </ul>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-medium text-ink-200">Weekly XP</div>
            <span className="font-mono text-[10px] text-ink-500">{history.length ? `${history.length} wk` : "no history"}</span>
          </div>
          {history.length === 0 ? (
            <p className="mt-2 text-[10.5px] leading-relaxed text-ink-500">
              Solve anything this week and the last eight weeks will be charted here.
            </p>
          ) : (
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {history.map((h) => {
                const max = Math.max(...history.map((x) => x.xp), 1);
                return (
                  <div key={h.key} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className={cn("w-full rounded-t bg-plasma-400/70", h.key === wk && "bg-photon-400/80")}
                      style={{ height: `${Math.max(3, (h.xp / max) * 52)}px` }}
                      title={`${h.key}: ${h.xp} XP`}
                    />
                    <span className="font-mono text-[8px] text-ink-600">{h.key.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="text-[11px] font-medium text-ink-200">Your best chance to climb</div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-ink-400">
            Stage 12 sets are worth the most XP per question — but only if you attempt them. Fifteen minutes on one
            elite problem beats an hour of revision for leaderboard movement.
          </p>
        </Card>
      </div>
    </div>
  );
}
