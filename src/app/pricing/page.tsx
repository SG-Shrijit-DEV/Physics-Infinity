import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { PLANS, inr } from "@/data/pricing";
import { TOTAL_CHAPTERS } from "@/data/curriculum";
import { totalQuestionCapacity } from "@/lib/questions";
import { SIMS } from "@/data/sims";
import { BOOKS } from "@/data/library";
import { SectionLabel, Card, Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every chapter and every problem is free. Paid batches add structure, assessment and human feedback.",
};

const FAQ = [
  ["Is the free tier a trial?", "No. Every chapter, every ladder stage, every practice set, the simulations, the library and the planner are free permanently and without an account. There is no expiry and no content paywall."],
  ["What exactly do I pay for?", "Structure and feedback: the daily lecture feed, your batch's timetable, ranked tests, mentor doubt windows, and examiner-style marking of olympiad papers. The physics itself is never behind the wall."],
  ["Can I switch batches?", "Yes, once per month, and the first switch is free. If you move from JEE Main to Olympiad we pro-rate the difference rather than charging twice."],
  ["Refunds?", "Fourteen days, no questions, on any batch. After that we refund the unused months pro-rata if you stop attending."],
  ["Do you offer scholarships?", "Yes — need-based full waivers for students from government schools, and merit waivers based on a short diagnostic test. Roughly one in five seats is discounted."],
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Pricing</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        The physics is free. You pay for the structure.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        No chapter is behind a paywall and no problem is locked. What a batch buys you is a schedule you did not
        have to design, tests you cannot avoid, and a human who notices when you go quiet.
      </p>

      <div className="mt-10 grid gap-3 lg:grid-cols-4">
        {PLANS.map((p) => (
          <Card
            key={p.slug}
            className={cn("relative flex flex-col p-6", p.popular && "border-plasma-400/35 bg-plasma-500/[0.05]")}
          >
            {p.popular && (
              <span className="absolute -top-2.5 left-6 rounded-full bg-plasma-500 px-2 py-0.5 text-[9.5px] font-semibold text-white">
                most chosen
              </span>
            )}
            <div className={cn("text-[11px] uppercase tracking-[0.14em]", TONE_TEXT[p.hue])}>{p.name}</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="display text-3xl text-white">{inr(p.price)}</span>
            </div>
            <div className="mt-0.5 text-[10.5px] text-ink-500">{p.period}</div>
            <p className="mt-3 text-[11.5px] text-ink-400">{p.tagline}</p>

            <ul className="mt-5 flex-1 space-y-1.5">
              {p.includes.map((i) => (
                <li key={i} className="flex gap-1.5 text-[10.5px] leading-relaxed text-ink-300">
                  <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-gluon-400" />
                  {i}
                </li>
              ))}
              {p.excludes?.map((i) => (
                <li key={i} className="flex gap-1.5 text-[10.5px] leading-relaxed text-ink-600">
                  <X className="mt-0.5 h-2.5 w-2.5 shrink-0" />
                  {i}
                </li>
              ))}
            </ul>

            <Link
              href={p.price === 0 ? "/learn" : "/fpm/enroll"}
              className={cn(
                "mt-5 inline-flex h-9 items-center justify-center gap-1.5 rounded-full text-[11.5px] font-semibold transition-transform hover:scale-[1.01]",
                p.popular ? "bg-white text-ink-950" : "border border-white/12 text-ink-100",
              )}
            >
              {p.price === 0 ? "Start free" : "Choose this batch"} <ArrowRight className="h-3 w-3" />
            </Link>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, t: "14-day refund", d: "Any batch, no questions asked." },
          { icon: Sparkles, t: "Scholarships", d: "Need-based and merit waivers for about a fifth of seats." },
          { icon: Check, t: "Nothing is locked later", d: "Prices only apply to future batches, never to content you already used." },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
            <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" />
            <div>
              <div className="text-[11.5px] font-medium text-ink-100">{t}</div>
              <div className="text-[10.5px] leading-relaxed text-ink-500">{d}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 max-w-[820px]">
        <SectionLabel>Questions</SectionLabel>
        <div className="mt-5 space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
              <summary className="cursor-pointer list-none text-[12.5px] font-medium text-ink-100 marker:hidden">
                {q}
                <span className="float-right text-ink-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">{a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.015] px-5 py-4">
        <Chip tone="gluon">free forever</Chip>
        <span className="text-[11.5px] text-ink-400">
          {TOTAL_CHAPTERS} chapters · 12 stages each · {totalQuestionCapacity().toLocaleString("en")}+ graded problems · {SIMS.length} simulations · {BOOKS.length} free books
        </span>
        <Link href="/fpm/enroll" className="ml-auto inline-flex items-center gap-1 text-[11.5px] text-plasma-300 hover:text-plasma-200">
          Or book a diagnostic first <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
