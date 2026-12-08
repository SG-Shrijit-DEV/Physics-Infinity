import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { SIMS } from "@/data/sims";
import { SectionLabel, Card, Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";
import { SIM_COMPONENTS } from "@/components/sims/Sims";

export const metadata: Metadata = {
  title: "Virtual Lab",
  description: "Every simulation in one bench — run them side by side, then take the guided worksheet.",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Virtual lab</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Ten benches, no equipment, no permission.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        Real physics is played with, not read. Every bench runs live in your browser — change a parameter and the
        physics responds immediately. Each one ships with three guided prompts so it becomes a lab, not a toy.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {SIMS.map((s) => (
          <a key={s.slug} href={`#${s.slug}`} className={cn("rounded-full border border-white/10 px-2.5 py-1 text-[10.5px] transition-colors hover:border-white/30", TONE_TEXT[s.hue])}>
            {s.title}
          </a>
        ))}
      </div>

      <div className="mt-10 space-y-6">
        {SIMS.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-24">
            <Card className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-ink-600">{String(i + 1).padStart(2, "0")}</span>
                  <FlaskConical className={cn("h-3.5 w-3.5", TONE_TEXT[s.hue])} />
                  <span className="text-[13px] font-medium text-white">{s.title}</span>
                  <Chip tone={s.hue}>{s.tags[0]}</Chip>
                </div>
                <Link href={`/simulations/${s.slug}`} className="inline-flex items-center gap-1 text-[11px] text-plasma-300 hover:text-plasma-200">
                  Open with worksheet <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="p-4 sm:p-5">
                <p className="mb-4 text-[12px] leading-relaxed text-ink-400">{s.blurb}</p>
                <LazySim slug={s.slug} />
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.chapterIds.map((id) => (
                    <Link key={id} href={`/learn/${id}`} className="rounded border border-white/8 px-1.5 py-0.5 text-[9.5px] text-ink-400 hover:border-white/25 hover:text-ink-200">
                      {id.replace(/-/g, " ")}
                    </Link>
                  ))}
                  {s.tags.map((t) => (
                    <span key={t} className="rounded border border-white/[0.05] px-1.5 py-0.5 text-[9.5px] text-ink-600">{t}</span>
                  ))}
                </div>
              </div>
            </Card>
          </section>
        ))}
      </div>
    </div>
  );
}

function LazySim({ slug }: { slug: string }) {
  const C = SIM_COMPONENTS[slug];
  if (!C) return null;
  return <C />;
}
