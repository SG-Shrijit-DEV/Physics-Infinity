import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionLabel } from "@/components/ui/Primitives";
import { HomeworkBoard } from "@/components/fpm/HomeworkBoard";

export const metadata: Metadata = {
  title: "Daily Homework",
  description: "A new FPM assignment every day — reading, lecture, practice sets, lab work and revision, all auto-graded with solutions.",
};

export default function HomeworkPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/fpm" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> FPM Classes
      </Link>
      <SectionLabel className="mt-6">Homework</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Today&apos;s assignment is already waiting.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Homework is generated fresh every day from the programme week — the right chapter, the right ladder stage,
        and a revision task for whatever is due. Complete it and it is marked instantly.
      </p>
      <div className="mt-9">
        <HomeworkBoard />
      </div>
    </div>
  );
}
