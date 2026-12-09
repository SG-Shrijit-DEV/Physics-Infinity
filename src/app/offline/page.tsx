import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, WifiOff, BookOpen, Download } from "lucide-react";
import { CHAPTERS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are offline. Pages you have already opened are still readable.",
  robots: { index: false },
};

export default function OfflinePage() {
  // A stable shortlist: the foundations are the ones worth having cached first.
  const starters = CHAPTERS.filter((c) => c.level <= 2).slice(0, 8);

  return (
    <div className="mx-auto flex max-w-[820px] flex-col items-start px-4 py-16 sm:px-6">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/12 bg-white/[0.03]">
        <WifiOff className="h-5 w-5 text-photon-400" />
      </span>
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-500">offline</div>
      <h1 className="display mt-4 text-[clamp(2rem,5vw,3rem)] text-white">No network. Nothing is lost.</h1>
      <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ink-300">
        Every page you have already opened is stored on this device, and your progress, notes and mistake log were
        never on a server to begin with. Chapters you have visited will open normally — try the ones below.
      </p>

      <div className="mt-8 grid w-full gap-2 sm:grid-cols-2">
        {starters.map((c) => (
          <Link
            key={c.id}
            href={`/learn/${c.id}`}
            className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/20"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-ink-400" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] text-ink-100">{c.title}</span>
              <span className="block truncate text-[10.5px] text-ink-500">{c.minutes} min · {c.classTag === "Olympiad" || c.classTag === "University" ? c.classTag : `Class ${c.classTag}`}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4">
        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-200">
          <Download className="h-3 w-3" /> Want a chapter readable forever?
        </div>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-400">
          Open it once while online and print it to PDF — the notes and formula sheet are built to print on paper.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/learn" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-ink-950">
          Open the knowledge tree
        </Link>
        <Link href="/" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 px-6 text-[13px] text-ink-200 hover:border-white/25">
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>
      </div>
    </div>
  );
}
