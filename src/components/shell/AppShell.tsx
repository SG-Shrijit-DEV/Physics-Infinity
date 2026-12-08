"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LearnerProvider, useLearner } from "@/components/providers/LearnerProvider";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { levelOf, rankOf } from "@/lib/state";
import { cn } from "@/lib/cn";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LearnerProvider>
      <ShellInner>{children}</ShellInner>
    </LearnerProvider>
  );
}

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { state, ready } = useLearner();
  const lvl = levelOf(state.xp);
  const rank = rankOf(lvl.level);

  // Hide the marketing chrome inside immersive chapter/practice views? No — keep it, but add focus mode class.
  const immersive = pathname.includes("/practice/run") || pathname.includes("/simulations/");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 aurora opacity-[0.55]" />
        <div className="absolute inset-0 grid-bg opacity-[0.5] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-20%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-plasma-600/10 blur-[140px] animate-drift" />
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <Nav onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main" tabIndex={-1} className={cn("flex-1 focus:outline-none", immersive && "pb-0")}>
        {children}
      </main>

      {!immersive && <Footer />}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {/* Floating rank pill */}
      {ready && state.xp > 0 && !immersive && (
        <Link
          href="/dashboard"
          className="no-print fixed bottom-5 right-5 z-40 hidden items-center gap-3 rounded-full border border-white/10 bg-ink-900/85 px-3 py-2 text-xs backdrop-blur-xl transition-colors hover:border-white/20 sm:flex"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-plasma-500 to-quark-500 text-[11px] font-semibold text-white">
            {lvl.level}
          </span>
          <span className="flex flex-col leading-tight">
            <span className={cn("font-medium", rank.hue)}>{rank.name}</span>
            <span className="text-[10px] text-ink-400 tabular">{state.xp.toLocaleString()} XP</span>
          </span>
        </Link>
      )}
    </div>
  );
}
