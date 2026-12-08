"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, Copy, Check, Sigma, ArrowRight, Printer } from "lucide-react";
import { ALL_FORMULAS, DOMAINS, type FormulaEntry } from "@/data/curriculum";
import { Tex } from "@/components/ui/Tex";
import { Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export function FormulaExplorer() {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState("all");
  const [copied, setCopied] = useState<string | null>(null);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return ALL_FORMULAS.filter((f) => {
      if (domain !== "all" && f.domain !== domain) return false;
      if (!t) return true;
      return (f.name + " " + f.chapterTitle + " " + f.latex + " " + f.note).toLowerCase().includes(t);
    });
  }, [q, domain]);

  const grouped = useMemo(() => {
    const g: Record<string, FormulaEntry[]> = {};
    for (const f of list) (g[f.domain] ??= []).push(f);
    return g;
  }, [list]);

  function copy(f: FormulaEntry) {
    navigator.clipboard?.writeText(f.latex);
    setCopied(f.name + f.chapterId);
    setTimeout(() => setCopied(null), 1400);
  }

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 border-b border-white/[0.06] bg-ink-950/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search formulas — try “escape”, “torque”, “Doppler”, “Gauss”…"
            className="h-9 w-full rounded-full border border-white/10 bg-white/[0.03] pl-9 pr-4 text-[13px] text-white placeholder:text-ink-500 focus:border-white/25 focus:outline-none"
          />
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1 text-[11px] text-ink-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <Printer className="h-3 w-3" /> Print {domain === "all" ? "all" : "this domain"}
          </button>
          <span className="text-[10.5px] text-ink-600">{list.length} on the sheet</span>
        </div>
        <div className="no-scrollbar mt-2.5 flex gap-1 overflow-x-auto">
          <button
            onClick={() => setDomain("all")}
            className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px]", domain === "all" ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200")}
          >
            All
          </button>
          {DOMAINS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDomain(d.id)}
              className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px]", domain === d.id ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200")}
            >
              {d.short}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 text-[11.5px] text-ink-500 no-print">{list.length} formulas</div>

      <div className="printable mt-5 space-y-10">
        {DOMAINS.filter((d) => grouped[d.id]?.length).map((d) => (
          <section key={d.id} id={d.id}>
            <div className="mb-3 flex items-center gap-2">
              <h2 className={cn("display text-xl", TONE_TEXT[d.hue])}>{d.title}</h2>
              <span className="font-mono text-[10.5px] text-ink-500">{grouped[d.id].length}</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {grouped[d.id].map((f) => {
                const key = f.name + f.chapterId;
                return (
                  <div key={key} className="group relative rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-white/[0.012] p-4 transition-colors hover:border-white/18">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[11.5px] font-medium text-ink-200">{f.name}</div>
                      <button
                        onClick={() => copy(f)}
                        className="shrink-0 text-ink-600 opacity-0 transition-opacity hover:text-ink-200 group-hover:opacity-100"
                        aria-label="Copy LaTeX"
                      >
                        {copied === key ? <Check className="h-3 w-3 text-gluon-400" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                    <div className="mt-2.5 overflow-x-auto rounded-lg border border-white/[0.05] bg-ink-950/50 px-3 py-2.5">
                      <Tex block className="!my-0 text-ink-50">{f.latex}</Tex>
                    </div>
                    <p className="mt-2 text-[10.5px] leading-relaxed text-ink-500">{f.note}</p>
                    <Link
                      href={`/learn/${f.chapterId}?stage=3`}
                      className="mt-2.5 inline-flex items-center gap-1 text-[10px] text-ink-500 transition-colors hover:text-plasma-300"
                    >
                      {f.chapterTitle} <ArrowRight className="h-2.5 w-2.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-white/10 py-20 text-center">
          <Sigma className="h-5 w-5 text-ink-500" />
          <p className="text-sm text-ink-400">No formula matches “{q}”.</p>
          <button onClick={() => { setQ(""); setDomain("all"); }} className="mt-2 rounded-full border border-white/12 px-4 py-1.5 text-[12px] text-ink-200 hover:border-white/25">
            Clear search
          </button>
        </div>
      )}

      <div className="mt-12 flex flex-wrap items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 text-[12px] text-ink-400">
        <Sigma className="h-3.5 w-3.5" />
        Every formula is rendered live with KaTeX and copies as LaTeX source — paste it into your own notes.
      </div>
    </div>
  );
}
