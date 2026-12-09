"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ExternalLink, BookOpen, ArrowRight, Download } from "lucide-react";
import { BOOKS, CATEGORIES } from "@/data/library";
import { Chip, Card } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

const LEVELS = ["All", "Class 9-10", "Class 11-12", "JEE", "Olympiad", "University"];

export function LibraryBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [level, setLevel] = useState("All");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return BOOKS.filter((b) => {
      if (cat !== "All" && b.category !== cat) return false;
      if (level !== "All" && b.level !== level) return false;
      if (!t) return true;
      return (b.title + " " + b.author + " " + b.tags.join(" ") + " " + b.blurb).toLowerCase().includes(t);
    });
  }, [q, cat, level]);

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 border-b border-white/[0.06] bg-ink-950/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title, author or topic…"
              className="h-9 w-full rounded-full border border-white/10 bg-white/[0.03] pl-9 pr-4 text-[13px] text-white placeholder:text-ink-500 focus:border-white/25 focus:outline-none"
            />
          </div>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="h-9 rounded-full border border-white/10 bg-ink-900 px-3 text-[12.5px] text-ink-200 focus:border-white/25 focus:outline-none"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>{l === "All" ? "All levels" : l}</option>
            ))}
          </select>
        </div>
        <div className="no-scrollbar mt-2.5 flex gap-1 overflow-x-auto">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-[11px] transition-colors",
                cat === c ? "bg-white/[0.09] text-white" : "text-ink-400 hover:text-ink-200",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 text-[11.5px] text-ink-500">
        {list.length} resource{list.length === 1 ? "" : "s"} · every link is free and legally hosted by its publisher
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((b) => (
          <Card key={b.id} hover className="flex h-full flex-col p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <Chip tone={b.level === "Olympiad" ? "tachyon" : b.level === "University" ? "quark" : b.level === "JEE" ? "photon" : "plasma"}>
                  {b.level}
                </Chip>
                <Chip tone="neutral">{b.category}</Chip>
              </div>
              {b.pdf && <Download className="h-3.5 w-3.5 shrink-0 text-gluon-400" />}
            </div>

            <h3 className="mt-3.5 text-[14.5px] font-medium leading-snug text-white">{b.title}</h3>
            <div className="mt-1 text-[11.5px] text-ink-400">{b.author}</div>
            <p className="mt-2.5 flex-1 text-[12px] leading-relaxed text-ink-400">{b.why ?? b.blurb}</p>

            {b.chapters && (
              <div className="mt-3 flex flex-wrap gap-1">
                {b.chapters.slice(0, 3).map((c) => (
                  <span key={c} className="rounded border border-white/8 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-ink-400">{c}</span>
                ))}
              </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
              <Link href={`/library/${b.id}`} className="text-[11.5px] text-plasma-300 hover:text-plasma-200">
                Details
              </Link>
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] text-ink-200 transition-colors hover:border-white/30 hover:text-white"
              >
                {b.pdf ? "Open PDF" : "Open"} <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </Card>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-white/10 py-20 text-center">
          <BookOpen className="h-5 w-5 text-ink-500" />
          <p className="text-sm text-ink-400">No resource matches that search.</p>
          <button onClick={() => { setQ(""); setCat("All"); setLevel("All"); }} className="mt-2 rounded-full border border-white/12 px-4 py-1.5 text-[12px] text-ink-200 hover:border-white/25">
            Reset filters
          </button>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
        <h3 className="text-[13px] font-medium text-white">A note on copyright</h3>
        <p className="mt-2 max-w-3xl text-[12px] leading-relaxed text-ink-400">
          Everything here links to material the publisher or author has made publicly available — NCERT textbooks,
          official JEE and olympiad archives, MIT OpenCourseWare, the Feynman Lectures site, OpenStax, NPTEL and
          Internet Archive lending copies. We do not host or mirror copyrighted files. If you want to study a
          commercial book such as Irodov or Pathfinder, buy it or borrow it — a book you own is a book you will use.
        </p>
        <Link href="/learn" className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-plasma-300 hover:text-plasma-200">
          Pair a book with its chapter <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
