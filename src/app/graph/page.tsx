import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/Primitives";
import { DependencyGraph } from "@/components/chapters/DependencyGraph";

export const metadata: Metadata = {
  title: "Concept Dependency Graph",
  description: "Every chapter and every prerequisite edge — see what you must know before what.",
};

export default function GraphPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Dependency graph</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Nothing in physics is out of order.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Each arrow is a prerequisite. If you are stuck in a chapter, the cause is almost always upstream — not in the
        chapter itself. Click any node to trace its full dependency chain.
      </p>
      <div className="mt-9">
        <DependencyGraph />
      </div>
    </div>
  );
}
