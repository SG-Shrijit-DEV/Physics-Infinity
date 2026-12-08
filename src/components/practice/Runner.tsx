"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, X, Lightbulb, RotateCcw, Trophy, Clock, Flag, BookOpen, Info } from "lucide-react";
import type { Question } from "@/lib/questions";
import { RichTex } from "@/components/ui/Tex";
import { Chip, Progress } from "@/components/ui/Primitives";
import { Btn, BtnLink } from "@/components/ui/Button";
import { useLearner } from "@/components/providers/LearnerProvider";
import { cn } from "@/lib/cn";
import { scheduleRevision, xpForAttempt, xpForSet } from "@/lib/state";

interface Props {
  title: string;
  subtitle?: string;
  questions: Question[];
  backHref: string;
  backLabel: string;
  chapterId?: string;
  stage?: number;
  timed?: boolean;
  /** hard time limit in minutes when timed; omitted means count up with no limit */
  limitMinutes?: number;
  /** shown when the questions delivered are not from the stage in the URL */
  note?: string;
}

export function Runner({ title, subtitle, questions, backHref, backLabel, chapterId, stage, timed, limitMinutes, note }: Props) {
  const { update } = useLearner();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [answers, setAnswers] = useState<Array<{ q: Question; choice: number; correct: boolean }>>([]);
  const [done, setDone] = useState(false);
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  /** when set, the runner is replaying a subset (e.g. only the flagged questions) */
  const [order, setOrder] = useState<Question[] | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [expired, setExpired] = useState(false);

  const active = order ?? questions;
  const q = active[idx];
  const limitSeconds = limitMinutes ? limitMinutes * 60 : 0;
  const remaining = limitSeconds ? Math.max(0, limitSeconds - elapsed) : 0;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [done]);

  // Exam mode: when the clock runs out the paper closes itself, exactly like the real thing.
  useEffect(() => {
    if (!limitSeconds || done || expired) return;
    if (remaining > 0) return;
    // Deferred by a tick so state is not written synchronously inside the effect body.
    const t = window.setTimeout(() => {
      setExpired(true);
      finish();
    }, 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, limitSeconds, done, expired]);

  const correctCount = answers.filter((a) => a.correct).length;

  function submit(choice: number) {
    if (revealed) return;
    setPicked(choice);
    const correct = choice === q.answer;
    setRevealed(true);
    setAnswers((a) => [...a, { q, choice, correct }]);
    update((s) => {
      s.attempts.push({
        id: q.id + ":" + Date.now(),
        chapterId: q.chapterId,
        stage: q.stage,
        correct,
        at: Date.now(),
        concept: q.concept,
        source: q.source,
      });
      if (s.attempts.length > 1200) s.attempts = s.attempts.slice(-900);
      s.xp += xpForAttempt(q.stage, correct);
      const ch = (s.chapters[q.chapterId] ??= { stagesDone: [], videoWatched: 0, confidence: 0 });
      if (correct && !ch.stagesDone.includes(q.stage)) {
        const stageSeen = s.attempts.filter((a) => a.chapterId === q.chapterId && a.stage === q.stage);
        const ok = stageSeen.filter((a) => a.correct).length;
        if (ok >= 3) ch.stagesDone.push(q.stage);
      }
      if (chapterId && stage) {
        const seen = s.attempts.filter((a) => a.chapterId === chapterId && a.stage === stage);
        if (seen.filter((a) => a.correct).length >= 5) scheduleRevision(s, chapterId);
      }
    });
  }

  function finish() {
    setDone(true);
    // completing a set is not the same as passing it: the stage only closes
    // when at least three questions in it were answered correctly.
    const ok = answers.filter((a) => a.correct).length;
    update((s) => {
      s.xp += xpForSet(stage ?? q.stage, ok, answers.length);
      if (chapterId) {
        const p = (s.chapters[chapterId] ??= { stagesDone: [], videoWatched: 0, confidence: 0 });
        if (stage && ok >= 3 && !p.stagesDone.includes(stage)) p.stagesDone.push(stage);
        // Failing a set is evidence, not just a score: send the chapter back
        // to the start of the revision ladder so it comes round again tomorrow.
        if (ok < 3) {
          s.reps ??= {};
          s.reps[chapterId] = 0;
          scheduleRevision(s, chapterId, 0);
        }
      }
    });
  }

  function next() {
    if (idx + 1 >= active.length) {
      finish();
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setRevealed(false);
    setShowHint(false);
  }

  // Keyboard shortcuts: A–D (or 1–4) answers, Enter advances, H reveals the hint.
  // Skipped while the learner is typing, and never hijacks Escape or browser keys.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey || done || !q?.options) return;
      const key = e.key.toLowerCase();
      const letters = ["a", "b", "c", "d"];
      const byLetter = letters.indexOf(key);
      const byNumber = "1234".indexOf(key);
      const choice = byLetter >= 0 ? byLetter : byNumber;
      if (choice >= 0 && choice < q.options.length) {
        e.preventDefault();
        submit(choice);
        return;
      }
      if (key === "enter" && revealed) {
        e.preventDefault();
        next();
        return;
      }
      if (key === "h" && !revealed) {
        e.preventDefault();
        setShowHint(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, revealed, done]);

  function rerunFlagged() {
    const subset = questions.filter((x) => flagged.has(x.id));
    if (!subset.length) return;
    setOrder(subset);
    setIdx(0);
    setPicked(null);
    setRevealed(false);
    setAnswers([]);
    setDone(false);
    setExpired(false);
    setElapsed(0);
    setShowHint(false);
    setFlagged(new Set());
  }

  function restart() {
    setIdx(0);
    setPicked(null);
    setRevealed(false);
    setAnswers([]);
    setDone(false);
    setExpired(false);
    setElapsed(0);
    setShowHint(false);
    setFlagged(new Set());
    setOrder(null);
  }

  const accuracy = answers.length ? Math.round((correctCount / answers.length) * 100) : 0;

  const conceptBreakdown = useMemo(() => {
    const m = new Map<string, { ok: number; bad: number }>();
    for (const a of answers) {
      const e = m.get(a.q.concept) ?? { ok: 0, bad: 0 };
      if (a.correct) e.ok++;
      else e.bad++;
      m.set(a.q.concept, e);
    }
    return Array.from(m.entries()).sort((a, b) => b[1].bad - a[1].bad);
  }, [answers]);

  if (!q) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-ink-300">No questions available for this stage yet.</p>
        <div className="mt-6">
          <BtnLink href={backHref} variant="outline">{backLabel}</BtnLink>
        </div>
      </div>
    );
  }

  if (done) {
    const grade = accuracy >= 85 ? "Excellent" : accuracy >= 65 ? "Solid" : accuracy >= 45 ? "Developing" : "Needs work";
    const tone = accuracy >= 85 ? "gluon" : accuracy >= 65 ? "plasma" : accuracy >= 45 ? "photon" : "tachyon";
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="animate-rise rounded-3xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 text-center backdrop-blur-xl">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
            <Trophy className={cn("h-7 w-7", tone === "gluon" ? "text-gluon-300" : tone === "plasma" ? "text-plasma-300" : "text-photon-300")} />
          </div>
          <h1 className="display mt-6 text-4xl text-white">{accuracy}%</h1>
          <p className="mt-2 text-sm text-ink-300">
            {grade} · {correctCount} of {answers.length} correct · {Math.floor(elapsed / 60)}m {elapsed % 60}s
          </p>
          {expired && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-tachyon-400/30 bg-tachyon-400/[0.08] px-3 py-1 text-[11px] text-tachyon-300">
              <Clock className="h-3 w-3" /> Time up — the paper closed itself. {active.length - answers.length} question
              {active.length - answers.length === 1 ? "" : "s"} left unattempted.
            </p>
          )}
          <div className="mx-auto mt-6 max-w-sm">
            <Progress value={accuracy} tone={tone as "gluon"} height={8} />
          </div>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            {[
              ["XP earned", `+${answers.reduce((sum, a) => sum + xpForAttempt(a.q.stage, a.correct), 0) + xpForSet(stage ?? 6, correctCount, answers.length)}`],
              ["Accuracy", `${accuracy}%`],
              ["Time per question", `${answers.length ? Math.round(elapsed / answers.length) : 0}s`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <div className="text-[11px] text-ink-400">{k}</div>
                <div className="mt-1 font-mono text-lg text-white">{v}</div>
              </div>
            ))}
          </div>

          {conceptBreakdown.some(([, v]) => v.bad > 0) && (
            <div className="mt-8 text-left">
              <div className="eyebrow mb-3">Concepts to revisit</div>
              <div className="space-y-2">
                {conceptBreakdown.filter(([, v]) => v.bad > 0).map(([concept, v]) => (
                  <div key={concept} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.025] px-4 py-2.5">
                    <span className="text-[13px] text-ink-100">{concept}</span>
                    <span className="font-mono text-[11px] text-tachyon-400">
                      {v.bad} wrong / {v.ok + v.bad}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11.5px] leading-relaxed text-ink-500">
                These were logged automatically in your Mistake Notebook with a spaced-repetition due date.
              </p>
            </div>
          )}

          {flagged.size > 0 && (
            <div className="mt-6 rounded-2xl border border-photon-400/20 bg-photon-400/[0.05] px-4 py-3 text-left">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-photon-300">
                <Flag className="h-3 w-3" /> {flagged.size} flagged for review
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-photon-200/80">
                Flagged questions are the ones you were unsure about even if you got them right. Rerun just those
                before you trust the score.
              </p>
              <button
                onClick={rerunFlagged}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-photon-400/40 px-3 py-1 text-[11px] text-photon-200 hover:bg-photon-400/10"
              >
                Re-run the flagged {flagged.size} <ArrowRight className="h-2.5 w-2.5" />
              </button>
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Btn onClick={restart} variant="primary">
              <RotateCcw className="h-4 w-4" /> New set
            </Btn>
            <BtnLink href="/dashboard/mistakes" variant="outline">
              Mistake notebook
            </BtnLink>
            <BtnLink href={backHref} variant="ghost">
              <ArrowLeft className="h-4 w-4" /> {backLabel}
            </BtnLink>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* header */}
      <div className="flex items-center justify-between gap-4">
        <Link href={backHref} className="flex items-center gap-1.5 text-[12.5px] text-ink-400 transition-colors hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
        </Link>
        <div className="flex items-center gap-3 text-[11.5px] text-ink-400">
          <span className={cn("flex items-center gap-1.5 font-mono tabular", limitSeconds && remaining < 60 ? "text-tachyon-400" : "")}>
            <Clock className="h-3.5 w-3.5" />
            {limitSeconds
              ? `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")} left`
              : `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`}
          </span>
          {timed && <Chip tone="photon">{limitMinutes ? `${limitMinutes} min paper` : "timed"}</Chip>}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <h1 className="text-[15px] font-medium text-white">{title}</h1>
          <span className="font-mono text-[11.5px] text-ink-400 tabular">
            {idx + 1} / {active.length}
          </span>
        </div>
        {subtitle && <p className="mt-1 text-[12px] text-ink-400">{subtitle}</p>}
        {note && (
          <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-photon-400/25 bg-photon-400/[0.07] px-3 py-2 text-[11px] leading-relaxed text-photon-200/90">
            <Info className="mt-px h-3 w-3 shrink-0 text-photon-400" /> {note}
          </p>
        )}
        <Progress value={(idx / active.length) * 100} className="mt-3" height={3} />
      </div>

      {/* question */}
      <div key={q.id} className="animate-scale-in mt-6 rounded-3xl border border-white/8 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 backdrop-blur-xl sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Chip tone="neutral">{q.chapterTitle}</Chip>
          <Chip tone={q.kind === "numeric" ? "photon" : "plasma"}>{q.kind === "numeric" ? "numerical" : "concept"}</Chip>
          <Chip tone="neutral">{q.exam}</Chip>
          <span className="ml-auto flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i < q.difficulty ? "bg-photon-400" : "bg-white/12")} />
            ))}
          </span>
        </div>

        <div className="text-[15.5px] leading-relaxed text-ink-50">
          <RichTex text={q.stem} />
        </div>
        {q.kind === "numeric" && (
          <p className="mt-2 text-[13px] text-ink-400">
            <RichTex text={q.prompt} />
          </p>
        )}

        <div className="mt-6 grid gap-2.5">
          {q.options?.map((opt, i) => {
            const isCorrect = i === q.answer;
            const isPicked = i === picked;
            const state = !revealed ? "idle" : isCorrect ? "correct" : isPicked ? "wrong" : "dim";
            return (
              <button
                key={i}
                onClick={() => submit(i)}
                disabled={revealed}
                aria-pressed={revealed ? isPicked : false}
                aria-label={
                  revealed
                    ? `${opt}${isCorrect ? " — correct answer" : isPicked ? " — your answer, incorrect" : ""}`
                    : opt
                }
                className={cn(
                  "group flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all",
                  state === "idle" && "border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]",
                  state === "correct" && "border-gluon-400/50 bg-gluon-400/[0.12]",
                  state === "wrong" && "border-tachyon-400/50 bg-tachyon-400/[0.1]",
                  state === "dim" && "border-white/5 bg-white/[0.01] opacity-45",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border text-[11px] font-semibold transition-colors",
                    state === "idle" && "border-white/12 text-ink-400 group-hover:border-white/25 group-hover:text-ink-200",
                    state === "correct" && "border-gluon-400/50 bg-gluon-400/20 text-gluon-300",
                    state === "wrong" && "border-tachyon-400/50 bg-tachyon-400/20 text-tachyon-400",
                    state === "dim" && "border-white/10 text-ink-500",
                  )}
                >
                  {state === "correct" ? <Check className="h-3 w-3" /> : state === "wrong" ? <X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1 text-[14px] leading-relaxed text-ink-100">
                  <RichTex text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        {!revealed && (
          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => setShowHint((v) => !v)}
              className="flex items-center gap-1.5 text-[12px] text-ink-400 transition-colors hover:text-photon-300"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? "Hide hint" : "Need a hint?"}
            </button>
            <button
              onClick={() => {
                const flag = new Set(flagged);
                const k = q.id;
                if (flag.has(k)) flag.delete(k);
                else flag.add(k);
                setFlagged(flag);
              }}
              className={cn("flex items-center gap-1.5 text-[12px] transition-colors", flagged.has(q.id) ? "text-photon-400" : "text-ink-500 hover:text-ink-300")}
            >
              <Flag className="h-3.5 w-3.5" /> {flagged.has(q.id) ? "Flagged" : "Flag"}
            </button>
          </div>
        )}

        {showHint && !revealed && (
          <div className="animate-fade mt-3 rounded-xl border border-photon-400/20 bg-photon-400/[0.06] px-4 py-3 text-[12.5px] leading-relaxed text-photon-300">
            <RichTex text={q.hint} />
          </div>
        )}

        {revealed && (
          <div
            role="status"
            aria-live="polite"
            className="animate-rise mt-6 rounded-2xl border border-white/8 bg-ink-950/50 p-5"
          >
            <div className="mb-2 flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-gluon-300" />
              <span className="text-[12px] font-medium text-white">Worked solution</span>
              <span className="ml-auto text-[10.5px] text-ink-500">{q.concept}</span>
            </div>
            <div className="space-y-2 text-[13.5px] leading-relaxed text-ink-200">
              {q.solution.map((s, i) => (
                <p key={i}>
                  <RichTex text={s} />
                </p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Btn onClick={next} size="sm">
                {idx + 1 >= active.length ? "See results" : "Next question"} <ArrowRight className="h-3.5 w-3.5" />
              </Btn>
              <Link
                href={`/learn/${q.chapterId}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 px-4 text-[12.5px] text-ink-200 hover:border-white/25"
              >
                <BookOpen className="h-3.5 w-3.5" /> Open chapter
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-[11.5px] text-ink-500">
        <span role="status" aria-live="polite">
          {answers.length > 0 && `${correctCount}/${answers.length} correct · ${accuracy}%`}
        </span>
        <span className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 sm:flex">
            <kbd className="rounded border border-white/12 px-1 text-[10px] text-ink-400">A</kbd>
            <span className="text-ink-600">–</span>
            <kbd className="rounded border border-white/12 px-1 text-[10px] text-ink-400">D</kbd>
            <span className="ml-1">answer</span>
            <kbd className="ml-1.5 rounded border border-white/12 px-1 text-[10px] text-ink-400">↵</kbd>
            <span>next</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className={cn("h-1.5 w-1.5 rounded-full", answers.length && answers[answers.length - 1].correct ? "bg-gluon-400" : "bg-ink-600")} />
            auto-saving progress
          </span>
        </span>
      </div>
    </div>
  );
}
