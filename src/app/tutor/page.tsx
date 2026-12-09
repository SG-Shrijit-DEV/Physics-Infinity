import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/Primitives";
import { TutorConsole } from "@/components/ai/TutorConsole";
import { Whiteboard } from "@/components/ai/Whiteboard";
import { DerivationLab } from "@/components/ai/DerivationLab";

export const metadata: Metadata = {
  title: "AI Physics Tutor",
  description: "A Socratic, hints-only physics coach with voice input, spoken replies, a whiteboard and a derivation lab.",
};

export default function TutorPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>The tutor</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        A tutor that refuses to do it for you.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Real tutoring is not explanation — it is the right question at the right moment. This coach reads the
        chapter&apos;s ideas, pitfalls and tricks and pushes you one step at a time. It will not give you a final answer,
        ever.
      </p>

      <div className="mt-9">
        <TutorConsole />
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-5">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Whiteboard</h2>
          <p className="mt-1 text-[11px] text-ink-500">Free-body diagrams, graphs, and algebra you want to see.</p>
          <div className="mt-4">
            <Whiteboard />
          </div>
        </div>
        <DerivationLab />
      </div>
    </div>
  );
}
