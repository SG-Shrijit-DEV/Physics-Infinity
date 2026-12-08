import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/Primitives";
import { Planner } from "@/components/dashboard/Planner";

export const metadata: Metadata = {
  title: "Study Planner",
  description: "Build a 6-month, 1-year or 2-year plan from your real available hours — with an honest capacity check.",
};

export default function PlannerPage() {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Study planner</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Most study plans fail at the arithmetic.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        You cannot cover 400 hours of material in 100 available hours. Enter your real hours and this planner
        builds a week-by-week schedule — or tells you plainly that it does not fit.
      </p>
      <div className="mt-9">
        <Planner />
      </div>
    </div>
  );
}
