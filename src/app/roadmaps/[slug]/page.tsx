import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Check, TriangleAlert } from "lucide-react";
import { ROADMAPS, roadmap } from "@/data/roadmaps";
import { chapter as getChapter } from "@/data/curriculum";
import { SectionLabel, Card, Chip, TONE_TEXT, Progress } from "@/components/ui/Primitives";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return ROADMAPS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = roadmap(slug);
  if (!r) return { title: "Roadmap" };
  return { title: r.title, description: r.subtitle, alternates: { canonical: `/roadmaps/${r.slug}` } };
}

export default async function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = roadmap(slug);
  if (!r) notFound();

  const allChapters = [...new Set(r.milestones.flatMap((m) => m.chapterIds))];
  const totalMin = allChapters.reduce((s, id) => s + (getChapter(id)?.minutes ?? 0), 0);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/roadmaps" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> All roadmaps
      </Link>

      <div className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone={r.hue}>{r.duration}</Chip>
          <Chip tone="neutral">{r.weeklyLoad} / week</Chip>
          <Chip tone="neutral">{allChapters.length} chapters</Chip>
          <Chip tone="neutral">{Math.round(totalMin / 60)}h core content</Chip>
        </div>
        <h1 className="display mt-5 text-[clamp(2rem,4.6vw,3.3rem)] text-white">{r.title}</h1>
        <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-300">{r.subtitle}</p>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink-400">{r.promise}</p>
        {r.warning && (
          <div className="mt-5 flex max-w-2xl items-start gap-2 rounded-xl border border-photon-400/20 bg-photon-400/[0.05] px-4 py-3">
            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-photon-400" />
            <span className="text-[11.5px] leading-relaxed text-photon-200/85">{r.warning}</span>
          </div>
        )}
      </div>

      <div className="mt-10 space-y-3">
        {r.milestones.map((m, i) => (
          <Card key={m.label} className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.04] font-mono text-[11px]", TONE_TEXT[r.hue])}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-[14px] font-medium text-white">{m.label}</h2>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-400">{m.detail}</p>
                </div>
              </div>
              <Chip tone="neutral">{m.chapterIds.length} chapters</Chip>
            </div>

            <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
              {m.chapterIds.map((id) => {
                const ch = getChapter(id);
                if (!ch) return null;
                return (
                  <Link
                    key={id}
                    href={`/learn/${id}`}
                    className="group flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 transition-colors hover:border-white/20"
                  >
                    <Check className="h-3 w-3 shrink-0 text-ink-600" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] text-ink-100">{ch.title}</span>
                      <span className="block truncate text-[10px] text-ink-500">{ch.classTag === "Olympiad" || ch.classTag === "University" ? ch.classTag : `Class ${ch.classTag}`} · {ch.minutes} min</span>
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-300" />
                  </Link>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-6">
        <SectionLabel>How to follow it</SectionLabel>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["One chapter at a time", "Do not open the next chapter until the current ladder is at 80%."],
            ["Time-box, don't rush", "If a chapter takes twice as long as expected, that is information — not failure."],
            ["Review weekly", "Every Sunday, clear the revision queue before starting anything new."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
              <div className="text-[12px] font-medium text-white">{t}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-400">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href={`/learn/${allChapters[0]}`} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[12.5px] font-semibold text-ink-950">
            Start chapter 1 <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/fpm" className="inline-flex h-10 items-center rounded-full border border-white/12 px-5 text-[12.5px] text-ink-200 hover:border-white/25">
            Follow it inside FPM
          </Link>
          <span className="flex items-center gap-1.5 text-[11px] text-ink-500">
            <Clock className="h-3 w-3" /> Progress is tracked automatically
          </span>
        </div>
      </Card>

      <div className="mt-4">
        <Progress value={0} height={3} />
      </div>
    </div>
  );
}
