import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CLASSROOMS, classroom, DAILY_RHYTHM } from "@/data/fpm";
import { chapter as getChapter, CHAPTERS } from "@/data/curriculum";
import { Chip, SectionLabel, Card, TONE_TEXT } from "@/components/ui/Primitives";
import { BtnLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return CLASSROOMS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = classroom(slug);
  if (!c) return { title: "Classroom" };
  return { title: c.name, description: c.blurb, alternates: { canonical: `/fpm/classrooms/${c.slug}` } };
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function ClassroomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = classroom(slug);
  if (!c) notFound();

  const chapters = c.chapterIds.map(getChapter).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const totalMinutes = chapters.reduce((s, ch) => s + ch.minutes, 0);
  const phases = [
    { name: "Phase 1 · Foundations", range: chapters.slice(0, Math.ceil(chapters.length / 3)) },
    { name: "Phase 2 · Core", range: chapters.slice(Math.ceil(chapters.length / 3), Math.ceil((2 * chapters.length) / 3)) },
    { name: "Phase 3 · Advanced", range: chapters.slice(Math.ceil((2 * chapters.length) / 3)) },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/fpm/classrooms" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> All classrooms
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone={c.hue}>{c.target}</Chip>
            <Chip tone="neutral">{c.duration}</Chip>
            <Chip tone="neutral">{c.weeklyHours}h / week</Chip>
          </div>
          <h1 className="display mt-5 text-[clamp(2rem,4.4vw,3.2rem)] text-white">{c.name}</h1>
          <p className="mt-3 text-[14px] text-ink-400">{c.forWhom}</p>
          <p className="mt-5 text-[14.5px] leading-relaxed text-ink-200">{c.blurb}</p>

          <div className="mt-8">
            <SectionLabel>Outcomes</SectionLabel>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {c.outcomes.map((o) => (
                <div key={o} className="flex gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-3">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gluon-400" />
                  <span className="text-[12.5px] leading-relaxed text-ink-200">{o}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9">
            <SectionLabel>Syllabus</SectionLabel>
            <p className="mt-3 text-[12.5px] text-ink-400">
              {chapters.length} chapters · about {Math.round(totalMinutes / 60)} hours of focused study content
            </p>
            <div className="mt-4 space-y-4">
              {phases.map((p) => (
                <div key={p.name}>
                  <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-ink-500">{p.name}</div>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {p.range.map((ch, i) => (
                      <Link
                        key={ch.id}
                        href={`/learn/${ch.id}`}
                        className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/20"
                      >
                        <span className="font-mono text-[10px] text-ink-600 tabular">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12.5px] text-ink-100">{ch.title}</span>
                          <span className="block text-[10px] text-ink-500">{ch.ideas[0]?.slice(0, 52)}…</span>
                        </span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-ink-600 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-300" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9">
            <SectionLabel>Assessment</SectionLabel>
            <div className="mt-4 space-y-2">
              {c.assessment.map((a, i) => (
                <div key={a} className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
                  <span className={cn("grid h-6 w-6 place-items-center rounded-md border border-white/10 bg-white/[0.04] font-mono text-[10px]", TONE_TEXT[c.hue])}>
                    {i + 1}
                  </span>
                  <span className="text-[12.5px] text-ink-200">{a}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9">
            <SectionLabel>Daily rhythm for this batch</SectionLabel>
            <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
              <p className="text-[12.5px] leading-relaxed text-ink-300">
                Every batch runs the same structure — a morning problem, a concept lecture, derivation notes, a timed
                practice set, a doubt window and a night revision block — shifted to fit the batch&apos;s own hours.
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-ink-500">
                The hour-by-hour clock is part of the batch, not the marketing page.
              </p>
              <BtnLink href="/fpm/schedule" variant="outline" size="sm" className="mt-3">See the rhythm after joining</BtnLink>
            </div>
          </div>
        </div>

        <aside className="space-y-3">
          <Card className="p-5">
            <div className="eyebrow">Batch</div>
            <div className="mt-3 space-y-2 text-[12px]">
              <div className="flex items-center justify-between"><span className="text-ink-400">Seats</span><span className="font-mono text-ink-100">{c.seats}</span></div>
              <div className="flex items-center justify-between"><span className="text-ink-400">Duration</span><span className="font-mono text-ink-100">{c.duration}</span></div>
              <div className="flex items-center justify-between"><span className="text-ink-400">Weekly hours</span><span className="font-mono text-ink-100">{c.weeklyHours}</span></div>
              <div className="flex items-center justify-between"><span className="text-ink-400">Lecture track</span><span className="font-mono text-ink-100">{c.videoTrack}</span></div>
            </div>
            <div className="mt-4 border-t border-white/8 pt-3">
              <div className="eyebrow">Class days</div>
              <div className="mt-2 space-y-1">
                {c.classDays.map((d) => (
                  <div key={d} className="flex items-center justify-between text-[11.5px]">
                    <span className="text-ink-300">{DAYS[d]}</span>
                    <span className="text-ink-600">members only</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-ink-600">
                Session times are released inside the batch after enrollment. We do not publish them.
              </p>
            </div>
            <BtnLink href="/fpm/enroll" className="mt-4 w-full" size="sm">Enroll in this batch</BtnLink>
          </Card>

          <Card className="p-5">
            <div className="eyebrow">Start now, free</div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-400">
              You can follow this chapter list on your own right now. Open the first chapter and start at stage 1.
            </p>
            {chapters[0] && (
              <BtnLink href={`/learn/${chapters[0].id}`} variant="outline" className="mt-3 w-full" size="sm">
                Open {chapters[0].title}
              </BtnLink>
            )}
          </Card>

          <Card className="p-5">
            <div className="eyebrow">Other batches</div>
            <div className="mt-2 space-y-1">
              {CLASSROOMS.filter((x) => x.slug !== c.slug).slice(0, 4).map((x) => (
                <Link key={x.slug} href={`/fpm/classrooms/${x.slug}`} className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[11.5px] text-ink-300 hover:bg-white/[0.05]">
                  {x.short} <ArrowRight className="h-2.5 w-2.5" />
                </Link>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

