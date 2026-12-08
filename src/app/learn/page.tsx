import type { Metadata } from "next";
import { ChapterBrowser } from "@/components/chapters/ChapterBrowser";
import { SectionLabel } from "@/components/ui/Primitives";
import { TOTAL_CHAPTERS, TOTAL_FORMULAS, TOTAL_MINUTES } from "@/data/curriculum";
import { fmtMinutes } from "@/lib/cn";

export const metadata: Metadata = {
  title: "The Knowledge Tree",
  description: `Every physics chapter as one interconnected tree — ${TOTAL_CHAPTERS} chapters from measurement to quantum mechanics, each with a 12-stage learning ladder.`,
};

export default async function LearnPage({ searchParams }: { searchParams: Promise<{ domain?: string }> }) {
  const { domain } = await searchParams;
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Physics knowledge tree</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Learn one chapter completely, from fundamentals to olympiad.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        {TOTAL_CHAPTERS} chapters · {TOTAL_FORMULAS} formulas · roughly {fmtMinutes(TOTAL_MINUTES)} of focused
        study. Class tags show where a concept first appears — they are never a wall. Pick any chapter and climb
        its ladder in order.
      </p>
      <div className="mt-10">
        <ChapterBrowser initialDomain={domain} />
      </div>
    </div>
  );
}
