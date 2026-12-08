"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarRange, TriangleAlert, ArrowRight, Clock, Target, BookOpen } from "lucide-react";
import { buildPlan, planSummary, relatedRoadmap, type PlanInput } from "@/lib/planner";
import { chapter as getChapter, DOMAINS } from "@/data/curriculum";
import { Card, Chip, Progress, TONE_TEXT } from "@/components/ui/Primitives";
import { Btn } from "@/components/ui/Button";
import { cn, dayKey } from "@/lib/cn";

const TRACKS: { id: PlanInput["track"]; label: string; note: string }[] = [
  { id: "6mo", label: "6 months", note: "26 weeks — sprint" },
  { id: "1yr", label: "1 year", note: "52 weeks — steady" },
  { id: "2yr", label: "2 years", note: "96 weeks — the FPM rhythm" },
];

const GOALS: { id: PlanInput["goal"]; label: string; note: string }[] = [
  { id: "board", label: "Boards", note: "Class 10–12 syllabus only" },
  { id: "jee-main", label: "JEE Main", note: "Board + Main depth" },
  { id: "jee-adv", label: "JEE Advanced", note: "Adds the advanced layer" },
  { id: "olympiad", label: "Olympiad", note: "NSEP → IPhO, everything" },
];

export function Planner() {
  const [input, setInput] = useState<PlanInput>({
    track: "1yr",
    hoursPerWeek: 8,
    weeksOff: 4,
    goal: "jee-main",
    startDate: dayKey(),
  });
  const [showAll, setShowAll] = useState(false);

  const plan = useMemo(() => buildPlan(input), [input]);
  const summary = useMemo(() => planSummary(input), [input]);
  const roadmap = relatedRoadmap(input.goal);
  const visible = showAll ? plan.weeks : plan.weeks.slice(0, 8);

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      {/* controls */}
      <div className="space-y-3">
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <CalendarRange className="h-3.5 w-3.5 text-ink-400" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-200">Inputs</span>
          </div>

          <div className="mt-4">
            <label className="text-[10.5px] uppercase tracking-wider text-ink-500">Track length</label>
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setInput((s) => ({ ...s, track: t.id }))}
                  className={cn(
                    "rounded-lg border px-1.5 py-2 text-[10.5px] transition-colors",
                    input.track === t.id ? "border-plasma-400/50 bg-plasma-500/[0.1] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mt-1 text-[9.5px] text-ink-600">{TRACKS.find((t) => t.id === input.track)?.note}</div>
          </div>

          <div className="mt-4">
            <label className="text-[10.5px] uppercase tracking-wider text-ink-500">Goal</label>
            <div className="mt-1.5 space-y-1">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setInput((s) => ({ ...s, goal: g.id }))}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition-colors",
                    input.goal === g.id ? "border-plasma-400/50 bg-plasma-500/[0.1]" : "border-white/8 hover:border-white/20",
                  )}
                >
                  <span className={cn("text-[11px]", input.goal === g.id ? "text-white" : "text-ink-300")}>{g.label}</span>
                  <span className="text-[9px] text-ink-600">{g.note}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between">
              <label className="text-[10.5px] uppercase tracking-wider text-ink-500">Hours per week</label>
              <span className="font-mono text-[12px] text-white tabular">{input.hoursPerWeek}h</span>
            </div>
            <input
              type="range" min={2} max={40} step={1}
              value={input.hoursPerWeek}
              onChange={(e) => setInput((s) => ({ ...s, hoursPerWeek: Number(e.target.value) }))}
              className="mt-2 w-full accent-plasma-400"
            />
            <div className="flex justify-between text-[9px] text-ink-600"><span>2h</span><span>40h</span></div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10.5px] uppercase tracking-wider text-ink-500">Weeks off</label>
              <input
                type="number" min={0} max={20}
                value={input.weeksOff}
                onChange={(e) => setInput((s) => ({ ...s, weeksOff: Math.max(0, Number(e.target.value)) }))}
                className="mt-1.5 h-8 w-full rounded-lg border border-white/10 bg-white/[0.03] px-2 text-[11.5px] text-white focus:border-white/25 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10.5px] uppercase tracking-wider text-ink-500">Start</label>
              <input
                type="date"
                value={input.startDate}
                onChange={(e) => setInput((s) => ({ ...s, startDate: e.target.value }))}
                className="mt-1.5 h-8 w-full rounded-lg border border-white/10 bg-white/[0.03] px-2 text-[11px] text-white focus:border-white/25 focus:outline-none"
              />
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-200">In scope</div>
          <div className="mt-3 grid grid-cols-3 gap-x-2 gap-y-3 text-center">
            {[
              [summary.chapters, "chapters"],
              [Math.round(summary.minutes / 60), "hours"],
              [plan.weeks.length, "weeks used"],
              [plan.placedChapters, "scheduled"],
              [`${plan.utilisation}%`, "weekly fill"],
              [`${Math.round((plan.totalMinutes / (plan.capacityMinutes || 1)) * 100)}%`, "of capacity"],
            ].map(([v, k]) => (
              <div key={String(k)}>
                <div className="font-mono text-[15px] text-white tabular">{v}</div>
                <div className="text-[9px] text-ink-500">{k}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-1.5">
            {summary.domains.map((d) => (
              <div key={d.id} className="flex items-center justify-between text-[10.5px]">
                <span className={TONE_TEXT[d.hue]}>{d.short}</span>
                <span className="font-mono text-ink-500">
                  {d.chapters} ch · {d.hours} h
                </span>
              </div>
            ))}
          </div>
          {roadmap && (
            <Link href={`/roadmaps/${roadmap.slug}`} className="mt-4 flex items-center gap-1 text-[10.5px] text-plasma-300 hover:text-plasma-200">
              Matching roadmap: {roadmap.title} <ArrowRight className="h-2.5 w-2.5" />
            </Link>
          )}
        </Card>
      </div>

      {/* output */}
      <div className="space-y-3">
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-200">Generated plan</div>
              <div className="mt-1 text-[11px] text-ink-500">
                Ends approximately{" "}
                <span className="text-ink-200">
                  {new Date(plan.endDate + "T00:00:00").toLocaleDateString("en", { month: "long", year: "numeric" })}
                </span>{" "}
                · {plan.totalChapters} chapters in scope
              </div>
            </div>
            <div className="min-w-[160px]">
              <div className="flex justify-between text-[10px] text-ink-500">
                <span>depth</span>
                <span className="font-mono">{Math.min(100, plan.utilisation)}%</span>
              </div>
              <Progress value={Math.min(100, plan.utilisation)} className="mt-1" height={5} tone={plan.utilisation > 110 ? "tachyon" : "gluon"} />
            </div>
          </div>

          {plan.warnings.length > 0 && (
            <div className="mt-4 space-y-2">
              {plan.warnings.map((w) => (
                <div key={w} className="flex items-start gap-2 rounded-xl border border-photon-400/25 bg-photon-400/[0.06] px-3 py-2.5">
                  <TriangleAlert className="mt-0.5 h-3 w-3 shrink-0 text-photon-400" />
                  <span className="text-[11px] leading-relaxed text-photon-200/90">{w}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-1.5">
          {visible.map((w) => (
            <Card key={w.week} className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-16 shrink-0">
                  <div className="font-mono text-[11px] text-white">W{w.week}</div>
                  <div className="text-[9.5px] text-ink-500">{w.label}</div>
                </div>
                <div className="min-w-0 flex-1">
                  {w.items.length === 0 ? (
                    <div className="text-[11px] text-ink-500">Revision and backlog clearance week.</div>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {w.items.map((i) => {
                        const ch = getChapter(i.id);
                        const dom = DOMAINS.find((d) => d.id === i.domain);
                        return ch ? (
                          <Link
                            key={i.id}
                            href={`/learn/${i.id}`}
                            className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-1 text-[10.5px] text-ink-300 transition-colors hover:border-white/25 hover:text-white"
                          >
                            <span className={cn("h-1 w-1 rounded-full", TONE_TEXT[dom?.hue ?? "plasma"])} />
                            {ch.title}
                            <span className="font-mono text-[9px] text-ink-600">{Math.round(i.minutes / 60)}h</span>
                          </Link>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-mono text-[10.5px] text-ink-300">{(w.totalMinutes / 60).toFixed(1)}h</div>
                  <div className="text-[9px] text-ink-600">of {input.hoursPerWeek}h</div>
                </div>
              </div>
              <Progress value={Math.min(100, (w.totalMinutes / (input.hoursPerWeek * 60)) * 100)} className="mt-2" height={2} />
            </Card>
          ))}
        </div>

        {plan.unplaced.length > 0 && (
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-200">Does not fit</div>
              <span className="font-mono text-[10px] text-photon-300">{plan.unplaced.length} chapters</span>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink-500">
              These are in scope but the calendar ran out. Nothing is hidden — shorten the scope, extend the track, or add hours.
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {plan.unplaced.map((c) => (
                <Link
                  key={c.id}
                  href={`/learn/${c.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-1 text-[10.5px] text-ink-400 transition-colors hover:border-white/25 hover:text-white"
                >
                  {c.title}
                  <span className="font-mono text-[9px] text-ink-600">{Math.round(c.minutes / 60)}h</span>
                </Link>
              ))}
            </div>
          </Card>
        )}

        {plan.weeks.length > 8 && (
          <div className="flex justify-center pt-1">
            <Btn variant="ghost" size="sm" onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Collapse" : `Show all ${plan.weeks.length} weeks`}
            </Btn>
          </div>
        )}

        <div className="grid gap-2 sm:grid-cols-3">
          {[
            { icon: Clock, t: "Honest capacity", d: "The plan never schedules more than you said you have." },
            { icon: Target, t: "Dependency-aware", d: "Prerequisites are placed before the chapters that need them." },
            { icon: BookOpen, t: "Editable", d: "Change one number and the entire plan re-flows." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-3">
              <Icon className="h-3 w-3 text-ink-500" />
              <div className="mt-1.5 text-[11px] font-medium text-ink-200">{t}</div>
              <div className="mt-0.5 text-[10px] leading-relaxed text-ink-500">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
