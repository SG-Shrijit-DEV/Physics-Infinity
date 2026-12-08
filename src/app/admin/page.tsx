import type { Metadata } from "next";
import Link from "next/link";
import {
  Database, Video, LineChart, Users, FileQuestion, ShieldCheck, ArrowRight, CircleAlert,
} from "lucide-react";
import { CHAPTERS, DOMAINS } from "@/data/curriculum";
import { SectionLabel, Card, Chip, Progress, TONE_TEXT } from "@/components/ui/Primitives";
import { BOOKS } from "@/data/library";
import { SIMS } from "@/data/sims";
import { ENTRIES } from "@/data/encyclopedia";
import { CLASSROOMS, TOTAL_SEATS } from "@/data/fpm";
import { videosFor } from "@/data/videoFallback";
import { MCQS } from "@/data/questions/mcqs";
import { totalQuestionCapacity, totalReachableQuestions } from "@/lib/questions";
import { CHAPTER_GENERATORS } from "@/data/questions/generators";

export const metadata: Metadata = {
  title: "Admin — Content & Analytics",
  description: "Internal content health, coverage matrix and video inventory.",
  robots: { index: false },
};

export default function AdminPage() {
  const vidsOf = (c: (typeof CHAPTERS)[number]) => videosFor(c.id, c.videos) ?? [];
  const withVideos = CHAPTERS.filter((c) => vidsOf(c).length > 0);
  const totalVideos = CHAPTERS.reduce((s, c) => s + vidsOf(c).length, 0);
  const deepWords = CHAPTERS.reduce((s, c) => s + (c.deepDive ? c.deepDive.split(/\s+/).length : 0), 0);
  const generatorKeys = Object.values(CHAPTER_GENERATORS).reduce((s, v) => s + v.length, 0);
  const totalFormulas = CHAPTERS.reduce((s, c) => s + c.formulas.length, 0);
  const withDeepDive = CHAPTERS.filter((c) => c.deepDive).length;
  const withConcept = CHAPTERS.filter((c) => ENTRIES.some((e) => e.chapterIds.includes(c.id)));
  const withGenerators = CHAPTERS.filter((c) => (CHAPTER_GENERATORS[c.id]?.length ?? 0) > 0);
  // mirror of the CI gate in scripts/check-content.mjs
  const cycles: string[][] = [];
  {
    const state = new Map<string, number>();
    const stack: string[] = [];
    const visit = (id: string) => {
      if (state.get(id) === 2) return;
      if (state.get(id) === 1) {
        cycles.push([...stack.slice(stack.indexOf(id)), id]);
        return;
      }
      state.set(id, 1);
      stack.push(id);
      for (const p of CHAPTERS.find((c) => c.id === id)?.prereqs ?? []) if (CHAPTERS.some((c) => c.id === p)) visit(p);
      stack.pop();
      state.set(id, 2);
    };
    CHAPTERS.forEach((c) => visit(c.id));
  }

  const coverage = DOMAINS.map((d) => {
    const chs = CHAPTERS.filter((c) => c.domain === d.id);
    const videos = chs.reduce((s, c) => s + vidsOf(c).length, 0);
    return { d, chapters: chs.length, videos, formulas: chs.reduce((s, c) => s + c.formulas.length, 0) };
  });

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <SectionLabel>Admin</SectionLabel>
          <h1 className="display mt-4 text-[clamp(2rem,4.4vw,3rem)] text-white">Content & analytics</h1>
        </div>
        <Chip tone="photon">internal · not indexed</Chip>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { icon: Database, k: "Chapters", v: CHAPTERS.length, s: "across 10 domains" },
          { icon: Video, k: "Videos", v: totalVideos, s: `${withVideos.length} chapters covered` },
          { icon: FileQuestion, k: "Formulas", v: totalFormulas, s: "with conditions" },
          { icon: Users, k: "Seats", v: TOTAL_SEATS, s: `${CLASSROOMS.length} batches` },
          { icon: LineChart, k: "Deep dives", v: withDeepDive, s: `${deepWords.toLocaleString("en")} words` },
        ].map(({ icon: Icon, k, v, s }) => (
          <Card key={k} className="p-4">
            <Icon className="h-3.5 w-3.5 text-ink-400" />
            <div className="mt-3 font-mono text-xl text-white tabular">{v}</div>
            <div className="text-[11px] text-ink-300">{k}</div>
            <div className="text-[10px] text-ink-500">{s}</div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-white/[0.06] px-5 py-3">
            <span className="text-[12px] font-medium text-white">Coverage matrix</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-white/[0.05] bg-white/[0.02]">
                  {["Domain", "Chapters", "Videos", "Formulas", "Video coverage"].map((h) => (
                    <th key={h} className="px-5 py-2.5 text-[10px] font-medium uppercase tracking-wider text-ink-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {coverage.map(({ d, chapters, videos, formulas }) => {
                  const chsWithVideo = CHAPTERS.filter((c) => c.domain === d.id && vidsOf(c).length > 0).length;
                  const pct = Math.round((chsWithVideo / chapters) * 100);
                  return (
                    <tr key={d.id} className="border-b border-white/[0.04] last:border-0">
                      <td className="px-5 py-2.5">
                        <Link href={`/learn?domain=${d.id}`} className={`text-[11.5px] hover:underline ${TONE_TEXT[d.hue]}`}>{d.title}</Link>
                      </td>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-ink-300">{chapters}</td>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-ink-300">{videos}</td>
                      <td className="px-5 py-2.5 font-mono text-[11px] text-ink-300">{formulas}</td>
                      <td className="px-5 py-2.5">
                        <div className="flex items-center gap-2">
                          <Progress value={pct} className="w-24" height={3} tone={pct >= 80 ? "gluon" : pct >= 40 ? "photon" : "tachyon"} />
                          <span className="font-mono text-[10px] text-ink-500">{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-3">
          <Card className="p-5">
            <div className="text-[11px] font-medium text-ink-200">Content health</div>
            <div className="mt-3 space-y-2.5">
              {[
                ["Chapters with video", `${withVideos.length}/${CHAPTERS.length}`, withVideos.length === CHAPTERS.length],
                ["Chapters with deep dive", `${withDeepDive}/${CHAPTERS.length}`, withDeepDive === CHAPTERS.length],
                ["Prerequisite edges", String(CHAPTERS.reduce((s, c) => s + c.prereqs.length, 0)), true],
                ["Prerequisite cycles", String(cycles.length), cycles.length === 0],
                ["Chapters with concept entry", `${withConcept.length}/${CHAPTERS.length}`, withConcept.length === CHAPTERS.length],
                ["Chapters with generators", `${withGenerators.length}/${CHAPTERS.length}`, withGenerators.length === CHAPTERS.length],
                ["Chapters with ≥3 pitfalls", `${CHAPTERS.filter((c) => c.pitfalls.length >= 3).length}/${CHAPTERS.length}`, CHAPTERS.every((c) => c.pitfalls.length >= 3)],
                ["Chapters with ≥4 formulas", `${CHAPTERS.filter((c) => c.formulas.length >= 4).length}/${CHAPTERS.length}`, CHAPTERS.every((c) => c.formulas.length >= 4)],
                ["Curated MCQs", String(MCQS.length), true],
                ["Hand-written MCQs", String(MCQS.filter((m) => !m.id.startsWith("rb-")).length), true],
                ["Distinct stems (measured)", totalReachableQuestions().toLocaleString("en"), true],
                ["Graded problems (floor)", totalQuestionCapacity().toLocaleString("en"), true],
                ["Generator families", String(generatorKeys), true],
              ].map(([k, v, ok]) => (
                <div key={String(k)} className="flex items-center justify-between text-[10.5px]">
                  <span className="text-ink-400">{k}</span>
                  <span className={ok ? "font-mono text-gluon-300" : "font-mono text-photon-400"}>{v}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-[11px] font-medium text-ink-200">Inventory</div>
            <div className="mt-3 space-y-1.5 text-[10.5px]">
              {[
                ["Library books", BOOKS.length],
                ["Simulations", SIMS.length],
                ["Encyclopedia entries", ENTRIES.length],
                ["Classrooms", CLASSROOMS.length],
                ["Domains", DOMAINS.length],
              ].map(([k, v]) => (
                <div key={String(k)} className="flex items-center justify-between">
                  <span className="text-ink-400">{k}</span>
                  <span className="font-mono text-ink-200">{v}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, t: "Question bank", d: "Generated + curated MCQs, stage-tagged", href: "/practice" },
          { icon: Video, t: "Video library", d: "Curated one-shots plus olympiad playlists", href: "/library" },
          { icon: LineChart, t: "Learner analytics", d: "Per-chapter mastery, seen on the dashboard", href: "/dashboard" },
        ].map(({ icon: Icon, t, d, href }) => (
          <Link key={t} href={href}>
            <Card hover className="flex items-center gap-3 p-4">
              <Icon className="h-4 w-4 shrink-0 text-ink-400" />
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-white">{t}</div>
                <div className="truncate text-[10.5px] text-ink-500">{d}</div>
              </div>
              <ArrowRight className="ml-auto h-3 w-3 shrink-0 text-ink-600" />
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2 rounded-xl border border-photon-400/20 bg-photon-400/[0.05] px-4 py-3">
        <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-photon-400" />
        <p className="text-[11px] leading-relaxed text-photon-200/85">
          This page is a static build of the content inventory. In production it would be gated behind staff auth and
          would write back to the question and video stores.
        </p>
      </div>
    </div>
  );
}
