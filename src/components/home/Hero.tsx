"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { TOTAL_CHAPTERS, TOTAL_FORMULAS } from "@/data/curriculum";
import { BtnLink } from "@/components/ui/Button";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* copy */}
          <div className={mounted ? "animate-rise" : "opacity-0"}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[11.5px] text-ink-300 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gluon-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gluon-400" />
              </span>
              FPM Classes now open — daily mentored batches
              <ArrowRight className="h-3 w-3" />
            </div>

            <h1 className="display mt-7 text-[clamp(2.6rem,6.2vw,5.1rem)]">
              <span className="block text-white">The whole of physics.</span>
              <span className="text-aurora block">One unbroken path.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-ink-300 sm:text-[16.5px]">
              Start at <span className="text-ink-100">Class 10</span>. Keep going through JEE Main, JEE Advanced,
              NSEP, INPhO, APhO and IPhO — without ever leaving the chapter you are on.{" "}
              <span className="text-ink-100">{TOTAL_CHAPTERS} concept chapters</span>,{" "}
              <span className="text-ink-100">{TOTAL_FORMULAS} formulas</span>, graded problems from intuition to
              research level, live simulations, and a free library of every physics book that can legally be read online.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <BtnLink href="/learn" size="lg" variant="primary">
                Enter the knowledge tree <ArrowRight className="h-4 w-4" />
              </BtnLink>
              <BtnLink href="/fpm" size="lg" variant="outline">
                <Play className="h-3.5 w-3.5" /> See the FPM programme
              </BtnLink>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/8 pt-6">
              {[
                ["4,800+", "graded problems"],
                ["10", "interactive labs"],
                ["28", "free books"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="display text-2xl text-white tabular">{v}</div>
                  <div className="mt-1 text-[11px] text-ink-400">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* visual: orbital system */}
          <div className="relative">
            <OrbitalVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function OrbitalVisual() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const nodes = [
      { label: "Class 10", r: 0.34, speed: 0.24, size: 3, hue: 200, phase: 0 },
      { label: "Class 11", r: 0.48, speed: 0.18, size: 3, hue: 220, phase: 1.7 },
      { label: "JEE Main", r: 0.62, speed: 0.14, size: 4, hue: 250, phase: 3.1 },
      { label: "JEE Adv", r: 0.76, speed: 0.11, size: 4, hue: 275, phase: 4.5 },
      { label: "NSEP", r: 0.9, speed: 0.085, size: 3, hue: 300, phase: 0.9 },
      { label: "INPhO", r: 1.04, speed: 0.067, size: 3, hue: 155, phase: 2.4 },
      { label: "APhO", r: 1.18, speed: 0.052, size: 3, hue: 170, phase: 5.4 },
      { label: "IPhO", r: 1.32, speed: 0.04, size: 4, hue: 40, phase: 3.9 },
    ];

    let start = 0;
    const loop = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const base = Math.min(w, h) / 2.9;

      // glow core
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.75);
      g.addColorStop(0, "rgba(120,160,255,0.30)");
      g.addColorStop(0.35, "rgba(90,120,255,0.10)");
      g.addColorStop(1, "rgba(90,120,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, base * 0.78, 0, Math.PI * 2);
      ctx.fill();

      // orbit ellipses
      nodes.forEach((n, i) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.4 + i * 0.055);
        ctx.beginPath();
        ctx.ellipse(0, 0, base * n.r, base * n.r * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${n.hue},80%,72%,${0.10 + (i === 7 ? 0.14 : 0)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // nodes
      nodes.forEach((n, i) => {
        const ang = t * n.speed + n.phase;
        const ex = base * n.r * Math.cos(ang);
        const ey = base * n.r * 0.42 * Math.sin(ang);
        const rot = -0.4 + i * 0.055;
        const x = cx + ex * Math.cos(rot) - ey * Math.sin(rot);
        const y = cy + ex * Math.sin(rot) + ey * Math.cos(rot);
        // trail
        for (let k = 1; k < 8; k++) {
          const a2 = ang - k * 0.07;
          const ex2 = base * n.r * Math.cos(a2);
          const ey2 = base * n.r * 0.42 * Math.sin(a2);
          const x2 = cx + ex2 * Math.cos(rot) - ey2 * Math.sin(rot);
          const y2 = cy + ex2 * Math.sin(rot) + ey2 * Math.cos(rot);
          ctx.beginPath();
          ctx.arc(x2, y2, n.size * (1 - k / 10) * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${n.hue},85%,72%,${0.22 * (1 - k / 8)})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.shadowColor = `hsl(${n.hue},90%,70%)`;
        ctx.shadowBlur = 14;
        ctx.fillStyle = `hsl(${n.hue},90%,78%)`;
        ctx.arc(x, y, n.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // label
        ctx.fillStyle = `hsla(${n.hue},60%,88%,0.85)`;
        ctx.font = "10px var(--font-geist-mono, monospace)";
        ctx.fillText(n.label, x + 9, y + 3.5);
      });

      // core
      ctx.beginPath();
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "#7ba0ff";
      ctx.shadowBlur = 34;
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent p-2 backdrop-blur-sm">
        <canvas ref={ref} className="block h-[380px] w-full sm:h-[460px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/8 bg-ink-950/70 px-3 py-2 backdrop-blur-md">
          <span className="text-[10.5px] text-ink-400">one continuous orbit</span>
          <span className="font-mono text-[10px] text-plasma-300">class 10 → ipho</span>
        </div>
      </div>
      <div className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-900/90 px-3 py-1.5 text-[10.5px] text-ink-300 backdrop-blur animate-floaty">
        <Sparkles className="h-3 w-3 text-photon-400" /> no class-based silos
      </div>
    </div>
  );
}
