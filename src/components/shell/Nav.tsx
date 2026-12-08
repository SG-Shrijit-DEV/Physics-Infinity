"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Search, X, Command } from "lucide-react";
import { NAV, NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { useLearner } from "@/components/providers/LearnerProvider";
import { levelOf, rankOf, chapterPct } from "@/lib/state";
import { CHAPTERS } from "@/data/curriculum";

const MAIN = [
  { label: "Learn", href: "/learn" },
  { label: "Practice", href: "/practice" },
  { label: "Simulations", href: "/simulations" },
  { label: "FPM Classes", href: "/fpm" },
  { label: "Library", href: "/library" },
  { label: "Olympiad", href: "/olympiad" },
];

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const { state, ready } = useLearner();
  const lvl = levelOf(state.xp);

  // Read the scroll position once on mount, then only on real scroll events, so the
  // first paint is already correct and no state is written during the effect body.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // A route change closes the menu — derived, not stored.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Progress hairline */}
      {ready && state.xp > 0 && (
        <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-plasma-500 via-quark-400 to-gluon-400 transition-all duration-700"
            style={{ width: `${Math.min(100, (Object.keys(state.chapters).filter((id) => chapterPct(state.chapters[id]) > 0).length / CHAPTERS.length) * 100)}%` }}
          />
        </div>
      )}

      <header
        className={cn(
          "no-print sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.07] bg-ink-950/80 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group mr-2 flex shrink-0 items-center gap-2.5">
            <Logo />
            <div className="hidden flex-col leading-none sm:flex">
              <span className="text-[13.5px] font-semibold tracking-tight text-white">Physics Infinity</span>
              <span className="mt-0.5 text-[9.5px] tracking-[0.18em] text-ink-400">CLASS 10 → IPhO</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {MAIN.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                  isActive(item.href) ? "text-white" : "text-ink-300 hover:text-white",
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-plasma-400 to-transparent" />
                )}
              </Link>
            ))}
            <div className="relative">
              <button
                onClick={() => setMore((v) => !v)}
                onBlur={() => setTimeout(() => setMore(false), 150)}
                aria-expanded={more}
                aria-haspopup="menu"
                className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium text-ink-300 transition-colors hover:text-white"
              >
                More <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", more && "rotate-180")} />
              </button>
              {more && (
                <div className="absolute left-0 top-full z-50 mt-2 w-[420px] animate-scale-in rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl backdrop-blur-2xl">
                  <div className="grid grid-cols-2 gap-1">
                    {NAV.filter((n) => !MAIN.some((m) => m.href === n.href)).map((n) => (
                      <Link
                        key={n.href}
                        href={n.href}
                        className="group rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                      >
                        <div className="text-[13px] font-medium text-ink-100 group-hover:text-white">{n.label}</div>
                        <div className="mt-0.5 text-[11px] leading-snug text-ink-400">{n.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <form
              action="/search"
              role="search"
              className="group flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pl-3 pr-1 text-[12.5px] text-ink-400 transition-colors focus-within:border-white/25 hover:border-white/20"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <input
                name="q"
                aria-label="Search chapters, concepts, formulas and books"
                placeholder="Search…"
                autoComplete="off"
                onFocus={(e) => {
                  // A click on the field opens the palette; typing keeps working either way.
                  if (e.currentTarget.value === "") onOpenPalette();
                }}
                className="h-8 w-[92px] bg-transparent text-[12.5px] text-ink-100 placeholder:text-ink-500 focus:outline-none md:w-[150px] focus:md:w-[220px] transition-[width]"
              />
              <kbd className="mr-1 hidden items-center gap-0.5 rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-ink-400 md:flex">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </form>

            <Link
              href="/dashboard"
              className="hidden h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-1.5 pr-3 transition-colors hover:border-white/20 md:flex"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-plasma-500 to-quark-500 text-[10px] font-bold text-white">
                {ready ? lvl.level : "·"}
              </span>
              <span className="text-[12px] font-medium text-ink-200">
                {ready ? rankOf(lvl.level).name : "Explorer"}
              </span>
            </Link>

            <Link
              href="/fpm/enroll"
              className="hidden h-9 items-center rounded-full bg-white px-4 text-[13px] font-semibold text-ink-950 transition-transform hover:scale-[1.02] sm:flex"
            >
              Join FPM
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-200 lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile sheet */}
        {open && (
          <div id="mobile-nav" className="animate-fade border-t border-white/8 bg-ink-950/95 px-4 py-4 backdrop-blur-2xl lg:hidden">
            <div className="grid gap-4">
              {NAV_GROUPS.map((g) => (
                <div key={g}>
                  <div className="mb-1.5 px-1 text-[10px] font-semibold tracking-[0.2em] text-ink-500 uppercase">{g}</div>
                  <div className="grid grid-cols-2 gap-1">
                    {NAV.filter((n) => n.group === g).map((n) => (
                      <Link
                        key={n.href}
                        href={n.href}
                        className={cn(
                          "rounded-xl px-3 py-2 text-[13px] transition-colors",
                          isActive(n.href) ? "bg-white/[0.07] text-white" : "text-ink-300 hover:bg-white/[0.04]",
                        )}
                      >
                        {n.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link href="/fpm/enroll" className="mt-1 grid h-11 place-items-center rounded-full bg-white text-[13px] font-semibold text-ink-950">
                Join FPM Classes
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span
      className="relative grid place-items-center rounded-xl border border-white/12 bg-gradient-to-br from-ink-800 to-ink-950 shadow-[0_0_24px_-6px_rgba(51,102,255,0.6)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 32 32" width={size * 0.72} height={size * 0.72} fill="none">
        <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="url(#g1)" strokeWidth="1.4" transform="rotate(-28 16 16)" />
        <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="url(#g1)" strokeWidth="1.4" transform="rotate(28 16 16)" opacity="0.75" />
        <ellipse cx="16" cy="16" rx="13" ry="5.2" stroke="url(#g1)" strokeWidth="1.2" transform="rotate(82 16 16)" opacity="0.5" />
        <circle cx="16" cy="16" r="2.6" fill="white" />
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="32" y2="32">
            <stop stopColor="#8fb4ff" />
            <stop offset="0.55" stopColor="#bf7dff" />
            <stop offset="1" stopColor="#4edbb0" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
