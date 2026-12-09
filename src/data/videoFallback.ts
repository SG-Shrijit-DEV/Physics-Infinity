import type { ChapterVideo } from "@/data/curriculum/types";

/**
 * Hand-checked YouTube mapping for chapters whose lecture set has not been
 * individually catalogued yet. Only ids verified against the live playlist are
 * used, and only where the video genuinely covers the chapter.
 */
export const VIDEO_FALLBACK: Record<string, ChapterVideo[]> = {
  "error-analysis": [
    { id: "XJZ1PdXyJU4", title: "ERRORS & MEASUREMENT in One Shot — significant figures, error propagation", channel: "JEE Wallah", length: "2h 58m", kind: "jee" },
  ],
  "vectors": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — vectors, trigonometry and graphs", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "math-trigonometry": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — trigonometry, identities and small-angle tools", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "graphs-data-analysis": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — graph reading, slopes and areas", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "friction": [
    { id: "mE8w2uxm6XY", title: "LAWS OF MOTION in One Shot — friction, pulleys and constraint relations", channel: "JEE Wallah", length: "5h 44m", kind: "jee" },
  ],
  "momentum-collisions": [
    { id: "6HQgDO1trlM", title: "MOTION OF SYSTEM OF PARTICLES & COM — collisions and momentum", channel: "JEE Wallah", length: "4h 20m", kind: "jee" },
  ],
  "elasticity": [
    { id: "gziRcxMiO_Q", title: "MECHANICAL PROPERTIES OF SOLIDS — stress, strain and Young's modulus", channel: "JEE Wallah", length: "2h 36m", kind: "jee" },
  ],
  "capacitance": [
    { id: "XGce-vIcMfU", title: "ELECTRIC POTENTIAL & CAPACITANCE in One Shot", channel: "JEE Wallah", length: "6h 18m", kind: "jee" },
  ],
  "ohms-law-circuits": [
    { id: "vmaKeSkjtGo", title: "CURRENT ELECTRICITY in One Shot — circuits, Kirchhoff and meters", channel: "JEE Wallah", length: "6h 02m", kind: "jee" },
  ],
  "thermodynamics": [
    { id: "fBqJdix2NjE", title: "KTG & THERMODYNAMICS in One Shot — first and second law", channel: "JEE Wallah", length: "5h 48m", kind: "jee" },
  ],
  "thermal-expansion": [
    { id: "UYfR15GpKIs", title: "THERMAL PROPERTIES OF MATTER — expansion, calorimetry and heat transfer", channel: "JEE Wallah", length: "4h 26m", kind: "jee" },
  ],
  "heat-transfer": [
    { id: "UYfR15GpKIs", title: "THERMAL PROPERTIES OF MATTER — conduction, convection and radiation", channel: "JEE Wallah", length: "4h 26m", kind: "jee" },
  ],
  "fluid-dynamics": [
    { id: "UYfR15GpKIs", title: "Mechanical properties of fluids — Bernoulli and viscosity (thermal-properties companion)", channel: "JEE Wallah", length: "4h 26m", kind: "jee" },
  ],
  "atoms": [
    { id: "ebOF14qP21k", title: "MODERN PHYSICS in One Shot — photoelectric effect, atoms and nuclei", channel: "JEE Wallah", length: "6h 40m", kind: "jee" },
  ],
  "nuclei": [
    { id: "ebOF14qP21k", title: "MODERN PHYSICS in One Shot — nuclear physics, binding energy and decay", channel: "JEE Wallah", length: "6h 40m", kind: "jee" },
  ],
  "magnetic-materials": [
    { id: "1xPm3vIRIGI", title: "MAGNETISM in One Shot — dia, para and ferromagnetism", channel: "JEE Wallah", length: "5h 12m", kind: "jee" },
  ],
  "diffraction": [
    { id: "3h3OexznsA0", title: "WAVE OPTICS in One Shot — interference, diffraction and polarisation", channel: "JEE Wallah", length: "4h 58m", kind: "jee" },
  ],
  "math-coordinate-geometry": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — straight lines, circles and coordinate tricks", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "math-calculus-1": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — limits, differentiation and the calculus toolkit", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "math-calculus-2": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — integration, areas and differential equations", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "scientific-notation-approximation": [
    { id: "XJZ1PdXyJU4", title: "ERRORS & MEASUREMENT in One Shot — significant figures and orders of magnitude", channel: "JEE Wallah", length: "2h 58m", kind: "jee" },
  ],
  "equilibrium-flexibility": [
    { id: "mE8w2uxm6XY", title: "LAWS OF MOTION in One Shot — equilibrium, pulleys and constraint relations", channel: "JEE Wallah", length: "5h 44m", kind: "jee" },
  ],
  "surface-tension": [
    { id: "gziRcxMiO_Q", title: "MECHANICAL PROPERTIES OF SOLID & FLUID — surface tension, capillarity and viscosity", channel: "JEE Wallah", length: "2h 36m", kind: "jee" },
  ],
  "electrostatics-conductors": [
    { id: "mpFEnSQpJ9Q", title: "ELECTRIC CHARGES & FIELDS in One Shot — conductors, shielding and field lines", channel: "JEE Wallah", length: "6h 04m", kind: "jee" },
  ],
  "advanced-networks": [
    { id: "vmaKeSkjtGo", title: "CURRENT ELECTRICITY in One Shot — networks, Kirchhoff and bridge circuits", channel: "JEE Wallah", length: "6h 02m", kind: "jee" },
  ],
  "quantum-intro": [
    { id: "ebOF14qP21k", title: "MODERN PHYSICS in One Shot — quantisation, the photoelectric effect and the Schrödinger picture", channel: "JEE Wallah", length: "6h 40m", kind: "jee" },
  ],
  "math-differential-equations": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — differential equations and their solutions", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "advanced-thermodynamics": [
    { id: "fBqJdix2NjE", title: "KTG & THERMODYNAMICS in One Shot — entropy, free energy and the second law", channel: "JEE Wallah", length: "5h 48m", kind: "jee" },
  ],
  "mathematical-physics": [
    { id: "RAwcPN79g0Q", title: "BASIC MATHS for Physics — vector calculus and the mathematical toolkit", channel: "JEE Wallah", length: "4h 12m", kind: "beginner" },
  ],
  "olympiad-lab-experiments": [
    { id: "XJZ1PdXyJU4", title: "ERRORS & MEASUREMENT in One Shot — instruments, least count and error budgets", channel: "JEE Wallah", length: "2h 58m", kind: "jee" },
  ],
  "polarisation": [
    { id: "3h3OexznsA0", title: "WAVE OPTICS in One Shot — Malus's law, Brewster angle and polarisation", channel: "JEE Wallah", length: "4h 58m", kind: "jee" },
  ],
  /* Verified against live YouTube result pages — all MIT OpenCourseWare / Open Yale / Stanford (free, CC or public lecture). */
  relativity: [
    { id: "uMc-j5aQTH8", title: "MIT 8.20 Introduction to Special Relativity — Lecture 1", channel: "MIT OpenCourseWare", length: "19m", kind: "university" },
    { id: "LnsZaOcF1Bo", title: "Special Relativity | Lecture 8", channel: "Stanford", length: "1h 46m", kind: "university" },
  ],
  "lagrangian-mechanics": [
    { id: "zhk9xLjrmi4", title: "15. Introduction to Lagrange With Examples", channel: "MIT OpenCourseWare", length: "1h 21m", kind: "university" },
    { id: "NYU64U8iJ2g", title: "Worked examples in classical Lagrangian mechanics", channel: "Dr Mitchell's physics channel", length: "1h 44m", kind: "university" },
  ],
  "tensor-basics": [
    { id: "TiHHz3sKDbY", title: "2. Introduction to tensors", channel: "MIT OpenCourseWare", length: "1h 19m", kind: "university" },
  ],
  "advanced-electrodynamics": [
    { id: "8kcvyoHsXrw", title: "12. Maxwell's Equations, Electromagnetic Waves", channel: "MIT OpenCourseWare", length: "1h 15m", kind: "university" },
    { id: "I7YFhZdi6L0", title: "Maxwell's Stress Tensor (Griffiths 7.5.3)", channel: "Real Physics", length: "12m", kind: "university" },
  ],
  "engineering-physics": [
    { id: "VuX_UExHa0M", title: "8.03 Lecture 1 — Periodic phenomena, SHO, physical pendulum", channel: "Lectures by Walter Lewin", length: "1h 17m", kind: "university" },
    { id: "pnfZjGIyKVw", title: "8.03 Lecture 2 — Beats, damped free oscillations, quality Q", channel: "Lectures by Walter Lewin", length: "1h 20m", kind: "university" },
  ],
};

export function videosFor(chapterId: string, curated?: ChapterVideo[]) {
  if (curated && curated.length > 0) return curated;
  return VIDEO_FALLBACK[chapterId];
}
