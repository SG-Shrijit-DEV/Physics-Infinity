import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/nav";
import { Logo } from "./Nav";
import { TOTAL_CHAPTERS, TOTAL_FORMULAS } from "@/data/curriculum";
import { totalQuestionCapacity } from "@/lib/questions";

export function Footer() {
  return (
    <footer className="no-print relative mt-24 border-t border-white/[0.07] bg-ink-950/60">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={34} />
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-tight text-white">Physics Infinity</span>
                <span className="mt-1 text-[10px] tracking-[0.2em] text-ink-400">FROM FIRST PRINCIPLES</span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ink-400">
              One continuous physics journey — Class 10 to IPhO. {TOTAL_CHAPTERS} concept chapters,{" "}
              {TOTAL_FORMULAS} formulas, {totalQuestionCapacity().toLocaleString("en")} graded problems, simulations, and a mentored FPM programme.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["No paywall on theory", "Free book library", "Olympiad-ready"].map((t) => (
                <span key={t} className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-ink-400">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-500">{col.title}</div>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} className="text-[13px] text-ink-300 transition-colors hover:text-white">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-[11.5px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Physics Infinity. Built for students who want the whole of physics, not a shortcut.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>All embedded lectures belong to their creators.</span>
            <Link href="/fpm" className="hover:text-ink-300">FPM Classes</Link>
            <Link href="/dashboard" className="hover:text-ink-300">Dashboard</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
