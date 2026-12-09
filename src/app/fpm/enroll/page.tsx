import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { SectionLabel, Chip } from "@/components/ui/Primitives";
import { EnrollWizard } from "@/components/fpm/EnrollWizard";
import { CLASSROOMS } from "@/data/fpm";

export const metadata: Metadata = {
  title: "Enroll in FPM Classes",
  description: "Choose your FPM classroom, set your target and get your first week of homework immediately.",
};

export default function EnrollPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/fpm" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> FPM Classes
      </Link>
      <SectionLabel className="mt-6">Enrollment</SectionLabel>
      <h1 className="display mt-5 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] text-white">
        Three questions, then your programme starts.
      </h1>
      <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
        No payment wall in this demo: pick a classroom, we store it in your browser and your dashboard,
        timetable and homework immediately reflect the programme. {CLASSROOMS.length} batches available.
      </p>

      <div className="mt-9">
        <EnrollWizard />
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          "Everything outside FPM stays free forever",
          "Progress is stored locally — no account needed",
          "You can switch classrooms at any time",
        ].map((t) => (
          <div key={t} className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-gluon-400" />
            <span className="text-[11.5px] leading-relaxed text-ink-300">{t}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Chip tone="neutral">Self-paced path</Chip>
        <span className="text-[11.5px] text-ink-500">
          or just <Link href="/learn" className="text-plasma-300 hover:text-plasma-200">open the knowledge tree</Link>{" "}
          and study without a programme.
        </span>
      </div>
    </div>
  );
}
