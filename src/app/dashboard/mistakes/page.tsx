import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/Primitives";
import { MistakeNotebook } from "@/components/dashboard/MistakeNotebook";

export const metadata: Metadata = {
  title: "Mistake Notebook",
  description: "Every wrong answer, categorised by concept, with a spaced-repetition schedule.",
};

export default function MistakesPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Mistake notebook</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.4rem)] text-white">
        Your errors are your syllabus.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Every incorrect answer is logged with its concept tag. Review them here, then re-attempt the exact stage
        that produced them. This page is worth more than any new chapter.
      </p>
      <div className="mt-9">
        <MistakeNotebook />
      </div>
    </div>
  );
}
