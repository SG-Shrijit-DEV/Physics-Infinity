import type { Metadata } from "next";
import { totalQuestionCapacity } from "@/lib/questions";
import { PracticeBuilder } from "@/components/practice/PracticeBuilder";
import { SectionLabel } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Practice Engine",
  description: `Build a custom problem set by chapter, ladder stage, format and exam. ${totalQuestionCapacity().toLocaleString("en")}+ graded problems with worked solutions.`,
};

export default async function PracticePage({ searchParams }: { searchParams: Promise<{ chapter?: string; stage?: string }> }) {
  const { chapter, stage } = await searchParams;
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Practice engine</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Build the exact set you need.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Choose chapters, a difficulty stage and a length. Every numerical question has a computed answer and a
        full worked solution — no answer key errors, no missing steps.
      </p>
      <div className="mt-10">
        <PracticeBuilder initialChapter={chapter} initialStage={stage ? parseInt(stage, 10) : undefined} />
      </div>
    </div>
  );
}
