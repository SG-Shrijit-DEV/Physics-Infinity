"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft, Hash, Sparkles, BookOpen, Sigma, FlaskConical } from "lucide-react";
import { CHAPTERS, ALL_FORMULAS } from "@/data/curriculum";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { BOOKS } from "@/data/library";
import { SIMS } from "@/data/sims";
import { ENTRIES } from "@/data/encyclopedia";
import { ROADMAPS } from "@/data/roadmaps";

interface Result {
  id: string;
  title: string;
  sub: string;
  href: string;
  kind: "Chapter" | "Formula" | "Page" | "Book" | "Simulation" | "Concept" | "Roadmap";
}

const KIND_ICON = {
  Chapter: BookOpen,
  Formula: Sigma,
  Page: Hash,
  Book: BookOpen,
  Simulation: FlaskConical,
  Concept: Sparkles,
  Roadmap: Hash,
};

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Reset the query as part of responding to the open event (an event handler, not
  // a synchronous effect body), then focus the field once it is mounted.
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) {
      setQ("");
      setSel(0);
    }
  }

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  const all = useMemo<Result[]>(() => {
    const chapters: Result[] = CHAPTERS.map((c) => ({
      id: c.id,
      title: c.title,
      sub: `Chapter · ${c.ideas[0]?.slice(0, 60) ?? ""}`,
      href: `/learn/${c.id}`,
      kind: "Chapter",
    }));
    const pages: Result[] = NAV.map((n) => ({
      id: n.href,
      title: n.label,
      sub: n.desc ?? "Page",
      href: n.href,
      kind: "Page",
    }));
    const formulas: Result[] = ALL_FORMULAS.slice(0, 300).map((f) => ({
      id: `${f.chapterId}-${f.name}`,
      title: f.name,
      sub: `Formula · ${f.chapterTitle}`,
      href: `/formulas#${f.chapterId}`,
      kind: "Formula",
    }));
    const books: Result[] = BOOKS.map((b) => ({
      id: b.id,
      title: b.title,
      sub: `Book · ${b.author}`,
      href: `/library/${b.id}`,
      kind: "Book",
    }));
    const sims: Result[] = SIMS.map((s) => ({
      id: s.slug,
      title: s.title,
      sub: `Simulation · ${s.blurb.slice(0, 50)}`,
      href: `/simulations/${s.slug}`,
      kind: "Simulation",
    }));
    const concepts: Result[] = ENTRIES.map((e) => ({
      id: `c-${e.id}`,
      title: e.term,
      sub: `Concept · ${e.short.slice(0, 58)}`,
      href: `/encyclopedia#${e.id}`,
      kind: "Concept",
    }));
    const roadmaps: Result[] = ROADMAPS.map((r) => ({
      id: `r-${r.slug}`,
      title: r.title,
      sub: `Roadmap · ${r.duration} · ${r.weeklyLoad}/week`,
      href: `/roadmaps/${r.slug}`,
      kind: "Roadmap",
    }));
    return [...pages, ...chapters, ...roadmaps, ...concepts, ...formulas, ...books, ...sims];
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) {
      return [
        ...all.filter((r) => r.kind === "Page").slice(0, 7),
        ...all.filter((r) => r.kind === "Chapter").slice(0, 8),
      ];
    }
    const terms = t.split(/\s+/).filter(Boolean);
    const scored = all
      .map((r) => {
        const title = r.title.toLowerCase();
        const hay = `${title} ${r.sub.toLowerCase()}`;
        if (!terms.every((term) => hay.includes(term))) return { r, score: 0 };
        let score = 0;
        if (title.startsWith(t)) score += 100;
        if (title.includes(t)) score += 60;
        else score += 20;
        score += terms.filter((term) => title.includes(term)).length * 10;
        if (hay.includes(t)) score += 25;
        if (r.kind === "Chapter") score += 6;
        return { r, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 14);
    return scored.map((s) => s.r);
  }, [q, all]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSel((s) => Math.min(results.length - 1, s + 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((s) => Math.max(0, s - 1));
      }
      if (e.key === "Enter" && results[sel]) {
        router.push(results[sel].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, sel, router, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl animate-scale-in overflow-hidden rounded-2xl border border-white/12 bg-ink-900/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3.5">
          <Search className="h-4 w-4 text-ink-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            placeholder="Search chapters, formulas, books, simulations…"
            className="flex-1 bg-transparent text-[15px] text-white placeholder:text-ink-500 focus:outline-none"
          />
          <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-ink-400">ESC</kbd>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
              <Sparkles className="h-5 w-5 text-ink-500" />
              <p className="text-sm text-ink-400">No match. Try “rotational”, “Gauss”, “Pathfinder”, “Doppler”.</p>
            </div>
          ) : (
            results.map((r, i) => {
              const Icon = KIND_ICON[r.kind];
              return (
                <button
                  key={r.id + r.kind}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => {
                    router.push(r.href);
                    onClose();
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    i === sel ? "bg-white/[0.07]" : "hover:bg-white/[0.04]",
                  )}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/8 bg-white/[0.03] text-ink-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] text-ink-100">{r.title}</span>
                    <span className="block truncate text-[11px] text-ink-500">{r.sub}</span>
                  </span>
                  <span className="shrink-0 text-[10px] uppercase tracking-wider text-ink-500">{r.kind}</span>
                  {i === sel && <CornerDownLeft className="h-3 w-3 shrink-0 text-ink-400" />}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/8 px-4 py-2 text-[10.5px] text-ink-500">
          <span>{all.length} indexed items</span>
          <span className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
          </span>
        </div>
      </div>
    </div>
  );
}
