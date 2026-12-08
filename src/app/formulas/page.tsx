import type { Metadata } from "next";
import { FormulaExplorer } from "@/components/chapters/FormulaExplorer";
import { SectionLabel } from "@/components/ui/Primitives";
import { TOTAL_FORMULAS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Formula Universe",
  description: `${TOTAL_FORMULAS} physics formulas, searchable by name, chapter and domain, each with its condition of validity.`,
};

export default function FormulasPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Formula universe</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Every equation, with the condition it actually requires.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        {TOTAL_FORMULAS} formulas from all chapters. Each one carries the caveat that makes it valid — the
        assumption most students forget under exam pressure.
      </p>
      <div className="mt-10">
        <FormulaExplorer />
      </div>
    </div>
  );
}
