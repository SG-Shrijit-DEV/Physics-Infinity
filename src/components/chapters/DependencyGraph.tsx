"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleDot, Layers, GitBranch } from "lucide-react";
import { CHAPTERS, DOMAINS, chapter as getChapter } from "@/data/curriculum";
import type { Chapter } from "@/data/curriculum/types";
import { useLearner } from "@/components/providers/LearnerProvider";
import { chapterPct } from "@/lib/state";
import { cn } from "@/lib/cn";

const HUE_HEX: Record<string, string> = {
  plasma: "#5b8dff",
  photon: "#f7b955",
  gluon: "#4edbb0",
  quark: "#bf7dff",
  tachyon: "#ff7d9d",
};

interface Node {
  ch: Chapter;
  x: number;
  y: number;
  depth: number;
}

export function DependencyGraph() {
  const { state } = useLearner();
  const [active, setActive] = useState<string | null>(null);

  const { nodes, edges } = useMemo(() => {
    // depth = longest prerequisite chain
    const depth = new Map<string, number>();
    const byId = new Map(CHAPTERS.map((c) => [c.id, c]));
    const calc = (id: string, stack = new Set<string>()): number => {
      if (depth.has(id)) return depth.get(id)!;
      if (stack.has(id)) return 0;
      const c = byId.get(id);
      if (!c) return 0;
      stack.add(id);
      const d = c.prereqs.length === 0 ? 0 : 1 + Math.max(...c.prereqs.map((p) => calc(p, new Set(stack))));
      stack.delete(id);
      depth.set(id, d);
      return d;
    };
    CHAPTERS.forEach((c) => calc(c.id));

    const maxDepth = Math.max(...CHAPTERS.map((c) => depth.get(c.id) ?? 0));
    const cols = maxDepth + 1;
    const colOf = (c: Chapter) => depth.get(c.id) ?? 0;
    // bucket by depth, order by domain then level
    const buckets = new Map<number, Chapter[]>();
    for (const c of CHAPTERS) {
      const d = colOf(c);
      const b = buckets.get(d) ?? [];
      b.push(c);
      buckets.set(d, b);
    }
    const W = 1320;
    const H = 620;
    const nodes: Node[] = [];
    for (let d = 0; d < cols; d++) {
      const list = (buckets.get(d) ?? []).sort(
        (a, b) => DOMAINS.findIndex((x) => x.id === a.domain) - DOMAINS.findIndex((x) => x.id === b.domain) || a.level - b.level,
      );
      list.forEach((ch, i) => {
        nodes.push({
          ch,
          x: 40 + (d / Math.max(1, cols - 1)) * (W - 80),
          y: list.length === 1 ? H / 2 : 36 + (i / (list.length - 1)) * (H - 72),
          depth: d,
        });
      });
    }
    const pos = new Map(nodes.map((n) => [n.ch.id, n]));
    const edges: { from: Node; to: Node; key: string }[] = [];
    for (const n of nodes) {
      for (const p of n.ch.prereqs) {
        const pn = pos.get(p);
        if (pn) edges.push({ from: pn, to: n, key: `${p}->${n.ch.id}` });
      }
    }
    return { nodes, edges };
  }, []);

  const activeNode = active ? nodes.find((n) => n.ch.id === active) : null;

  /** full ancestor chain of the active node */
  const chain = useMemo(() => {
    if (!active) return new Set<string>();
    const out = new Set<string>();
    const walk = (id: string) => {
      const c = getChapter(id);
      if (!c) return;
      for (const p of c.prereqs) {
        if (out.has(p)) continue;
        out.add(p);
        walk(p);
      }
    };
    walk(active);
    return out;
  }, [active]);

  const downstream = useMemo(() => {
    if (!active) return new Set<string>();
    const out = new Set<string>();
    let frontier = [active];
    while (frontier.length) {
      const next: string[] = [];
      for (const c of CHAPTERS) {
        if (c.prereqs.some((p) => frontier.includes(p)) && !out.has(c.id)) {
          out.add(c.id);
          next.push(c.id);
        }
      }
      frontier = next;
    }
    return out;
  }, [active]);

  // Chapters whose prerequisites are all mastered but which the learner has not started.
  const readyNow = useMemo(() => {
    return CHAPTERS.filter((c) => {
      if (chapterPct(state.chapters[c.id]) > 0) return false;
      return c.prereqs.every((p) => chapterPct(state.chapters[p]) >= 80);
    });
  }, [state.chapters]);

  const dim = (id: string) => {
    if (!active) return false;
    return !(id === active || chain.has(id) || downstream.has(id));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-y border-white/[0.07] py-3">
        {DOMAINS.map((d) => (
          <span key={d.id} className="flex items-center gap-1.5 text-[10.5px] text-ink-400">
            <span className="h-2 w-2 rounded-full" style={{ background: HUE_HEX[d.hue] }} />
            {d.short}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5 text-[10.5px] text-ink-500">
          <GitBranch className="h-3 w-3" /> {nodes.length} chapters · {edges.length} prerequisite edges
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="flex items-center gap-2 text-[11px] text-ink-400">
          <span className="whitespace-nowrap">Trace a chapter</span>
          <select
            value={active ?? ""}
            onChange={(e) => setActive(e.target.value || null)}
            className="h-8 max-w-[240px] rounded-lg border border-white/10 bg-ink-900 px-2 text-[11.5px] text-ink-100 focus:border-white/25 focus:outline-none"
          >
            <option value="">— none —</option>
            {CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </label>
        {readyNow.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
            <span className="text-[10.5px] uppercase tracking-wider text-gluon-300/80">Ready now · {readyNow.length}</span>
            {readyNow.slice(0, 5).map((c) => (
              <Link
                key={c.id}
                href={`/learn/${c.id}`}
                className="rounded-full border border-gluon-400/30 bg-gluon-400/[0.06] px-2 py-0.5 text-[10px] text-gluon-200 hover:border-gluon-400/60"
              >
                {c.title}
              </Link>
            ))}
            {readyNow.length > 5 && <span className="text-[10px] text-ink-600">+{readyNow.length - 5}</span>}
          </div>
        )}
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.07] bg-ink-950/40">
        <svg viewBox="0 0 1320 620" className="h-auto w-full min-w-[900px]">
          <defs>
            <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(255,255,255,0.18)" />
            </marker>
            <marker id="arrow-lit" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(120,170,255,0.8)" />
            </marker>
          </defs>

          {edges.map((e) => {
            const lit = active ? chain.has(e.from.ch.id) || (active === e.to.ch.id && chain.has(e.from.ch.id)) : false;
            const relevant = active && (lit || (chain.has(e.from.ch.id) && (chain.has(e.to.ch.id) || e.to.ch.id === active)));
            const mx = (e.from.x + e.to.x) / 2;
            const d = `M${e.from.x},${e.from.y} C${mx},${e.from.y} ${mx},${e.to.y} ${e.to.x},${e.to.y}`;
            return (
              <path
                key={e.key}
                d={d}
                fill="none"
                stroke={relevant ? "rgba(120,170,255,0.55)" : "rgba(255,255,255,0.07)"}
                strokeWidth={relevant ? 1.4 : 0.8}
                markerEnd={relevant ? "url(#arrow-lit)" : "url(#arrow)"}
                className="transition-all duration-300"
              />
            );
          })}

          {nodes.map((n) => {
            const dom = DOMAINS.find((d) => d.id === n.ch.domain)!;
            const hex = HUE_HEX[dom.hue];
            const pct = chapterPct(state.chapters[n.ch.id]);
            const faded = dim(n.ch.id);
            const isActive = active === n.ch.id;
            return (
              <g
                key={n.ch.id}
                transform={`translate(${n.x},${n.y})`}
                onMouseEnter={() => setActive(n.ch.id)}
                onFocus={() => setActive(n.ch.id)}
                onClick={() => setActive(isActive ? null : n.ch.id)}
                className="cursor-pointer transition-opacity duration-300"
                opacity={faded ? 0.18 : 1}
                tabIndex={0}
              >
                <circle r={isActive ? 8 : 5} fill={hex} opacity={pct > 0 ? 1 : 0.55} className="transition-all" />
                {pct > 0 && <circle r={11} fill="none" stroke={hex} strokeWidth={1} opacity={0.4} />}
                <text
                  x={9}
                  y={3.5}
                  className="fill-white/70 text-[8.5px]"
                  style={{ fontSize: 8.5, pointerEvents: "none" }}
                >
                  {n.ch.title.length > 26 ? n.ch.title.slice(0, 25) + "…" : n.ch.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* detail */}
      <div className="mt-4">
        {!activeNode ? (
          <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-[11.5px] text-ink-400">
            <CircleDot className="h-3.5 w-3.5" /> Hover or click a node to trace its prerequisite chain and everything
            it unlocks.
          </div>
        ) : (
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-[9.5px] uppercase tracking-wider text-ink-500">Selected</div>
              <Link href={`/learn/${activeNode.ch.id}`} className="mt-1 flex items-center gap-1 text-[13px] font-medium text-white hover:text-plasma-200">
                {activeNode.ch.title} <ArrowRight className="h-3 w-3" />
              </Link>
              <p className="mt-1.5 text-[11px] leading-relaxed text-ink-400">{activeNode.ch.blurb}</p>
              <div className="mt-2 font-mono text-[10px] text-ink-500">depth {activeNode.depth} · level {activeNode.ch.level}</div>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <div className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-wider text-ink-500">
                <Layers className="h-2.5 w-2.5" /> Requires ({chain.size})
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {activeNode.ch.prereqs.length === 0 && <span className="text-[11px] text-ink-500">Nothing — this is a root chapter.</span>}
                {[...chain].map((id) => {
                  const c = getChapter(id);
                  return c ? (
                    <Link key={id} href={`/learn/${id}`} className="rounded border border-white/8 px-1.5 py-0.5 text-[9.5px] text-ink-300 hover:border-white/25 hover:text-white">
                      {c.title}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <div className="text-[9.5px] uppercase tracking-wider text-ink-500">Unlocks ({downstream.size})</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {downstream.size === 0 && <span className="text-[11px] text-ink-500">Leaf chapter — nothing depends on it.</span>}
                {[...downstream].slice(0, 18).map((id) => {
                  const c = getChapter(id);
                  return c ? (
                    <Link key={id} href={`/learn/${id}`} className="rounded border border-white/8 px-1.5 py-0.5 text-[9.5px] text-ink-300 hover:border-white/25 hover:text-white">
                      {c.title}
                    </Link>
                  ) : null;
                })}
                {downstream.size > 18 && <span className="px-1.5 py-0.5 text-[9.5px] text-ink-600">+{downstream.size - 18} more</span>}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-600">
        <span className={cn("rounded-full border border-white/8 px-2 py-0.5")}>circle opacity = your progress</span>
        <span className="rounded-full border border-white/8 px-2 py-0.5">node colour = domain</span>
        <span className="rounded-full border border-white/8 px-2 py-0.5">position = prerequisite depth</span>
      </div>
    </div>
  );
}
