import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionLabel } from "@/components/ui/Primitives";
import { QuestionBank } from "@/components/questions/QuestionBank";

export const metadata: Metadata = {
  title: "Question Bank",
  description: "Every curated question with its full solution, filterable by chapter, stage, exam and difficulty.",
};

export default function QuestionsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Question bank</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Every question, with the solution attached.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Browse the curated bank one question at a time — option-level explanations included. When you want a timed
        paper instead, build a set from the practice engine.
      </p>
      <div className="mt-9">
        <Suspense fallback={<div className="text-[13px] text-ink-500">Loading the bank…</div>}>
          <QuestionBank />
        </Suspense>
      </div>
    </div>
  );
}
