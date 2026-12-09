import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, TriangleAlert } from "lucide-react";
import { ROADMAPS } from "@/data/roadmaps";
import { chapter as getChapter } from "@/data/curriculum";
import { SectionLabel, Card, Chip, TONE_TEXT } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Roadmaps",
  description: "Seven structured paths from Class 10: boards, JEE Main, JEE Advanced, NSEP, INPhO, IPhO and engineering physics.",
};

export default function RoadmapsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <SectionLabel>Roadmaps</SectionLabel>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-white">
        Seven ways up the same mountain.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-300">
        A roadmap is only a chapter ordering plus a time budget. Pick the destination, follow the milestones, and
        use the knowledge tree for the actual learning.
      </p>

      <div className="mt-10 space-y-4">
        {ROADMAPS.map((r) => {
          const allChapters = [...new Set(r.milestones.flatMap((m) => m.chapterIds))];
          const totalMin = allChapters.reduce((s, id) => s + (getChapter(id)?.minutes ?? 0), 0);
          return (
            <Card key={r.slug} className="overflow-hidden">
              <div className="grid lg:grid-cols-[380px_1fr]">
                <div className="border-b border-white/[0.07] p-6 lg:border-b-0 lg:border-r">
                  <div className="flex items-center gap-2">
                    <Chip tone={r.hue}>{r.duration}</Chip>
                    <Chip tone="neutral">{r.weeklyLoad} / week</Chip>
                  </div>
                  <h2 className="display mt-4 text-2xl text-white">{r.title}</h2>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-400">{r.subtitle}</p>
                  <p className="mt-4 text-[12px] leading-relaxed text-ink-300">{r.promise}</p>

                  <div className="mt-4 space-y-1.5 text-[11px] text-ink-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> {allChapters.length} chapters ·{" "}
                      {Math.round(totalMin / 60)}h of core content
                    </div>
                    <div>For: {r.audience}</div>
                  </div>

                  {r.warning && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-photon-400/20 bg-photon-400/[0.05] px-3 py-2.5">
                      <TriangleAlert className="mt-0.5 h-3 w-3 shrink-0 text-photon-400" />
                      <span className="text-[10.5px] leading-relaxed text-photon-200/85">{r.warning}</span>
                    </div>
                  )}

                  <Link
                    href={`/roadmaps/${r.slug}`}
                    className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[12px] font-semibold text-ink-950"
                  >
                    Open roadmap <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="p-6">
                  <div className="space-y-3">
                    {r.milestones.map((m, i) => (
                      <div key={m.label} className="relative flex gap-3.5">
                        <div className="flex flex-col items-center">
                          <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] font-mono text-[9.5px]", TONE_TEXT[r.hue])}>
                            {i + 1}
                          </span>
                          {i < r.milestones.length - 1 && <span className="mt-1 w-px flex-1 bg-white/8" />}
                        </div>
                        <div className="min-w-0 flex-1 pb-1">
                          <div className="text-[12.5px] font-medium text-ink-100">{m.label}</div>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-ink-500">{m.detail}</p>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {m.chapterIds.slice(0, 5).map((id) => {
                              const ch = getChapter(id);
                              return ch ? (
                                <Link key={id} href={`/learn/${id}`} className="rounded border border-white/8 bg-white/[0.02] px-1.5 py-0.5 text-[9.5px] text-ink-400 hover:border-white/25 hover:text-ink-200">
                                  {ch.title}
                                </Link>
                              ) : null;
                            })}
                            {m.chapterIds.length > 5 && (
                              <span className="rounded border border-white/8 px-1.5 py-0.5 text-[9.5px] text-ink-600">
                                +{m.chapterIds.length - 5}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
