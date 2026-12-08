"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Calculator, Search, Check, Sparkles, Shuffle, Trophy, Clock, ArrowRight, X } from "lucide-react";
import { CHAPTERS, DOMAINS } from "@/data/curriculum";
import { STAGES } from "@/data/questions/stages";
import { Chip, Card } from "@/components/ui/Primitives";
import { Btn } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const LENGTHS = [5, 10, 15, 25, 40];

export function PracticeBuilder({ initialChapter, initialStage }: { initialChapter?: string; initialStage?: number }) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(initialChapter ? [initialChapter] : []);
  const [stage, setStage] = useState(initialStage ?? 6);
  const [count, setCount] = useState(10);
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<string>("all");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return CHAPTERS.filter((c) => {
      if (domain !== "all" && c.domain !== domain) return false;
      if (!t) return true;
      return (c.title + " " + c.tags.join(" ")).toLowerCase().includes(t);
    });
  }, [q, domain]);

  const groupByExam = [
    { label: "Concept", stages: [4, 7], tone: "gluon" },
    { label: "Numericals", stages: [5, 6], tone: "plasma" },
    { label: "Exam level", stages: [8, 9, 10], tone: "photon" },
    { label: "Olympiad", stages: [11, 12], tone: "tachyon" },
  ] as const;

  function start(timed = false, limitMinutes?: number) {
    const chs = selected.length ? selected : ["kinematics-1d"];
    const params = new URLSearchParams({
      chapters: chs.join(","),
      stage: String(stage),
      n: String(count),
      seed: Math.random().toString(36).slice(2, 8),
    });
    if (timed) {
      params.set("mode", "timed");
      if (limitMinutes) params.set("limit", String(limitMinutes));
    }
    router.push(`/practice/run?${params.toString()}`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      {/* chapter picker */}
      <div className="space-y-4">
        <Card className="p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Find a chapter…"
                className="h-9 w-full rounded-full border border-white/10 bg-white/[0.03] pl-9 pr-4 text-[13px] text-white placeholder:text-ink-500 focus:border-white/25 focus:outline-none"
              />
            </div>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="h-9 rounded-full border border-white/10 bg-ink-900 px-3 text-[12.5px] text-ink-200 focus:border-white/25 focus:outline-none"
            >
              <option value="all">All domains</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>{d.short}</option>
              ))}
            </select>
          </div>
        </Card>

        <div className="max-h-[560px] overflow-y-auto rounded-3xl border border-white/8 bg-white/[0.015] p-2">
          <div className="grid gap-1 sm:grid-cols-2">
            {list.map((c) => {
              const on = selected.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => setSelected((s) => (on ? s.filter((x) => x !== c.id) : [...s, c.id]))}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors",
                    on ? "border-plasma-400/40 bg-plasma-500/[0.1]" : "border-transparent hover:bg-white/[0.04]",
                  )}
                >
                  <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded border", on ? "border-plasma-400 bg-plasma-500 text-white" : "border-white/15")}>
                    {on && <Check className="h-2.5 w-2.5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] text-ink-100">{c.title}</span>
                    <span className="block truncate text-[10.5px] text-ink-500">{DOMAINS.find((d) => d.id === c.domain)?.short} · level {c.level}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {list.length === 0 && <p className="px-4 py-10 text-center text-[12.5px] text-ink-500">No chapter matches that search.</p>}
        </div>
      </div>

      {/* config */}
      <div className="space-y-3">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Selected chapters</span>
            <span className="font-mono text-[11px] text-plasma-300">{selected.length || "auto"}</span>
          </div>
          {selected.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {selected.map((id) => {
                const c = CHAPTERS.find((x) => x.id === id);
                return (
                  <button
                    key={id}
                    onClick={() => setSelected((s) => s.filter((x) => x !== id))}
                    className="group inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-ink-200 hover:border-tachyon-400/40"
                  >
                    {c?.title}
                    <X className="h-2.5 w-2.5 text-ink-500 group-hover:text-tachyon-400" />
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">
              Pick one or more chapters, or leave empty and we&apos;ll use a fundamentals chapter.
            </p>
          )}
        </Card>

        <Card className="p-5">
          <span className="eyebrow">Difficulty stage</span>
          <div className="mt-3 space-y-2">
            {groupByExam.map((g) => (
              <div key={g.label}>
                <div className="mb-1 text-[10px] uppercase tracking-wider text-ink-500">{g.label}</div>
                <div className="flex flex-wrap gap-1">
                  {g.stages.map((n) => (
                    <button
                      key={n}
                      onClick={() => setStage(n)}
                      className={cn(
                        "rounded-lg border px-2 py-1 text-[11px] transition-colors",
                        stage === n ? "border-white/30 bg-white/[0.1] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
                      )}
                    >
                      {STAGES[n - 1].name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <span className="eyebrow">Length</span>
          <div className="mt-3 flex gap-1.5">
            {LENGTHS.map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={cn(
                  "h-8 flex-1 rounded-lg border text-[12px] transition-colors",
                  count === n ? "border-white/30 bg-white/[0.1] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-2">
          <Btn onClick={() => start(false)} className="w-full" size="lg">
            <Calculator className="h-4 w-4" /> Start practice
          </Btn>
          <Btn onClick={() => start(true)} variant="outline" className="w-full">
            <Clock className="h-4 w-4" /> Timed, untimed clock
          </Btn>
          <div className="grid grid-cols-3 gap-1.5">
            {[15, 30, 60].map((m) => (
              <button
                key={m}
                onClick={() => start(true, m)}
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-white/10 text-[11px] text-ink-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Clock className="h-2.5 w-2.5" /> {m} min
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-[11px] leading-relaxed text-ink-500">
          <div className="mb-1.5 flex items-center gap-1.5 text-ink-300">
            <Sparkles className="h-3 w-3" /> How answers are made
          </div>
          Numerical answers are computed from physical formulas with randomised inputs, so they are exact to the
          rounding shown. Conceptual questions come from a curated bank with written explanations.
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Trophy, k: "XP", v: "+12 / correct" },
            { icon: Shuffle, k: "Variants", v: "fresh each run" },
            { icon: ArrowRight, k: "Feedback", v: "instant" },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="rounded-xl border border-white/8 bg-white/[0.02] px-2.5 py-2 text-center">
              <Icon className="mx-auto h-3 w-3 text-ink-500" />
              <div className="mt-1 text-[10px] text-ink-500">{k}</div>
              <div className="text-[10.5px] text-ink-200">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
