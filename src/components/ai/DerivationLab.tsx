"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Lightbulb, Sigma } from "lucide-react";
import { CHAPTERS } from "@/data/curriculum";
import { Tex } from "@/components/ui/Tex";
import { cn } from "@/lib/cn";

interface Step {
  title: string;
  latex: string;
  why: string;
}

/** Derivation skeletons keyed by chapter — each is a chain of "why" steps. */
const DERIVATIONS: Record<string, { premise: string; steps: Step[]; result: string }> = {
  rotation: {
    premise: "Derive the rotational form of Newton's second law for a rigid body.",
    steps: [
      { title: "Start from a particle", latex: "\\tau_i = r_i \\times F_i", why: "Torque is defined per particle, not per body. Everything must be built from this." },
      { title: "Insert Newton II", latex: "\\tau_i = r_i \\times (m_i a_i)", why: "Only external forces survive once you sum over the body — internal pairs cancel in action–reaction." },
      { title: "Use rigid-body kinematics", latex: "a_i = \\alpha \\times r_i", why: "Rigidity means every point has the same angular acceleration; that is what makes the sum collapse to a single variable." },
      { title: "Sum over the body", latex: "\\tau = \\left(\\sum m_i r_i^2\\right)\\alpha", why: "Motion is fixed by α, so it factors out of the sum. What remains multiplies α and is defined as I." },
      { title: "Identify the inertia", latex: "I = \\sum m_i r_i^2 \\;\\Rightarrow\\; \\tau = I\\alpha", why: "I is not a new law — it is the bookkeeping of where the mass sits relative to the axis." },
    ],
    result: "\\tau = I\\alpha",
  },
  shm: {
    premise: "Show that a restoring force proportional to displacement gives sinusoidal motion.",
    steps: [
      { title: "Write the force law", latex: "F = -kx", why: "The minus sign is the entire content: the force always opposes displacement." },
      { title: "Apply Newton II", latex: "m\\ddot{x} = -kx", why: "This is a differential equation, not algebra. Its solution is a function, not a number." },
      { title: "Recognise the oscillator form", latex: "\\ddot{x} + \\omega^2 x = 0,\\; \\omega^2 = k/m", why: "Every SHM problem reduces to this one equation; identifying ω² is the whole task." },
      { title: "Guess and verify", latex: "x = A\\cos(\\omega t + \\phi)", why: "Two derivatives bring back −ω², exactly cancelling. A and φ are fixed by initial conditions." },
      { title: "Read off the period", latex: "T = 2\\pi\\sqrt{m/k}", why: "Period depends on m and k only — never on amplitude. That independence defines SHM." },
    ],
    result: "x(t) = A\\cos(\\omega t + \\phi)",
  },
  capacitance: {
    premise: "Show that inserting a dielectric multiplies capacitance by K.",
    steps: [
      { title: "Field of a charged plate", latex: "E_0 = \\sigma/\\varepsilon_0", why: "Gauss's law on a single sheet gives the field before any dielectric exists." },
      { title: "Polarise the dielectric", latex: "E = E_0/K", why: "Bound charges on the dielectric surfaces oppose the applied field, reducing it by the factor K." },
      { title: "Potential difference", latex: "V = \\int E\\,dx = E_0 d/K", why: "With charge fixed, the field drop is proportional to the voltage drop." },
      { title: "Capacitance", latex: "C = Q/V = K\\,\\varepsilon_0 A/d", why: "Q did not change, V fell by K, so C rose by K. The dielectric never adds charge — it lowers voltage." },
    ],
    result: "C = K\\varepsilon_0 A/d",
  },
  "wave-optics": {
    premise: "Derive the fringe spacing in Young's double-slit experiment.",
    steps: [
      { title: "Path difference", latex: "\\Delta = d\\sin\\theta", why: "Only the extra distance travelled matters; the geometry of two nearby slits gives this to excellent accuracy." },
      { title: "Constructive condition", latex: "\\Delta = n\\lambda", why: "In phase means an integer number of wavelengths of extra path." },
      { title: "Small-angle limit", latex: "\\sin\\theta \\approx \\tan\\theta = y/D", why: "For fringes near the axis, θ is a few milliradians; this linearisation is what makes fringes equally spaced." },
      { title: "Spacing", latex: "\\beta = y_{n+1}-y_n = \\lambda D/d", why: "Spacing grows with wavelength and screen distance, shrinks with slit separation. Check units: length." },
    ],
    result: "\\beta = \\lambda D/d",
  },
  "photoelectric": {
    premise: "Derive the stopping potential relation.",
    steps: [
      { title: "One photon, one electron", latex: "E_{\\gamma} = h\\nu", why: "The quantum assumption. Intensity changes the number of photons, not the energy of each." },
      { title: "Work function", latex: "K_{max} = h\\nu - \\phi", why: "φ is the minimum energy to escape the metal surface; the remainder becomes kinetic energy." },
      { title: "Stopping potential", latex: "eV_0 = K_{max}", why: "The retarding potential just cancels the most energetic electrons — that is what V₀ measures." },
      { title: "Linear form", latex: "V_0 = \\frac{h}{e}\\nu - \\frac{\\phi}{e}", why: "Slope is h/e for every metal; intercept gives φ. This is how Millikan measured h." },
    ],
    result: "eV_0 = h\\nu - \\phi",
  },
  thermodynamics: {
    premise: "Derive the efficiency of a Carnot cycle.",
    steps: [
      { title: "Four reversible steps", latex: "Q_h,\\; W_1\\;|\\;Q=0,\\; W_2\\;|\\;Q_c,\\; W_3\\;|\\;Q=0,\\; W_4", why: "Two isotherms at T_h and T_c, joined by two adiabats. Reversibility is what makes it maximal." },
      { title: "Entropy balance", latex: "\\oint dS = 0 \\Rightarrow \\frac{Q_h}{T_h} = \\frac{Q_c}{T_c}", why: "Entropy is a state function, so a full cycle returns to the same value. Q_c is the magnitude rejected." },
      { title: "First law on the cycle", latex: "W = Q_h - Q_c", why: "Net internal-energy change over a cycle is zero, so work equals net heat in." },
      { title: "Efficiency", latex: "\\eta = 1 - \\frac{Q_c}{Q_h} = 1 - \\frac{T_c}{T_h}", why: "Only temperatures survive. No working substance, no design, no cleverness beats this." },
    ],
    result: "\\eta = 1 - T_c/T_h",
  },
};

const KEYS = Object.keys(DERIVATIONS);

export function DerivationLab() {
  const [key, setKey] = useState(KEYS[0]);
  const [open, setOpen] = useState(1);
  const d = DERIVATIONS[key];
  const chapterTitle = useMemo(() => CHAPTERS.find((c) => c.id === key)?.title ?? key, [key]);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.022] p-5">
      <div className="flex items-center gap-2">
        <Sigma className="h-3.5 w-3.5 text-quark-300" />
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-200">Derivation lab</h2>
      </div>
      <p className="mt-1 text-[11px] text-ink-500">
        Every step states <span className="text-ink-300">why</span> it is allowed. If you cannot justify a step, you
        do not have the derivation.
      </p>

      <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => { setKey(k); setOpen(1); }}
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors",
              key === k ? "border-white/25 bg-white/[0.08] text-white" : "border-white/8 text-ink-400 hover:border-white/20",
            )}
          >
            {CHAPTERS.find((c) => c.id === k)?.title ?? k}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <div className="text-[10px] uppercase tracking-wider text-ink-500">{chapterTitle}</div>
        <p className="mt-1 text-[12.5px] text-ink-200">{d.premise}</p>
      </div>

      <div className="mt-4 space-y-1.5">
        {d.steps.map((s, i) => (
          <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.015]">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/12 font-mono text-[9px] text-ink-400">{i + 1}</span>
              <span className="flex-1 text-[11.5px] text-ink-100">{s.title}</span>
              <ChevronDown className={cn("h-3 w-3 text-ink-500 transition-transform", open === i && "rotate-180")} />
            </button>
            {open === i && (
              <div className="animate-fade px-3.5 pb-3.5">
                <div className="overflow-x-auto rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                  <Tex block className="text-[14px] text-ink-100">{s.latex}</Tex>
                </div>
                <div className="mt-2 flex gap-2">
                  <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-photon-400" />
                  <p className="text-[11px] leading-relaxed text-ink-400">{s.why}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-gluon-400/20 bg-gluon-400/[0.06] px-4 py-3">
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gluon-300" />
        <Tex block className="text-[14px] text-gluon-100">{d.result}</Tex>
      </div>
    </div>
  );
}
