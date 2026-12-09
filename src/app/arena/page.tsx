import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy, Swords, Target } from "lucide-react";
import { SectionLabel, Card, Chip } from "@/components/ui/Primitives";
import { ArenaBoard } from "@/components/arena/ArenaBoard";
import { CHAPTERS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Challenge Arena",
  description: "Stage-12 problems, a weekly XP league and a global leaderboard.",
};

export default function ArenaPage() {
  const hard = CHAPTERS.filter((c) => c.level >= 4).slice(0, 8);

  return (
    <div className="mx-auto max-w-[1300px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>The arena</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        The last stage is the only one that matters.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Stage 12 problems have no template. Multi-concept, open-book, and longer than anything in the exam. Solve
        them, and everything below becomes easy.
      </p>

      <div className="mt-9">
        <ArenaBoard />
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Swords, t: "Challenge sets", d: "8 stage-12 problems, mixed chapters, no hints", href: "/practice/run?chapters=" + hard.map((c) => c.id).join(",") + "&stage=12&n=8&mode=timed" },
          { icon: Target, t: "Single-chapter arena", d: "One chapter, five elite problems", href: `/practice/run?chapter=${hard[0]?.id ?? "rotation"}&stage=12&n=5&mode=timed` },
          { icon: Trophy, t: "Olympiad gauntlet", d: "Stage 11 across olympiad chapters", href: "/practice?stage=11" },
        ].map(({ icon: Icon, t, d, href }) => (
          <Link key={t} href={href}>
            <Card hover className="flex h-full items-center gap-3 p-4">
              <Icon className="h-4 w-4 shrink-0 text-ink-400" />
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-white">{t}</div>
                <div className="truncate text-[10.5px] text-ink-500">{d}</div>
              </div>
              <ArrowRight className="ml-auto h-3 w-3 shrink-0 text-ink-600" />
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <SectionLabel>Hardest chapters</SectionLabel>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {CHAPTERS.filter((c) => c.level === 5).map((c) => (
            <Link key={c.id} href={`/learn/${c.id}?stage=12`} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-[11px] text-ink-300 hover:border-tachyon-400/40 hover:text-white">
              {c.title} <Chip tone="tachyon">L5</Chip>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
