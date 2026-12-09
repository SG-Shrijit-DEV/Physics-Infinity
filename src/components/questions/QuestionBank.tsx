"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Filter, ChevronDown, ArrowRight, Shuffle, ExternalLink, Sigma } from "lucide-react";
import { MCQS } from "@/data/questions/mcqs";
import { CHAPTER_GENERATORS } from "@/data/questions/generators";
import { totalQuestionCapacity, totalReachableQuestions } from "@/lib/questions";
import { CHAPTERS, DOMAINS, chapter as getChapter } from "@/data/curriculum";
import { Card, Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { RichTex } from "@/components/ui/Tex";
import { cn } from "@/lib/cn";

const EXAM_LABEL: Record<string, string> = {
  board: "Boards",
  "jee-main": "JEE Main",
  "jee-adv": "JEE Adv",
  nsep: "NSEP",
  inpho: "INPhO",
  apho: "APhO",
  ipho: "IPhO",
  university: "University",
};

const STAGE_NAME: Record<number, string> = {
  4: "Concept check",
  5: "Basic numericals",
  6: "Intermediate",
  7: "Conceptual depth",
  8: "JEE Main level",
  9: "PYQ",
  10: "JEE Advanced",
  11: "Olympiad",
  12: "Arena",
};

function DIFF_LABEL(d: number) {
  return ["", "easy", "moderate", "hard", "very hard", "elite"][d] ?? "?";
}

export function QuestionBank() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [chapter, setChapter] = useState(params.get("chapter") ?? "all");
  const [domain, setDomain] = useState(params.get("domain") ?? "all");
  const [exam, setExam] = useState(params.get("exam") ?? "all");
  const [diff, setDiff] = useState(params.get("diff") ?? "all");
  const [open, setOpen] = useState<string | null>(null);
  const [limit, setLimit] = useState(25);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return MCQS.filter((m) => {
      if (chapter !== "all" && m.chapterId !== chapter) return false;
      if (domain !== "all" && getChapter(m.chapterId)?.domain !== domain) return false;
      if (exam !== "all" && m.exam !== exam) return false;
      if (diff !== "all" && String(m.difficulty) !== diff) return false;
      if (t) {
        const hay = `${m.q} ${m.concept} ${m.solution}`.toLowerCase();
        if (!hay.includes(t)) return false;
      }
      return true;
    });
  }, [q, chapter, domain, exam, diff]);

  const generatedCapacity = useMemo(() => totalQuestionCapacity() - totalReachableQuestions(), []);

  const shown = filtered.slice(0, limit);
  const reset = () => {
    setQ("");
    setChapter("all");
    setDomain("all");
    setExam("all");
    setDiff("all");
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[290px_1fr]">
      {/* filters */}
      <div className="space-y-3">
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-ink-400" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-200">Filters</span>
            <button onClick={reset} className="ml-auto text-[10px] text-ink-500 hover:text-ink-200">reset</button>
          </div>

          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search stems or concepts"
              className="h-8 w-full rounded-lg border border-white/10 bg-white/[0.03] pl-8 pr-2 text-[11.5px] text-white placeholder:text-ink-600 focus:border-white/25 focus:outline-none"
            />
          </div>

          <div className="mt-4 space-y-3">
            <Select label="Domain" value={domain} onChange={setDomain}>
              <option value="all">All domains</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>{d.title}</option>
              ))}
            </Select>

            <Select label="Chapter" value={chapter} onChange={setChapter}>
              <option value="all">All chapters</option>
              {CHAPTERS.filter((c) => domain === "all" || c.domain === domain).map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </Select>

            <Select label="Exam" value={exam} onChange={setExam}>
              <option value="all">Any exam</option>
              {Object.entries(EXAM_LABEL).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </Select>

            <Select label="Difficulty" value={diff} onChange={setDiff}>
              <option value="all">Any difficulty</option>
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d} value={String(d)}>{d} — {DIFF_LABEL(d)}</option>
              ))}
            </Select>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-wider text-ink-500">Bank size</div>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <div className="flex justify-between"><span className="text-ink-400">Concept + reasoning items</span><span className="font-mono text-ink-100">{MCQS.length.toLocaleString("en")}</span></div>
            <div className="flex justify-between"><span className="text-ink-400">Numerical variants</span><span className="font-mono text-ink-100">{generatedCapacity.toLocaleString("en")}</span></div>
            <div className="flex justify-between"><span className="text-ink-400">Chapters with generators</span><span className="font-mono text-ink-100">{Object.keys(CHAPTER_GENERATORS).length}</span></div>
          </div>
          <p className="mt-2.5 text-[10px] leading-relaxed text-ink-500">
            All nine quiz stages of all 61 chapters now have their own pool: solved numericals are recomputed with
            every seed, and the conceptual stages carry an assertion–reason bank built from the chapter itself.
          </p>
        </Card>

        <Link href="/practice" className="block">
          <Card hover className="flex items-center gap-3 p-4">
            <Shuffle className="h-4 w-4 shrink-0 text-ink-400" />
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-white">Build a set instead</div>
              <div className="truncate text-[10.5px] text-ink-500">Pick chapters + stage, get a timed paper</div>
            </div>
            <ArrowRight className="ml-auto h-3 w-3 shrink-0 text-ink-600" />
          </Card>
        </Link>
      </div>

      {/* results */}
      <div>
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.07] pb-3">
          <span className="text-[12px] text-ink-200">{filtered.length} questions</span>
          {chapter !== "all" && <Chip tone="plasma">{getChapter(chapter)?.title}</Chip>}
          {exam !== "all" && <Chip tone="neutral">{EXAM_LABEL[exam]}</Chip>}
          {diff !== "all" && <Chip tone="neutral">difficulty {diff}</Chip>}
          <span className="ml-auto text-[10.5px] text-ink-500">showing {shown.length}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-white/10 py-16 text-center">
            <p className="text-[13px] text-ink-400">No questions match. Loosen a filter.</p>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            {shown.map((m, i) => {
              const ch = getChapter(m.chapterId);
              const dom = DOMAINS.find((d) => d.id === ch?.domain);
              const isOpen = open === m.id;
              return (
                <Card key={m.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] text-ink-600">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Link href={`/learn/${m.chapterId}`} className={cn("text-[10px] hover:underline", dom ? TONE_TEXT[dom.hue] : "text-ink-400")}>
                          {ch?.title}
                        </Link>
                        <span className="text-ink-700">·</span>
                        <span className="text-[10px] text-ink-500">{STAGE_NAME[m.stage] ?? `stage ${m.stage}`}</span>
                        <span className="text-ink-700">·</span>
                        <span className="text-[10px] text-ink-500">{EXAM_LABEL[m.exam] ?? m.exam}</span>
                        <span className="ml-auto font-mono text-[9.5px] text-ink-600">{DIFF_LABEL(m.difficulty)}</span>
                      </div>
                      <div className="mt-2 text-[13px] leading-relaxed text-ink-100">
                        <RichTex text={m.q} />
                      </div>

                      {isOpen ? (
                        <div className="mt-3 space-y-2">
                          {m.options.map((o, oi) => (
                            <div
                              key={oi}
                              className={cn(
                                "flex items-start gap-2 rounded-lg border px-3 py-1.5 text-[12px]",
                                oi === m.answer ? "border-gluon-400/40 bg-gluon-400/[0.07] text-gluon-100" : "border-white/[0.06] text-ink-300",
                              )}
                            >
                              <span className="font-mono text-[10px] text-ink-500">{String.fromCharCode(65 + oi)}</span>
                              <span><RichTex text={o} /></span>
                            </div>
                          ))}
                          <div className="rounded-lg border border-white/[0.06] bg-black/25 px-3 py-2">
                            <div className="text-[9.5px] uppercase tracking-wider text-ink-500">Solution</div>
                            <div className="mt-1 text-[11.5px] leading-relaxed text-ink-300"><RichTex text={m.solution} /></div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-white/8 px-2 py-0.5 text-[9.5px] text-ink-400">concept: {m.concept}</span>
                            <Link href={`/practice/run?chapter=${m.chapterId}&stage=${m.stage}&n=10&seed=${m.id}`} className="inline-flex items-center gap-1 text-[10.5px] text-plasma-300 hover:text-plasma-200">
                              Practise this stage <ArrowRight className="h-2.5 w-2.5" />
                            </Link>
                            <Link href={`/learn/${m.chapterId}?stage=${m.stage}`} className="inline-flex items-center gap-1 text-[10.5px] text-ink-400 hover:text-ink-200">
                              Theory <ExternalLink className="h-2.5 w-2.5" />
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => setOpen(m.id)} className="mt-2 inline-flex items-center gap-1 text-[10.5px] text-ink-500 hover:text-plasma-300">
                          Reveal options & solution <ChevronDown className="h-2.5 w-2.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {filtered.length > limit && (
          <div className="mt-4 flex justify-center">
            <button onClick={() => setLimit((l) => l + 25)} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 px-5 text-[11.5px] text-ink-200 hover:border-white/25">
              Load 25 more <ChevronDown className="h-3 w-3" />
            </button>
          </div>
        )}

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
          <Sigma className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-500" />
          <p className="text-[10.5px] leading-relaxed text-ink-500">
            Every solution here is written by hand and checked against the option set. Numerical questions elsewhere
            on the platform are computed at generation time, so their answers cannot drift.
          </p>
        </div>
      </div>
    </div>
  );
}

function Select({
  label, value, onChange, children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-wider text-ink-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-8 w-full rounded-lg border border-white/10 bg-ink-900 px-2 text-[11.5px] text-ink-100 focus:border-white/25 focus:outline-none"
      >
        {children}
      </select>
    </label>
  );
}
