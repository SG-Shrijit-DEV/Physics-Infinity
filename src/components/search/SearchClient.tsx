"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, BookOpen, Sigma, Book, FlaskConical, Layers, Compass } from "lucide-react";
import { CHAPTERS, ALL_FORMULAS, DOMAINS } from "@/data/curriculum";
import { BOOKS } from "@/data/library";
import { SIMS } from "@/data/sims";
import { ENTRIES } from "@/data/encyclopedia";
import { ROADMAPS } from "@/data/roadmaps";
import { SectionLabel, Chip } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

interface Hit {
  kind: "Chapter" | "Formula" | "Book" | "Simulation" | "Concept" | "Roadmap";
  title: string;
  sub: string;
  href: string;
  score: number;
}

export function SearchClient() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [kind, setKind] = useState<string>("All");

  const all = useMemo<Hit[]>(() => {
    const h: Hit[] = [];
    CHAPTERS.forEach((c) =>
      h.push({
        kind: "Chapter",
        title: c.title,
        sub: `${DOMAINS.find((d) => d.id === c.domain)?.short} · ${c.blurb} · ${c.tags.join(" ")}`,
        href: `/learn/${c.id}`,
        score: 0,
      }),
    );
    ALL_FORMULAS.forEach((f) =>
      h.push({ kind: "Formula", title: f.name, sub: `${f.chapterTitle} · ${f.note}`, href: `/formulas#${f.chapterId}`, score: 0 }),
    );
    BOOKS.forEach((b) => h.push({ kind: "Book", title: b.title, sub: `${b.author} · ${b.category}`, href: `/library/${b.id}`, score: 0 }));
    SIMS.forEach((s) => h.push({ kind: "Simulation", title: s.title, sub: s.blurb, href: `/simulations/${s.slug}`, score: 0 }));
    ENTRIES.forEach((e) => h.push({ kind: "Concept", title: e.term, sub: e.short, href: `/encyclopedia#${e.id}`, score: 0 }));
    ROADMAPS.forEach((r) => h.push({ kind: "Roadmap", title: r.title, sub: `${r.audience} · ${r.duration} · ${r.promise}`, href: `/roadmaps/${r.slug}`, score: 0 }));
    return h;
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    // Word-order independent: every word must appear somewhere, so "law gauss" finds Gauss's law.
    const terms = t.split(/\s+/).filter(Boolean);
    return all
      .filter((h) => kind === "All" || h.kind === kind)
      .map((h) => {
        const title = h.title.toLowerCase();
        const sub = h.sub.toLowerCase();
        const hay = `${title} ${sub}`;
        if (!terms.every((term) => hay.includes(term))) return { ...h, score: 0 };
        let score = 0;
        if (title === t) score += 200;
        else if (title.startsWith(t)) score += 120;
        else if (terms.every((term) => title.includes(term))) score += 80;
        else if (title.includes(t)) score += 70;
        else score += 35;
        // Reward titles that cover more of the query over titles that merely mention it once.
        score += terms.filter((term) => title.includes(term)).length * 12;
        if (sub.includes(t)) score += 25;
        if (h.kind === "Chapter") score += 8;
        return { ...h, score };
      })
      .filter((h) => h.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 60);
  }, [q, kind, all]);

  const grouped = useMemo(() => {
    const g: Record<string, Hit[]> = {};
    for (const r of results) (g[r.kind] ??= []).push(r);
    return g;
  }, [results]);

  const KIND_ICON = { Chapter: Layers, Formula: Sigma, Book: Book, Simulation: FlaskConical, Concept: BookOpen, Roadmap: Compass };

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Search</SectionLabel>
      <h1 className="display mt-5 text-[clamp(2rem,4.6vw,3.2rem)] text-white">Search the whole universe</h1>

      <div className="mt-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
            placeholder="Chapters, concepts, formulas, books, simulations, roadmaps…"
            className="h-13 w-full rounded-2xl border border-white/12 bg-white/[0.03] pl-11 pr-4 text-[15px] text-white placeholder:text-ink-500 focus:border-white/30 focus:outline-none"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["All", "Chapter", "Concept", "Formula", "Book", "Simulation", "Roadmap"].map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] transition-colors",
                kind === k ? "border-white/25 bg-white/[0.08] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
              )}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {q.trim() === "" ? (
        <div className="mt-10 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
          <div className="text-[12px] font-medium text-ink-200">Try</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["torque", "Gauss", "escape velocity", "interference", "Irodov", "Pathfinder", "entropy", "Bohr", "relativity", "Doppler"].map((s) => (
              <button key={s} onClick={() => setQ(s)} className="rounded-full border border-white/8 px-2.5 py-1 text-[11px] text-ink-300 hover:border-white/25 hover:text-white">
                {s}
              </button>
            ))}
          </div>
          <div className="mt-5 text-[11px] text-ink-500">
            {all.length} indexed items across chapters, encyclopedia concepts, formulas, books, simulations and roadmaps.
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <div className="text-[11.5px] text-ink-500">
            {results.length}
            {results.length === 60 ? "+" : ""} results for “{q.trim()}”
            {kind !== "All" && ` in ${kind.toLowerCase()}s`}
          </div>
          <div className="mt-5 space-y-7">
            {Object.entries(grouped).map(([k, items]) => {
              const Icon = KIND_ICON[k as keyof typeof KIND_ICON] ?? Layers;
              return (
                <section key={k}>
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-3 w-3 text-ink-500" />
                    <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-300">{k}</h2>
                    <Chip tone="neutral">{items.length}</Chip>
                  </div>
                  <div className="space-y-1">
                    {items.map((r, i) => (
                      <Link key={r.title + i} href={r.href} className="block rounded-xl border border-transparent px-3.5 py-2.5 transition-colors hover:border-white/10 hover:bg-white/[0.03]">
                        <div className="text-[12.5px] text-ink-100">{r.title}</div>
                        <div className="mt-0.5 line-clamp-1 text-[11px] text-ink-500">{r.sub}</div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
            {results.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center">
                <p className="text-[13px] text-ink-400">Nothing matched. Try a shorter or more general term.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
