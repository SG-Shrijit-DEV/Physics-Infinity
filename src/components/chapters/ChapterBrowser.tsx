"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ArrowRight, CheckCircle2, Circle, Layers, BookOpen } from "lucide-react";
import { CHAPTERS, DOMAINS, EXAM_LABEL, LEVEL_LABEL, chaptersByDomain, type ClassTag } from "@/data/curriculum";
import { Chip, Card, TONE_TEXT, Progress } from "@/components/ui/Primitives";
import { useLearner } from "@/components/providers/LearnerProvider";
import { chapterPct } from "@/lib/state";
import { cn } from "@/lib/cn";

const CLASSES: (ClassTag | "All")[] = ["All", "10", "11", "12", "Olympiad", "University"];

export function ChapterBrowser({ initialDomain }: { initialDomain?: string }) {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<string>(initialDomain ?? "all");
  const [cls, setCls] = useState<(ClassTag | "All")>("All");
  const [status, setStatus] = useState<"all" | "new" | "progress" | "done">("all");
  const [sort, setSort] = useState<"path" | "quick" | "hard">("path");
  const { state } = useLearner();

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const filtered = CHAPTERS.filter((c) => {
      if (domain !== "all" && c.domain !== domain) return false;
      if (cls !== "All" && c.classTag !== cls) return false;
      if (status !== "all") {
        const pct = chapterPct(state.chapters[c.id]);
        if (status === "new" && pct > 0) return false;
        if (status === "progress" && (pct === 0 || pct >= 80)) return false;
        if (status === "done" && pct < 80) return false;
      }
      if (!t) return true;
      return [c.title, c.blurb, ...c.tags, ...c.ideas].join(" ").toLowerCase().includes(t);
    });
    if (sort === "quick") return [...filtered].sort((a, b) => a.minutes - b.minutes);
    if (sort === "hard") return [...filtered].sort((a, b) => b.level - a.level || b.minutes - a.minutes);
    // "path" keeps curriculum order, which is the recommended sequence
    return filtered;
  }, [q, domain, cls, status, sort, state.chapters]);

  const grouped = useMemo(() => {
    const g: Record<string, typeof CHAPTERS> = {};
    for (const c of list) {
      (g[c.domain] ??= []).push(c);
    }
    return g;
  }, [list]);

  return (
    <div>
      {/* filters */}
      <div className="sticky top-16 z-20 -mx-4 border-b border-white/[0.06] bg-ink-950/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search chapters, concepts, formulas…"
              className="h-9 w-full rounded-full border border-white/10 bg-white/[0.03] pl-9 pr-4 text-[13px] text-white placeholder:text-ink-500 focus:border-white/25 focus:outline-none"
            />
          </div>
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {CLASSES.map((c) => (
              <button
                key={c}
                onClick={() => setCls(c)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] transition-colors",
                  cls === c
                    ? "border-white/25 bg-white/[0.09] text-white"
                    : "border-white/8 text-ink-400 hover:border-white/15 hover:text-ink-200",
                )}
              >
                {c === "All" ? "All levels" : c === "Olympiad" || c === "University" ? c : `Class ${c}`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {([
            ["all", "Everything"],
            ["new", "Not started"],
            ["progress", "In progress"],
            ["done", "Mastered"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setStatus(id)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                status === id ? "border-plasma-400/40 bg-plasma-500/[0.12] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
              )}
            >
              {label}
            </button>
          ))}
          <span className="mx-1 h-3 w-px bg-white/10" />
          {([
            ["path", "Path order"],
            ["quick", "Shortest first"],
            ["hard", "Hardest first"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSort(id)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] transition-colors",
                sort === id ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="no-scrollbar mt-2.5 flex items-center gap-1 overflow-x-auto">
          <button
            onClick={() => setDomain("all")}
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition-colors",
              domain === "all" ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200",
            )}
          >
            All domains
          </button>
          {DOMAINS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDomain(d.id)}
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition-colors",
                domain === d.id ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200",
              )}
            >
              {d.short}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11.5px] text-ink-500">
        <span>
          {list.length} chapter{list.length === 1 ? "" : "s"}
          {q && ` matching “${q}”`}
        </span>
        <span className="flex items-center gap-1.5">
          <Layers className="h-3 w-3" /> one tree, no class silos
        </span>
      </div>

      {/* grouped list */}
      <div className="mt-6 space-y-12">
        {DOMAINS.filter((d) => grouped[d.id]?.length).map((d) => (
          <section key={d.id} id={d.id}>
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="display text-2xl text-white">{d.title}</h2>
                  <span className={cn("font-mono text-[11px]", TONE_TEXT[d.hue])}>{chaptersByDomain(d.id).length}</span>
                </div>
                <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-ink-400">{d.blurb}</p>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {grouped[d.id].map((c) => {
                const p = chapterPct(state.chapters[c.id]);
                return (
                  <Link key={c.id} href={`/learn/${c.id}`} className="group">
                    <Card hover className="h-full p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[13.5px] font-medium leading-snug text-white group-hover:text-plasma-200">
                          {c.title}
                        </h3>
                        {p >= 80 ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-gluon-400" />
                        ) : p > 0 ? (
                          <span className="shrink-0 font-mono text-[10.5px] text-plasma-300">{p}%</span>
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 text-ink-600" />
                        )}
                      </div>
                      <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-ink-400">{c.blurb}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <Chip tone="neutral">{c.classTag === "Olympiad" || c.classTag === "University" ? c.classTag : `Cl ${c.classTag}`}</Chip>
                        <Chip tone={c.level >= 4 ? "tachyon" : c.level === 3 ? "photon" : "plasma"}>{LEVEL_LABEL[c.level]}</Chip>
                        {c.exams.includes("jee-adv") && <Chip tone="quark">JEE Adv</Chip>}
                        {c.exams.includes("inpho") && <Chip tone="tachyon">Olympiad</Chip>}
                      </div>
                      {p > 0 && <Progress value={p} className="mt-3" height={3} />}
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-white/10 py-20 text-center">
          <BookOpen className="h-5 w-5 text-ink-500" />
          <p className="text-sm text-ink-400">Nothing matches that filter. Try clearing the search.</p>
          <button
            onClick={() => { setQ(""); setDomain("all"); setCls("All"); setStatus("all"); setSort("path"); }}
            className="mt-2 rounded-full border border-white/12 px-4 py-1.5 text-[12px] text-ink-200 hover:border-white/25"
          >
            Reset filters
          </button>
        </div>
      )}

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-6 py-5">
        <div>
          <div className="text-[13px] font-medium text-white">Not sure where to start?</div>
          <div className="mt-0.5 text-[12px] text-ink-400">Let a roadmap choose the order for you.</div>
        </div>
        <Link href="/roadmaps" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-semibold text-ink-950">
          Open roadmaps <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <p className="mt-6 text-center text-[11px] text-ink-600">
        Exam tags: {Object.values(EXAM_LABEL).join(" · ")}
      </p>
    </div>
  );
}
