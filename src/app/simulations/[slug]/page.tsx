import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lightbulb, FlaskConical } from "lucide-react";
import { SIMS, sim } from "@/data/sims";
import { SIM_COMPONENTS } from "@/components/sims/Sims";
import { Chip, SectionLabel } from "@/components/ui/Primitives";
import { chapter as getChapter } from "@/data/curriculum";

export function generateStaticParams() {
  return SIMS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = sim(slug);
  if (!s) return { title: "Simulation" };
  return { title: s.title, description: s.blurb, alternates: { canonical: `/simulations/${s.slug}` } };
}

const PROMPTS: Record<string, string[]> = {
  projectile: [
    "At what angle is the range maximum, and why does the predicted curve flatten as you increase it further?",
    "Set gravity to lunar (1.6). What happens to the range and the flight time separately?",
    "Find an angle pair that gives the same range. What do their flight times have in common?",
  ],
  shm: [
    "Halve the mass. What happens to the period, and does the amplitude change?",
    "Increase damping slowly. At what point does the mass stop crossing the centre?",
    "Pause at maximum displacement. Where has all the energy gone?",
  ],
  waves: [
    "Set both frequencies equal. What do you see, and why is it not a beat pattern?",
    "Move frequency 2 slightly away from frequency 1. How does the beat period scale with the difference?",
    "Set amplitude 2 to zero. What remains?",
  ],
  ydse: [
    "Double the slit separation. What happens to the fringe width, and why?",
    "Change the wavelength from red to violet. Which way do the fringes move?",
    "Predict the fringe width formula before reading the readout.",
  ],
  pendulum: [
    "Increase the starting angle beyond 30°. Does the period readout still match 2π√(l/g)?",
    "Set damping to zero and then to a high value. What qualitative change appears?",
    "Change gravity to 1.6. What happens to the period, and what does that mean for a lunar clock?",
  ],
  orbit: [
    "Set the speed slightly below circular. Where is the satellite fastest?",
    "Find the speed above which the satellite escapes. What is that ratio?",
    "Predict the shape when the speed is exactly √2 times circular.",
  ],
  field: [
    "Make both charges positive. Where is the field weakest, and what is the potential there?",
    "Set one charge to zero. Is the field pattern what you expect?",
    "Find the configuration with zero field between the charges but non-zero potential.",
  ],
  lens: [
    "Place the object exactly at the focus. Where is the image?",
    "Move the object inside the focal length. Why does the image flip from inverted to erect?",
    "Halve the focal length. What happens to the magnification at a fixed object distance?",
  ],
  gas: [
    "Raise the temperature. Which changes more, the mean speed or the spread of the distribution?",
    "Add molecules without changing temperature. Does the average kinetic energy change?",
    "Predict the effect of temperature on pressure at fixed volume.",
  ],
  relativity: [
    "Increase β to 0.9. What fraction of the rest period is the moving clock measuring?",
    "At what β does γ reach 2?",
    "Explain why the moving clock's ticks are spaced further apart in the lab frame.",
  ],
};

export default async function SimPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = sim(slug);
  if (!s) notFound();
  const Sim = SIM_COMPONENTS[slug];
  const ch = getChapter(s.chapterIds[0]);
  const prompts = PROMPTS[slug] ?? [];
  const idx = SIMS.findIndex((x) => x.slug === slug);
  const next = SIMS[(idx + 1) % SIMS.length];

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/simulations" className="inline-flex items-center gap-1.5 text-[12px] text-ink-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> All simulations
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <SectionLabel>Interactive lab</SectionLabel>
          <h1 className="display mt-3 text-[clamp(1.9rem,4vw,2.9rem)] text-white">{s.title}</h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-300">{s.blurb}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {s.tags.map((t) => (
            <Chip key={t} tone="neutral">{t}</Chip>
          ))}
          {ch && <Chip tone="plasma">{ch.title}</Chip>}
        </div>
      </div>

      <div className="mt-8">
        {Sim ? <Sim /> : <p className="text-ink-400">Simulation unavailable.</p>}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-3.5 w-3.5 text-gluon-300" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Lab prompts</h2>
          </div>
          <ol className="mt-4 space-y-3">
            {prompts.map((p, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.04] font-mono text-[10px] text-gluon-300">
                  {i + 1}
                </span>
                <p className="text-[13px] leading-relaxed text-ink-200">{p}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-photon-400/20 bg-photon-400/[0.05] px-3.5 py-3">
            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-photon-400" />
            <p className="text-[11.5px] leading-relaxed text-photon-200/90">
              Predict first, then change the slider. The prediction is where the learning happens — the animation
              only confirms it.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {ch && (
            <Link href={`/learn/${ch.id}`} className="block rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition-colors hover:border-white/20">
              <div className="eyebrow">Related chapter</div>
              <div className="mt-2 text-[13px] font-medium text-white">{ch.title}</div>
              <div className="mt-1 text-[11.5px] text-ink-400">Open the full 12-stage ladder</div>
            </Link>
          )}
          <Link href={`/simulations/${next.slug}`} className="block rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition-colors hover:border-white/20">
            <div className="eyebrow">Next lab</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[13px] font-medium text-white">{next.title}</span>
              <ArrowRight className="h-3.5 w-3.5 text-ink-400" />
            </div>
            <div className="mt-1 text-[11.5px] text-ink-400">{next.blurb.slice(0, 68)}…</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
