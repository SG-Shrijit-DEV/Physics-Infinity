"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowLeft, BookOpen, Calculator, CheckCircle2, Circle, Clock, Compass, FlaskConical,
  Lightbulb, Sparkles, TriangleAlert, History, Globe, Layers, Trophy, Sigma, GraduationCap, ChevronRight, Printer,
} from "lucide-react";
import type { Chapter } from "@/data/curriculum/types";
import { chapter as getChapter, domainOf, dependents } from "@/data/curriculum";
import { STAGES } from "@/data/questions/stages";
import { distinctFor, stageCapacity } from "@/lib/questions";
import { approachesFor } from "@/data/approaches";
import { videosFor } from "@/data/videoFallback";
import { SIMS } from "@/data/sims";
import { BOOKS } from "@/data/library";
import { Chip, Progress, Card, TONE_TEXT } from "@/components/ui/Primitives";
import { Btn, BtnLink } from "@/components/ui/Button";
import { Tex, RichTex } from "@/components/ui/Tex";
import { VideoCard } from "./VideoCard";
import { ChapterNotes } from "./ChapterNotes";
import { useLearner } from "@/components/providers/LearnerProvider";
import { chapterPct, addXp } from "@/lib/state";
import { cn, fmtMinutes } from "@/lib/cn";
import { generatorsFor } from "@/data/questions/generators";
import { mcqsFor } from "@/data/questions/mcqs";
import { ENTRIES } from "@/data/encyclopedia";


/** Curated channels per chapter family — used when a chapter has no hand-picked lecture ids. */
function VIDEO_SOURCES(ch: Chapter) {
  const t = ch.title;
  const olympiad = ch.exams.some((e) => ["nsep", "inpho", "apho", "ipho"].includes(e));
  const uni = ch.classTag === "University" || ch.level >= 5;
  const list = [
    { name: "Physics Galaxy — Ashish Arora", note: `concept build-up + JEE Advanced problems`, query: `${t} Physics Galaxy Ashish Arora` },
    { name: "JEE Wallah — Manzil series", note: "one-shot revision with PYQs", query: `${t} Manzil JEE Wallah one shot` },
    { name: "Khan Academy — physics", note: "gentle first pass with worked examples", query: `${t} Khan Academy physics` },
  ];
  if (uni) list.push({ name: "MIT OpenCourseWare", note: "8.01 / 8.02 lecture on this topic", query: `${t} MIT 8.01 lecture` });
  if (olympiad)
    list.push({ name: "Pathfinder / olympiad problem solving", note: "olympiad-level treatments and solutions", query: `${t} olympiad physics INPhO solution` });
  if (!uni && !olympiad)
    list.push({ name: "Walter Lewin (MIT) — classical mechanics", note: "the demonstration you will remember", query: `${t} Walter Lewin lecture` });
  return list;
}

export function ChapterView({ ch, initialStage }: { ch: Chapter; initialStage?: number }) {
  const [stage, setStage] = useState(Math.min(12, Math.max(1, initialStage ?? 1)));
  const [shown, setShown] = useState<string | null>("calculus");
  const vids = videosFor(ch.id, ch.videos);
  const { state, update } = useLearner();
  const dom = domainOf(ch.domain);
  const prog = state.chapters[ch.id];
  const pct = chapterPct(prog);
  const done = prog?.stagesDone ?? [];

  const relatedSims = SIMS.filter((s) => s.chapterIds.includes(ch.id));
  const relatedBooks = useMemo(
    () =>
      BOOKS.filter((b) => {
        const t = (b.tags.join(" ") + " " + b.title).toLowerCase();
        const c = (ch.title + " " + ch.tags.join(" ")).toLowerCase();
        return ch.tags.some((tag) => t.includes(tag.toLowerCase())) || c.split(" ").some((w) => w.length > 5 && t.includes(w));
      }).slice(0, 3),
    [ch],
  );
  const unlocks = dependents(ch.id).slice(0, 5);
  const s = STAGES[stage - 1];

  function markStage(n: number) {
    update((st) => {
      const p = (st.chapters[ch.id] ??= { stagesDone: [], videoWatched: 0, confidence: 0, lastVisit: Date.now() });
      if (!p.stagesDone.includes(n)) {
        p.stagesDone.push(n);
        addXp(st, 25);
      }
      p.lastVisit = Date.now();
    });
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
      {/* breadcrumb */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-500">
        <Link href="/learn" className="hover:text-ink-200">Knowledge tree</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/learn?domain=${ch.domain}`} className={cn("hover:text-ink-200", TONE_TEXT[dom.hue])}>{dom.short}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink-300">{ch.title}</span>
      </div>

      {/* header */}
      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone={dom.hue}>{dom.short}</Chip>
            <Chip tone="neutral">{ch.classTag === "Olympiad" || ch.classTag === "University" ? ch.classTag : `Class ${ch.classTag}`}</Chip>
            <Chip tone="neutral">Level {ch.level}/5</Chip>
            <Chip tone="neutral"><Clock className="h-2.5 w-2.5" /> {fmtMinutes(ch.minutes)}</Chip>
            {ch.fpmWeek && <Chip tone="plasma">FPM week {ch.fpmWeek}</Chip>}
          </div>
          <h1 className="display mt-5 text-[clamp(2rem,4.4vw,3.2rem)] text-white">{ch.title}</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-300">{ch.blurb}</p>
          <div className="mt-5 rounded-2xl border border-plasma-500/15 bg-plasma-500/[0.05] px-4 py-3">
            <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-plasma-300">
              <Sparkles className="h-3 w-3" /> why this chapter matters
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-200">{ch.why}</p>
          </div>
        </div>

        {/* progress card */}
        <div className="space-y-3">
          <Card className="p-5">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow">Your progress</span>
              <span className="font-mono text-lg text-white tabular">{pct}%</span>
            </div>
            <Progress value={pct} className="mt-3" height={6} />
            <div className="mt-3 flex items-center justify-between text-[11px] text-ink-400">
              <span>{done.length} / 12 stages</span>
              <span>{Math.min(prog?.videoWatched ?? 0, vids.length)} / {vids.length} lectures</span>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStage(i + 1)}
                  title={`Stage ${i + 1}`}
                  className={cn(
                    "grid h-7 place-items-center rounded-md border text-[10px] font-mono transition-colors",
                    stage === i + 1
                      ? "border-white/40 bg-white/15 text-white"
                      : done.includes(i + 1)
                        ? "border-gluon-400/40 bg-gluon-400/15 text-gluon-300"
                        : "border-white/8 bg-white/[0.02] text-ink-500 hover:border-white/20",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            {pct < 100 && (
              <Btn
                size="sm"
                variant="outline"
                className="mt-4 w-full"
                onClick={() => markStage(stage)}
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Mark stage {stage} done
              </Btn>
            )}
          </Card>

          <Card className="p-5">
            <div className="eyebrow">Prerequisites</div>
            {ch.prereqs.length ? (
              <div className="mt-3 space-y-1.5">
                {ch.prereqs.map((p) => {
                  const pc = getChapter(p);
                  if (!pc) return null;
                  const ok = chapterPct(state.chapters[p]) >= 60;
                  return (
                    <Link key={p} href={`/learn/${p}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors hover:bg-white/[0.05]">
                      {ok ? <CheckCircle2 className="h-3 w-3 shrink-0 text-gluon-400" /> : <Circle className="h-3 w-3 shrink-0 text-ink-500" />}
                      <span className={cn("truncate", ok ? "text-ink-300" : "text-ink-200")}>{pc.title}</span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="mt-2 text-[12px] text-ink-400">None — this is an entry point. Start here from zero.</p>
            )}
            {unlocks.length > 0 && (
              <>
                <div className="mt-4 border-t border-white/8 pt-3">
                  <div className="eyebrow">Unlocks</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {unlocks.map((u) => (
                      <Link key={u.id} href={`/learn/${u.id}`}>
                        <Chip tone="neutral" className="hover:border-white/25">{u.title}</Chip>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </Card>

          {relatedSims.length > 0 && (
            <Card className="p-5">
              <div className="eyebrow">Interactive lab</div>
              {relatedSims.map((sim) => (
                <Link key={sim.slug} href={`/simulations/${sim.slug}`} className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/20">
                  <FlaskConical className="h-3.5 w-3.5 text-gluon-300" />
                  <span className="flex-1 text-[12px] text-ink-100">{sim.title}</span>
                  <ArrowRight className="h-3 w-3 text-ink-500" />
                </Link>
              ))}
            </Card>
          )}
        </div>
      </div>

      {/* ladder rail */}
      <div className="sticky top-16 z-20 -mx-4 mt-10 border-y border-white/[0.07] bg-ink-950/90 px-4 py-2.5 backdrop-blur-xl sm:mx-0 sm:rounded-xl sm:border">
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {STAGES.map((st) => {
            const isDone = done.includes(st.n);
            return (
              <button
                key={st.n}
                onClick={() => setStage(st.n)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] transition-colors",
                  stage === st.n
                    ? "bg-white/[0.1] text-white"
                    : isDone
                      ? "text-gluon-300/80 hover:bg-white/[0.05]"
                      : "text-ink-400 hover:bg-white/[0.05] hover:text-ink-200",
                )}
              >
                <span className="font-mono text-[9.5px] opacity-60">{String(st.n).padStart(2, "0")}</span>
                {st.name}
                {isDone && <CheckCircle2 className="h-2.5 w-2.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* stage content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <span className={cn("font-mono text-[11px]", TONE_TEXT[s.hue])}>STAGE {String(s.n).padStart(2, "0")}</span>
              <span className="text-ink-600">·</span>
              <span className="text-[11px] text-ink-400">{stageLabel(s.n, s.count)}</span>
            </div>
            <h2 className="display mt-2 text-3xl text-white">{s.name}</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-400">{s.goal}</p>
          </div>

          {/* ── Stage 1 ── */}
          {stage === 1 && (
            <div className="space-y-5">
              <Panel title="The core picture" icon={Compass}>
                <ol className="space-y-3">
                  {ch.ideas.map((idea, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.04] font-mono text-[10px] text-plasma-300">
                        {i + 1}
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-ink-200"><RichTex text={idea} /></p>
                    </li>
                  ))}
                </ol>
              </Panel>

              <Panel title="Where you meet it in the real world" icon={Globe}>
                <div className="flex flex-wrap gap-2">
                  {ch.realWorld.map((r) => (
                    <span key={r} className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[12px] text-ink-200">{r}</span>
                  ))}
                </div>
              </Panel>

              <Panel title="Concept map" icon={Layers}>
                <ConceptMap ch={ch} />
              </Panel>

              <div className="flex justify-end">
                <Btn onClick={() => setStage(2)}>Next: best lectures <ArrowRight className="h-3.5 w-3.5" /></Btn>
              </div>
            </div>
          )}

          {stage === 1 && (
            <div className="mt-5">
              <ChapterNotes chapterId={ch.id} title={ch.title} />
            </div>
          )}

          {/* ── Stage 2 videos ── */}
          {stage === 2 && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-[12.5px] leading-relaxed text-ink-300">
                Four tracks, one concept. Watch the <span className="text-gluon-300">beginner</span> track if the
                idea is new, the <span className="text-plasma-300">JEE</span> track for exam technique, the{" "}
                <span className="text-tachyon-400">olympiad</span> track for depth, and the{" "}
                <span className="text-quark-300">university</span> track when you want the real thing.
              </div>
              {vids && vids.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {vids.map((v, i) => (
                    <VideoCard key={v.id + i} v={v} chapterId={ch.id} index={i} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <p className="text-[13px] text-ink-200">
                    No single curated lecture is attached to this chapter yet — so here is the honest route: the
                    specific channels whose treatment of <span className="text-white">{ch.title}</span> is worth
                    your time, each linked to the right search.
                  </p>
                  <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {VIDEO_SOURCES(ch).map((src) => (
                      <a
                        key={src.name}
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(src.query)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-white/20"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] text-ink-100">{src.name}</span>
                          <span className="block truncate text-[10px] text-ink-500">{src.note}</span>
                        </span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <BtnLink href="/library" variant="outline" size="sm">Read instead — free library</BtnLink>
                    <BtnLink href={`/learn/${ch.id}?stage=3`} variant="ghost" size="sm">Written notes for this chapter</BtnLink>
                  </div>
                </div>
              )}
              <div className="flex justify-between">
                <Btn variant="ghost" onClick={() => setStage(1)}><ArrowLeft className="h-3.5 w-3.5" /> Intuition</Btn>
                <Btn onClick={() => setStage(3)}>Next: theory notes <ArrowRight className="h-3.5 w-3.5" /></Btn>
              </div>
            </div>
          )}

          {/* ── Stage 3 theory ── */}
          {stage === 3 && (
            <div className="space-y-5">
              <div className="no-print flex justify-end">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-[11px] text-ink-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Printer className="h-3 w-3" /> Print these notes
                </button>
              </div>
              <Panel title="Definitions & core ideas" icon={BookOpen}>
                <ul className="space-y-2.5">
                  {ch.ideas.map((idea, i) => (
                    <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-200">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-plasma-400" />
                      <RichTex text={idea} />
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Formula sheet" icon={Sigma}>
                <div className="divide-y divide-white/[0.06]">
                  {ch.formulas.map((f) => (
                    <div key={f.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                        <div className="text-[12.5px] font-medium text-ink-100">{f.name}</div>
                        <div className="sm:text-right">
                          <Tex block className="!my-0">{f.latex}</Tex>
                        </div>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-ink-500">{f.note}</p>
                    </div>
                  ))}
                </div>
              </Panel>

              <div className="grid gap-5 sm:grid-cols-2">
                <Panel title="Common mistakes" icon={TriangleAlert} tone="tachyon">
                  <ul className="space-y-2">
                    {ch.pitfalls.map((p) => (
                      <li key={p} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-200">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-tachyon-400" />
                        <RichTex text={p} />
                      </li>
                    ))}
                  </ul>
                </Panel>
                <Panel title="Tricks worth keeping" icon={Lightbulb} tone="photon">
                  <ul className="space-y-2">
                    {ch.tricks.map((p) => (
                      <li key={p} className="flex gap-2 text-[12.5px] leading-relaxed text-ink-200">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-photon-400" />
                        <RichTex text={p} />
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>

              <Panel title="Historical context" icon={History}>
                <p className="text-[13px] leading-relaxed text-ink-300">{ch.history}</p>
              </Panel>

              {ch.deepDive && (
                <Panel title="Deep dive" icon={GraduationCap} tone="quark">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-[10.5px] text-ink-500">
                    <span>{ch.deepDive.split(/\s+/).filter(Boolean).length.toLocaleString("en")} words</span>
                    <span className="text-ink-700">·</span>
                    <span>~{Math.max(1, Math.round(ch.deepDive.split(/\s+/).filter(Boolean).length / 200))} min read</span>
                    <span className="text-ink-700">·</span>
                    <span>the essay behind the formulas</span>
                  </div>
                  <Collapsible label="Read the essay" count={ch.deepDive.split("\n\n").length}>
                    <div className="notes space-y-3">
                      {ch.deepDive.split("\n\n").map((para, i) => (
                        <p key={i} className="text-[13.5px] leading-relaxed text-ink-200"><RichTex text={para} /></p>
                      ))}
                    </div>
                  </Collapsible>
                </Panel>
              )}

              <Panel title="Five ways to see it" icon={Compass} tone="gluon">
                <p className="mb-3 text-[11.5px] leading-relaxed text-ink-500">
                  The same physics at five levels of machinery. Read the level below yours — that is where the
                  understanding is.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {approachesFor(ch).map((a) => {
                    const open = shown === a.id;
                    return (
                      <button
                        key={a.id}
                        onClick={() => setShown(open ? null : a.id)}
                        className={cn(
                          "rounded-xl border px-3.5 py-3 text-left transition-colors",
                          open ? "border-gluon-400/35 bg-gluon-400/[0.05] sm:col-span-2" : "border-white/8 bg-white/[0.02] hover:border-white/18",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-medium text-ink-100">{a.name}</span>
                          <span className="shrink-0 font-mono text-[9.5px] text-gluon-300">{a.tag}</span>
                        </div>
                        {!open && <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ink-400">{a.body}</p>}
                        {open && (
                          <div className="mt-2 animate-fade">
                            <p className="text-[12px] leading-relaxed text-ink-200">{a.body}</p>
                            {a.latex && (
                              <div className="mt-2 overflow-x-auto rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                                <Tex block className="text-[13.5px] text-ink-100">{a.latex}</Tex>
                              </div>
                            )}
                            <p className="mt-2 flex gap-1.5 text-[10.5px] leading-relaxed text-ink-500">
                              <Lightbulb className="mt-0.5 h-2.5 w-2.5 shrink-0 text-photon-400" />
                              {a.note}
                            </p>
                            <p className="mt-1 font-mono text-[9.5px] text-ink-600">requires: {a.needs}</p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </Panel>

              {(() => {
                const ideas = ENTRIES.filter((e) => e.chapterIds.includes(ch.id));
                if (ideas.length === 0) return null;
                return (
                  <Panel title="Idea entries" icon={BookOpen} tone="photon">
                    <p className="mb-3 text-[11.5px] leading-relaxed text-ink-500">
                      The deeper concepts this chapter touches. Each one is a page in the encyclopedia.
                    </p>
                    <div className="space-y-1.5">
                      {ideas.map((e) => (
                        <Link
                          key={e.id}
                          href={`/encyclopedia#${e.id}`}
                          className="group flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/18"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-[12px] font-medium text-ink-100 group-hover:text-white">{e.term}</div>
                            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-400">{e.short}</p>
                          </div>
                          <ArrowRight className="mt-1 h-3 w-3 shrink-0 text-ink-600 group-hover:text-photon-300" />
                        </Link>
                      ))}
                    </div>
                  </Panel>
                );
              })()}

              <div className="flex justify-between">
                <Btn variant="ghost" onClick={() => setStage(2)}><ArrowLeft className="h-3.5 w-3.5" /> Lectures</Btn>
                <Btn onClick={() => setStage(4)}>Next: concept check <ArrowRight className="h-3.5 w-3.5" /></Btn>
              </div>
            </div>
          )}

          {/* ── Stages 4–12 practice ── */}
          {stage >= 4 && (
            <div className="space-y-5">
              <PracticePanel ch={ch} stage={stage} />

              <div className="flex flex-wrap gap-2">
                <BtnLink href={`/questions?chapter=${ch.id}`} variant="outline" size="sm">
                  Browse {ch.title} questions with solutions
                </BtnLink>
                <BtnLink href={`/practice/run?chapter=${ch.id}&stage=${stage}&n=10`} variant="ghost" size="sm">
                  Mixed-length set
                </BtnLink>
              </div>

              <Panel title="What this stage is testing" icon={Trophy}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {STAGES.slice(3).map((st) => (
                    <button
                      key={st.n}
                      onClick={() => setStage(st.n)}
                      className={cn(
                        "rounded-xl border px-3.5 py-3 text-left transition-colors",
                        st.n === stage ? "border-white/25 bg-white/[0.06]" : "border-white/8 bg-white/[0.02] hover:border-white/18",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-medium text-ink-100">{st.name}</span>
                        <span className={cn("font-mono text-[10px]", TONE_TEXT[st.hue])}>{stageLabel(st.n, st.count)}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ink-400">{st.goal}</p>
                    </button>
                  ))}
                </div>
              </Panel>

              <div className="flex justify-between">
                <Btn variant="ghost" onClick={() => setStage(Math.max(4, stage - 1))}><ArrowLeft className="h-3.5 w-3.5" /> Previous stage</Btn>
                {stage < 12 && <Btn onClick={() => setStage(stage + 1)}>Stage {stage + 1} <ArrowRight className="h-3.5 w-3.5" /></Btn>}
              </div>
            </div>
          )}
        </div>

        {/* right rail */}
        <aside className="space-y-3">
          <Card className="p-4">
            <div className="eyebrow">In this chapter</div>
            <div className="mt-3 space-y-1.5 text-[12px]">
              <Row k="Core ideas" v={String(ch.ideas.length)} />
              <Row k="Formulas" v={String(ch.formulas.length)} />
              <Row k="Pitfalls" v={String(ch.pitfalls.length)} />
              <Row k="Tricks" v={String(ch.tricks.length)} />
              <Row k="Lectures" v={String(vids.length)} />
              <Row k="Question stages" v="9" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="eyebrow">Exams covered</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {ch.exams.map((e) => (
                <Chip key={e} tone={e === "inpho" || e === "apho" || e === "ipho" ? "tachyon" : e === "jee-adv" ? "quark" : "neutral"}>
                  {e === "board" ? "Boards" : e === "jee-main" ? "JEE Main" : e === "jee-adv" ? "JEE Adv" : e.toUpperCase()}
                </Chip>
              ))}
            </div>
          </Card>

          {relatedBooks.length > 0 && (
            <Card className="p-4">
              <div className="eyebrow">Read next</div>
              <div className="mt-2.5 space-y-1.5">
                {relatedBooks.map((b) => (
                  <Link key={b.id} href={`/library/${b.id}`} className="block rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.05]">
                    <div className="text-[12px] text-ink-100">{b.title}</div>
                    <div className="text-[10.5px] text-ink-500">{b.author}</div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          <Card className="p-4">
            <div className="eyebrow">Jump to</div>
            <div className="mt-2 space-y-1">
              <Link href={`/practice?chapter=${ch.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink-200 hover:bg-white/[0.05]">
                <Calculator className="h-3 w-3" /> Practice builder
              </Link>
              <Link href={`/formulas#${ch.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink-200 hover:bg-white/[0.05]">
                <Sigma className="h-3 w-3" /> Formula universe
              </Link>
              <Link href={`/questions?chapter=${ch.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink-200 hover:bg-white/[0.05]">
                <BookOpen className="h-3 w-3" /> Question bank · solutions
              </Link>
              <Link href={`/search?q=${encodeURIComponent(ch.title.split(" ")[0])}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink-200 hover:bg-white/[0.05]">
                <Globe className="h-3 w-3" /> Search the whole site
              </Link>
              <Link href="/fpm/schedule" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-ink-200 hover:bg-white/[0.05]">
                <Clock className="h-3 w-3" /> FPM timetable
              </Link>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-400">{k}</span>
      <span className="font-mono text-ink-200 tabular">{v}</span>
    </div>
  );
}

function Collapsible({
  label, count, children, open: initial = false,
}: {
  label: string;
  count?: number;
  children: React.ReactNode;
  open?: boolean;
}) {
  const [open, setOpen] = useState(initial);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-[11px] text-ink-300 transition-colors hover:border-white/30 hover:text-white"
      >
        {open ? "Collapse" : label}
        {typeof count === "number" && <span className="font-mono text-[9.5px] text-ink-600">{count} ¶</span>}
        <ChevronRight className={cn("h-3 w-3 transition-transform", open && "rotate-90")} />
      </button>
      {open && <div className="mt-3 animate-fade">{children}</div>}
    </div>
  );
}

function Panel({
  title, icon: Icon, children, tone = "plasma",
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  tone?: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-white/[0.012] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className={cn("h-3.5 w-3.5", TONE_TEXT[tone])} />
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function ConceptMap({ ch }: { ch: Chapter }) {
  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        {ch.prereqs.map((p) => {
          const pc = getChapter(p);
          return pc ? (
            <Link key={p} href={`/learn/${p}`} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-ink-300 hover:border-white/25">
              {pc.title}
            </Link>
          ) : null;
        })}
        {ch.prereqs.length > 0 && <ArrowRight className="h-3 w-3 text-ink-600" />}
        <span className="rounded-full border border-plasma-400/40 bg-plasma-500/15 px-3 py-1 text-[11.5px] font-medium text-plasma-200">
          {ch.title}
        </span>
        {dependents(ch.id).length > 0 && <ArrowRight className="h-3 w-3 text-ink-600" />}
        {dependents(ch.id).slice(0, 4).map((d) => (
          <Link key={d.id} href={`/learn/${d.id}`} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-ink-300 hover:border-white/25">
            {d.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Honest labels: reading/video stages keep their descriptive count, quiz stages show the real pool. */
function stageLabel(n: number, fallback: string) {
  if (n <= 3) return fallback;
  const total = stageCapacity(n);
  // Stages whose pool is still thin say so, instead of quoting a ladder-wide number.
  if (total < 50) return `${total.toLocaleString("en")} · mixed fallback`;
  return `${total.toLocaleString("en")} across the tree`;
}

function PracticePanel({ ch, stage }: { ch: Chapter; stage: number }) {
  const gens = generatorsFor(ch.id, stage);
  const curated = mcqsFor(ch.id, stage).length;
  const totalCurated = mcqsFor(ch.id).length;
  const capacity = distinctFor(ch.id, stage);
  const isArena = stage >= 11;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.05] to-white/[0.01]">
      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Chip tone={isArena ? "tachyon" : "plasma"}>Stage {stage}</Chip>
              <Chip tone="neutral">{stageLabel(stage, STAGES[stage - 1].count)} · this chapter</Chip>
              {curated > 0 && <Chip tone="gluon">{curated} curated</Chip>}
            </div>
            <h3 className="display mt-4 text-2xl text-white">{STAGES[stage - 1].name}</h3>
            <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-ink-400">{STAGES[stage - 1].goal}</p>
          </div>
          <div className="text-right">
            <div className="font-mono text-2xl text-white tabular">{capacity.toLocaleString()}+</div>
            <div className="mt-0.5 text-[10.5px] text-ink-500">variants available</div>
          </div>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <Link
            href={`/practice/run?chapter=${ch.id}&stage=${stage}&n=10&seed=quick`}
            className="group rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-white">Quick set</span>
              <ArrowRight className="h-3 w-3 text-ink-400 transition-transform group-hover:translate-x-0.5" />
            </div>
            <div className="mt-0.5 text-[10.5px] text-ink-500">10 questions · ~15 min</div>
          </Link>
          <Link
            href={`/practice/run?chapter=${ch.id}&stage=${stage}&n=25&seed=deep`}
            className="group rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-white">Full session</span>
              <ArrowRight className="h-3 w-3 text-ink-400 transition-transform group-hover:translate-x-0.5" />
            </div>
            <div className="mt-0.5 text-[10.5px] text-ink-500">25 questions · ~45 min</div>
          </Link>
          <Link
            href={`/practice/run?chapter=${ch.id}&stage=${stage}&n=15&mode=timed&limit=30&seed=exam`}
            className="group rounded-xl border border-photon-400/25 bg-photon-400/[0.07] px-4 py-3 transition-colors hover:border-photon-400/45"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-photon-200">Timed test</span>
              <Clock className="h-3 w-3 text-photon-400" />
            </div>
            <div className="mt-0.5 text-[10.5px] text-photon-400/70">15 questions · exam mode</div>
          </Link>
        </div>
      </div>

      <div className="border-t border-white/8 bg-ink-950/40 px-6 py-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-ink-500">
          <span>Concept tags: {ch.tags.join(" · ")}</span>
          <span className="ml-auto">
            {gens.length > 0
              ? `${gens.length} generator${gens.length > 1 ? "s" : ""} · ${totalCurated} curated MCQs in this chapter`
              : `${totalCurated} curated MCQs in this chapter`}
          </span>
        </div>
      </div>
    </div>
  );
}
