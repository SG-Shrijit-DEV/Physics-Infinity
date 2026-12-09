import type { Rng, RawProblem } from "./generators";

/* ────────────────────────────────────────────────────────────────
   Generators that fill the remaining maths/estimation cells.
   ──────────────────────────────────────────────────────────────── */

const rd = (v: number, d = 2) => Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
const PICK = <T,>(r: Rng, arr: T[]): T => arr[Math.min(arr.length - 1, Math.floor(r(0, arr.length - 0.001)))];

export const GENERATORS_C: Record<string, (r: Rng) => RawProblem> = {
  vector_work_dot: (r) => {
    const F = PICK(r, [10, 20, 25, 50]);
    const d = PICK(r, [2, 4, 5, 10]);
    const th = PICK(r, [0, 60, 120, 180]);
    const W = F * d * Math.cos((th * Math.PI) / 180);
    return {
      stem: `A constant force of ${F} N acts at ${th}° to a displacement of ${d} m. Find the work done.`,
      ask: "W",
      value: rd(W, 2),
      unit: "J",
      decimals: 2,
      solution: [
        `$W = \\vec F\\cdot\\vec d = Fd\\cos\\theta$.`,
        `$W = ${F}\\times${d}\\times\\cos ${th}^\\circ = ${rd(W, 2)}\\ \\mathrm{J}$.`,
      ],
      hint: "Work can be negative — that happens when the force opposes the motion.",
      concept: "work as a dot product",
      flavour: "jee-main",
    };
  },

  vec_cross_magnitude: (r) => {
    const a = PICK(r, [3, 4, 5, 6]);
    const b = PICK(r, [2, 4, 8, 10]);
    const th = PICK(r, [30, 45, 60, 90]);
    const val = a * b * Math.sin((th * Math.PI) / 180);
    return {
      stem: `Two vectors of magnitudes ${a} and ${b} are inclined at ${th}°. Find the magnitude of their cross product (for example the torque $\\vec r\\times\\vec F$).`,
      ask: "|\\vec A\\times\\vec B|",
      value: rd(val, 3),
      unit: "",
      decimals: 3,
      solution: [
        `$|\\vec A\\times\\vec B| = AB\\sin\\theta$.`,
        `$= ${a}\\times${b}\\times\\sin ${th}^\\circ = ${rd(val, 3)}$.`,
      ],
      hint: "Parallel vectors give zero cross product; perpendicular gives the maximum.",
      concept: "cross product",
      flavour: "jee-main",
    };
  },

  phrase_estimate_order: (r) => {
    const rho = PICK(r, [1000, 8000, 2700]);
    const V = PICK(r, [1e-3, 1, 10]);
    const Mmol = PICK(r, [18e-3, 56e-3, 27e-3]);
    const N_A = 6.022e23;
    const mol = (rho * V) / Mmol;
    const exp = Math.floor(Math.log10(mol * N_A));
    return {
      stem: `Estimate the number of atoms (or molecules) in ${V} m³ of material with density ${rho} kg/m³ and molar mass ${rd(Mmol * 1000, 1)} g/mol. Answer as the power of ten: if the count is $a\\times10^{n}$ with $1\\le a<10$, give $n$.`,
      ask: "n",
      value: exp,
      unit: "",
      decimals: 0,
      solution: [
        `Moles $= \\dfrac{\\rho V}{M_{mol}} = \\dfrac{${rho}\\times${V}}{${Mmol}} = ${mol.toExponential(2)}$.`,
        `Particles $= ${mol.toExponential(2)}\\times6.022\\times10^{23} = ${(mol * N_A).toExponential(2)}$, so $n = ${exp}$.`,
      ],
      hint: "Fermi estimation: get the exponent right and the leading digit is a bonus.",
      concept: "order-of-magnitude estimation",
      flavour: "nsep",
    };
  },

  kinetic_pressure: (r) => {
    const rho = PICK(r, [1.29, 0.09, 0.18]);
    const v = PICK(r, [400, 500, 300]);
    const p = (1 / 3) * rho * v * v;
    return {
      stem: `A gas of density ${rho} kg/m³ has rms molecular speed ${v} m/s. Using kinetic theory, find its pressure in kPa.`,
      ask: "p",
      value: rd(p / 1000, 2),
      unit: "kPa",
      decimals: 2,
      solution: [
        `Kinetic theory gives $p = \\tfrac13\\rho\\langle v^2\\rangle$.`,
        `$p = \\tfrac13(${rho})(${v})^2 = ${rd(p, 1)}\\ \\mathrm{Pa} = ${rd(p / 1000, 2)}\\ \\mathrm{kPa}$.`,
      ],
      hint: "The factor ⅓ comes from isotropy: only one third of the molecular velocity squared points at a given wall.",
      concept: "kinetic theory of gases",
      flavour: "jee-adv",
    };
  },
};
