"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, ArrowLeft, Sparkles, GraduationCap, Target, CalendarDays } from "lucide-react";
import { CLASSROOMS } from "@/data/fpm";
import { Btn } from "@/components/ui/Button";
import { Chip, TONE_TEXT, Card } from "@/components/ui/Primitives";
import { useLearner } from "@/components/providers/LearnerProvider";
import { addXp } from "@/lib/state";
import { cn } from "@/lib/cn";

const GOALS = [
  { id: "boards", label: "Boards only", classroom: "class-10", desc: "Class 10–12 board excellence with a clean foundation." },
  { id: "jee-main", label: "JEE Main", classroom: "jee-main", desc: "NTA-pattern mastery with ten years of PYQs." },
  { id: "jee-adv", label: "JEE Advanced", classroom: "jee-adv", desc: "Top-1000 band: multi-concept problems and every format." },
  { id: "nsep", label: "NSEP / olympiad entry", classroom: "nsep", desc: "Breadth, estimation and olympiad-style reasoning." },
  { id: "inpho", label: "INPhO", classroom: "inpho", desc: "Long-form olympiad problems and experimental writing." },
  { id: "apho", label: "APhO / IPhO", classroom: "apho", desc: "International-level theory and experimental design." },
] as const;

const HOURS = [
  { id: "light", label: "2–3 hours / day", note: "School + physics, honestly" },
  { id: "serious", label: "4–5 hours / day", note: "Standard FPM rhythm" },
  { id: "full", label: "6+ hours / day", note: "Olympiad / dropper intensity" },
];

export function EnrollWizard() {
  const { state, setName, setTrack, update } = useLearner();
  const [step, setStep] = useState(0);
  const [name, setLocalName] = useState(state.name === "Explorer" ? "" : state.name);
  const [goal, setGoal] = useState<string | null>(null);
  const [hours, setHours] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const classroom = CLASSROOMS.find((c) => c.slug === GOALS.find((g) => g.id === goal)?.classroom);
  const progressPct = done ? 100 : ((step + 1) / 3) * 100;

  function finish() {
    setName(name || "Explorer");
    setTrack("fpm");
    update((s) => {
      s.joinedAt = Date.now();
      s.classroom = classroom?.slug;
      s.hoursPerWeek = hours === "full" ? 6 : hours === "serious" ? 4 : 2;
      if (s.xp < 25) addXp(s, 25 - s.xp);
    });
    setDone(true);
  }

  if (done && classroom) {
    return (
      <Card className="animate-rise p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-gluon-400/30 bg-gluon-400/10">
          <Check className="h-6 w-6 text-gluon-300" />
        </div>
        <h2 className="display mt-5 text-3xl text-white">You are in, {name || "Explorer"}.</h2>
        <p className="mt-2 text-[13.5px] text-ink-300">
          Assigned to <span className="text-white">{classroom.name}</span> · {hours === "full" ? "intensive" : hours === "serious" ? "standard" : "light"} pace
        </p>

        <div className="mt-7 grid gap-2 text-left sm:grid-cols-3">
          {[
            { icon: CalendarDays, t: "Timetable", d: `${classroom.classDays.length} class days/week at ${classroom.startTime} IST`, href: "/fpm/schedule" },
            { icon: Sparkles, t: "Today's homework", d: "Your first assignment is ready now", href: "/fpm/homework" },
            { icon: Target, t: "Dashboard", d: "Readiness tracking is now active", href: "/dashboard" },
          ].map(({ icon: Icon, t, d, href }) => (
            <Link key={t} href={href} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/25">
              <Icon className="h-3.5 w-3.5 text-ink-400" />
              <div className="mt-2 text-[12.5px] font-medium text-white">{t}</div>
              <div className="mt-0.5 text-[10.5px] text-ink-400">{d}</div>
            </Link>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Link href="/fpm/homework" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-ink-950">
            Start first assignment <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={`/fpm/classrooms/${classroom.slug}`} className="inline-flex h-11 items-center rounded-full border border-white/12 px-6 text-[13px] text-ink-200">
            Open classroom
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="h-1 w-full bg-white/5">
        <div className="h-full bg-gradient-to-r from-plasma-500 to-quark-400 transition-all duration-500" style={{ width: `${progressPct}%` }} />
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[10.5px] text-ink-500">
          <span>STEP {step + 1} OF 3</span>
          <span className="text-ink-700">·</span>
          <span>{["Your name", "Your target", "Your time"][step]}</span>
        </div>

        {step === 0 && (
          <div className="mt-5 animate-fade">
            <h2 className="display text-2xl text-white">What should we call you?</h2>
            <p className="mt-2 text-[12.5px] text-ink-400">Only stored in your browser. No email, no password.</p>
            <input
              value={name}
              onChange={(e) => setLocalName(e.target.value)}
              placeholder="Your name"
              autoFocus
              className="mt-6 h-12 w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 text-[15px] text-white placeholder:text-ink-600 focus:border-white/30 focus:outline-none"
            />
            <div className="mt-6 flex justify-end">
              <Btn onClick={() => setStep(1)}>
                Continue <ArrowRight className="h-3.5 w-3.5" />
              </Btn>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-5 animate-fade">
            <h2 className="display text-2xl text-white">What are you aiming for?</h2>
            <p className="mt-2 text-[12.5px] text-ink-400">We pick the classroom; you can change it later.</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left transition-colors",
                    goal === g.id ? "border-plasma-400/50 bg-plasma-500/[0.1]" : "border-white/8 bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium text-white">{g.label}</span>
                    {goal === g.id && <Check className="h-3.5 w-3.5 text-plasma-300" />}
                  </div>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-ink-400">{g.desc}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-between">
              <Btn variant="ghost" onClick={() => setStep(0)}><ArrowLeft className="h-3.5 w-3.5" /> Back</Btn>
              <Btn onClick={() => setStep(2)} disabled={!goal}>Continue <ArrowRight className="h-3.5 w-3.5" /></Btn>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-5 animate-fade">
            <h2 className="display text-2xl text-white">How much time can you honestly give?</h2>
            <p className="mt-2 text-[12.5px] text-ink-400">
              Be realistic. A programme you cannot follow is worse than no programme.
            </p>
            <div className="mt-6 space-y-2">
              {HOURS.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setHours(h.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors",
                    hours === h.id ? "border-plasma-400/50 bg-plasma-500/[0.1]" : "border-white/8 bg-white/[0.02] hover:border-white/20",
                  )}
                >
                  <div>
                    <div className="text-[13px] font-medium text-white">{h.label}</div>
                    <div className="mt-0.5 text-[10.5px] text-ink-400">{h.note}</div>
                  </div>
                  {hours === h.id && <Check className="h-4 w-4 text-plasma-300" />}
                </button>
              ))}
            </div>

            {classroom && (
              <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 text-ink-400" />
                  <span className="text-[11px] uppercase tracking-wider text-ink-500">Your batch</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className={cn("text-[13px] font-medium", TONE_TEXT[classroom.hue])}>{classroom.name}</span>
                  <Chip tone="neutral">{classroom.chapterIds.length} chapters</Chip>
                  <Chip tone="neutral">{classroom.weeklyHours}h/week</Chip>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-between">
              <Btn variant="ghost" onClick={() => setStep(1)}><ArrowLeft className="h-3.5 w-3.5" /> Back</Btn>
              <Btn onClick={finish} disabled={!hours}>Start the programme <ArrowRight className="h-3.5 w-3.5" /></Btn>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
