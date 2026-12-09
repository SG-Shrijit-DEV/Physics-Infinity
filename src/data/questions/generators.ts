import type { Chapter } from "@/data/curriculum/types";

/* ────────────────────────────────────────────────────────────────
   Deterministic numeric problem generators.
   Every numeric answer is computed in code, so answers are exact.
   ──────────────────────────────────────────────────────────────── */

export type Rng = (min: number, max: number) => number;

export function makeRng(seed: number): Rng {
  let s = seed >>> 0 || 1;
  return (min, max) => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    const r = (s % 100000) / 100000;
    return Math.round((min + r * (max - min)) * 1000) / 1000;
  };
}

export interface RawProblem {
  /** question stem, may contain inline $latex$ */
  stem: string;
  /** inline KaTeX for the quantity asked, optional */
  ask: string;
  value: number;
  unit: string;
  decimals: number;
  solution: string[];
  hint: string;
  concept: string;
  /**
   * Multiple-choice payload for generators whose answer is not a number
   * (dimensional formulas, graph shapes, orders of magnitude). When present,
   * `options` and `answer` are used verbatim and `value` is only a stable
   * non-negative integer marker so downstream checks stay happy.
   */
  choices?: { options: [string, string, string, string]; answer: 0 | 1 | 2 | 3 };
  /** exam flavour */
  flavour?: "jee-main" | "jee-adv" | "nsep" | "board" | "inpho" | "ipho" | "apho" | "university";
}

export const G = 9.8;

/** Named generators, keyed by a stable key. Chapters reference keys. */
export const GENERATORS: Record<string, (r: Rng) => RawProblem> = {
  /* ── Foundations ── */
  dimensional_check: (r) => {
    const exps: Array<[string, string, number[]]> = [
      ["force", "F", [1, 1, -2]],
      ["energy", "E", [1, 2, -2]],
      ["pressure", "P", [1, -1, -2]],
      ["power", "P", [1, 2, -3]],
      ["momentum", "p", [1, 1, -1]],
      ["impulse", "J", [1, 1, -1]],
      ["torque", "τ", [1, 2, -2]],
      ["surface tension", "T", [1, 0, -2]],
      ["Planck constant", "h", [1, 2, -1]],
      ["coefficient of viscosity", "η", [1, -1, -1]],
    ];
    const i = Math.floor(r(0, exps.length - 0.001));
    const [name, sym, [M, L, T]] = exps[i];
    // Rendered through KaTeX, so the formula is real typeset mathematics.
    const texDim = (a: number, b: number, c: number) =>
      `$[\\mathrm{M}^{${a}}\\mathrm{L}^{${b}}\\mathrm{T}^{${c}}]$`;
    const correct = texDim(M, L, T);
    // Plausible near-misses: swap two exponents, or drop the exponent on one base
    // dimension. Every wrong option is one a student really writes.
    const near: string[] = [];
    const variants: number[][] = [
      [M, T, L],
      [L, M, T],
      [-M, L, T],
      [M, L, T + 1],
      [M, L + 1, T],
      [M + 1, L, T],
    ];
    for (const [a, b, c] of variants) {
      const opt = texDim(a, b, c);
      if (opt !== correct && !near.includes(opt)) near.push(opt);
      if (near.length === 3) break;
    }
    while (near.length < 3) near.push(texDim(M + near.length + 2, L, T));
    const options = [correct, ...near] as [string, string, string, string];
    const shift = Math.floor(r(0, 3.999));
    const rotated = [...options.slice(shift), ...options.slice(0, shift)] as [string, string, string, string];
    return {
      stem: `Write the dimensional formula of **${name}** (symbol $${sym}$).`,
      ask: `\\text{dimensions of } ${sym}`,
      value: i,
      unit: "",
      decimals: 0,
      choices: { options: rotated, answer: rotated.indexOf(correct) as 0 | 1 | 2 | 3 },
      solution: [
        `Start from the defining relation for ${name}.`,
        `${sym} can be expressed in base dimensions M, L, T.`,
        `Checking each power against the definition gives ${correct}.`,
      ],
      hint: "Break the quantity down into mass, length and time factors.",
      concept: "dimensional analysis",
      flavour: "jee-main",
    };
  },

  percentage_error: (r) => {
    const a = r(2, 9);
    const n = r(2, 4);
    const err = r(1, 4);
    const total = Math.round(a * err * 10) / 10;
    return {
      stem: `A quantity $Z = x^{${n}}$ is computed from a measurement of $x$ with a ${err}% error. The percentage error in $Z$ is:`,
      ask: "% error in Z",
      value: total,
      unit: "%",
      decimals: 1,
      solution: [
        `For $Z = x^{n}$, the fractional error is multiplied by the exponent: $\\frac{\\Delta Z}{Z} = n\\frac{\\Delta x}{x}$.`,
        `So the percentage error is $${n} \\times ${err}\\% = ${total}\\%$.`,
      ],
      hint: "Powers multiply the fractional error.",
      concept: "error propagation",
      flavour: "board",
    };
  },

  vernier_lc: (r) => {
    const msd = r(0.5, 1);
    const vd = Math.floor(r(10, 25));
    const lc = Math.round(((msd / vd) + Number.EPSILON) * 10000) / 10000;
    return {
      stem: `A vernier calliper has 1 main-scale division = ${msd} mm and ${vd} vernier divisions coinciding with ${vd - 1} main-scale divisions. Its least count is:`,
      ask: "least count (mm)",
      value: lc,
      unit: "mm",
      decimals: 4,
      solution: [
        `LC = 1 MSD − 1 VSD.`,
        `1 VSD = \\frac{${vd - 1}}{${vd}} \\text{ MSD} = ${Math.round(((vd - 1) / vd) * msd * 10000) / 10000}\\ \\text{mm}.`,
        `LC = ${msd} − ${Math.round(((vd - 1) / vd) * msd * 10000) / 10000} ≈ ${lc} mm.`,
      ],
      hint: "Least count = MSD − VSD.",
      concept: "least count",
      flavour: "nsep",
    };
  },

  /* ── Mechanics ── */
  suvat_velocity: (r) => {
    const u = r(0, 20);
    const a = r(2, 8);
    const t = r(3, 10);
    const v = Math.round((u + a * t) * 100) / 100;
    return {
      stem: `A body starts with velocity $u = ${u}\\ \\mathrm{m/s}$ and moves with constant acceleration $a = ${a}\\ \\mathrm{m/s^2}$ for $t = ${t}\\ \\mathrm{s}$. Find its final velocity.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 1,
      solution: [`Use $v = u + at$.`, `$v = ${u} + ${a}\\times${t} = ${v}\\ \\mathrm{m/s}$.`],
      hint: "Constant acceleration means SUVAT applies directly.",
      concept: "equations of motion",
      flavour: "board",
    };
  },

  suvat_distance: (r) => {
    const u = r(0, 12);
    const a = r(2, 6);
    const t = r(2, 8);
    const s = Math.round((u * t + 0.5 * a * t * t) * 100) / 100;
    return {
      stem: `A particle moving with initial velocity $u = ${u}\\ \\mathrm{m/s}$ accelerates uniformly at $a = ${a}\\ \\mathrm{m/s^2}$ for ${t}\\ \\mathrm{s}$. Find its displacement.`,
      ask: "s",
      value: s,
      unit: "m",
      decimals: 1,
      solution: [
        `Use $s = ut + \\tfrac12 at^2$.`,
        `$s = ${u}\\times${t} + \\tfrac12\\times${a}\\times${t}^2 = ${s}\\ \\mathrm{m}$.`,
      ],
      hint: "Displacement uses initial velocity plus the acceleration term.",
      concept: "equations of motion",
      flavour: "board",
    };
  },

  projectile_range: (r) => {
    const u = r(10, 40);
    const deg = [30, 37, 45, 53, 60][Math.floor(r(0, 4.999))];
    const rad = (deg * Math.PI) / 180;
    const R = Math.round(((u * u * Math.sin(2 * rad)) / G) * 10) / 10;
    return {
      stem: `A projectile is launched at $${u}\\ \\mathrm{m/s}$ at $${deg}^\\circ$ to the horizontal. Find its range on level ground. (Take $g = 9.8\\ \\mathrm{m/s^2}$.)`,
      ask: "R",
      value: R,
      unit: "m",
      decimals: 1,
      solution: [
        `Range $R = \\frac{u^2\\sin 2\\theta}{g}$.`,
        `$\\sin(2\\times${deg}^\\circ) = ${Math.round(Math.sin(2 * rad) * 1000) / 1000}$.`,
        `$R = \\frac{${u}^2 \\times ${Math.round(Math.sin(2 * rad) * 1000) / 1000}}{9.8} ≈ ${R}\\ \\mathrm{m}$.`,
      ],
      hint: "Range depends on the sine of twice the launch angle.",
      concept: "projectile motion",
      flavour: "jee-main",
    };
  },

  projectile_time: (r) => {
    const u = r(15, 45);
    const deg = [30, 45, 60][Math.floor(r(0, 2.999))];
    const rad = (deg * Math.PI) / 180;
    const T = Math.round(((2 * u * Math.sin(rad)) / G) * 100) / 100;
    return {
      stem: `A ball is thrown at $${u}\\ \\mathrm{m/s}$ at $${deg}^\\circ$ above the horizontal. How long does it stay in the air? ($g = 9.8$.)`,
      ask: "T",
      value: T,
      unit: "s",
      decimals: 2,
      solution: [
        `Time of flight $T = \\frac{2u\\sin\\theta}{g}$.`,
        `$T = \\frac{2\\times${u}\\times${Math.round(Math.sin(rad) * 1000) / 1000}}{9.8} ≈ ${T}\\ \\mathrm{s}$.`,
      ],
      hint: "The vertical component alone decides the flight time.",
      concept: "projectile motion",
      flavour: "jee-main",
    };
  },

  atwood: (r) => {
    const m1 = r(2, 10);
    const m2 = r(1, 9);
    const a = Math.round(((m1 - m2) * G) / (m1 + m2) * 100) / 100;
    const T = Math.round(((2 * m1 * m2 * G) / (m1 + m2)) * 100) / 100;
    return {
      stem: `Two masses $m_1 = ${m1}\\ \\mathrm{kg}$ and $m_2 = ${m2}\\ \\mathrm{kg}$ hang from an ideal pulley. Find the tension in the string. ($g = 9.8$.)`,
      ask: "T",
      value: T,
      unit: "N",
      decimals: 1,
      solution: [
        `Acceleration $a = \\frac{(m_1-m_2)g}{m_1+m_2} = ${a}\\ \\mathrm{m/s^2}$.`,
        `For the lighter mass: $T - m_2g = m_2a$.`,
        `$T = \\frac{2m_1m_2g}{m_1+m_2} = ${T}\\ \\mathrm{N}$.`,
      ],
      hint: "Write one equation per mass, then eliminate a.",
      concept: "Newton's second law",
      flavour: "jee-main",
    };
  },

  friction_incline: (r) => {
    const deg = [15, 20, 25, 30, 35][Math.floor(r(0, 4.999))];
    const mu = Math.round(r(0.1, 0.4) * 100) / 100;
    const rad = (deg * Math.PI) / 180;
    const a = Math.round(G * (Math.sin(rad) - mu * Math.cos(rad)) * 100) / 100;
    return {
      stem: `A block slides down a $${deg}^\\circ$ incline with coefficient of kinetic friction $\\mu_k = ${mu}$. Find its acceleration. ($g = 9.8$.)`,
      ask: "a",
      value: a,
      unit: "m/s²",
      decimals: 2,
      solution: [
        `Along the incline: $mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma$.`,
        `$a = g(\\sin\\theta-\\mu_k\\cos\\theta) = 9.8\\times(${Math.round(Math.sin(rad) * 1000) / 1000} - ${mu}\\times${Math.round(Math.cos(rad) * 1000) / 1000})$.`,
        `$a ≈ ${a}\\ \\mathrm{m/s^2}$.`,
      ],
      hint: "Resolve along the plane; the normal force is mg cosθ.",
      concept: "kinetic friction",
      flavour: "jee-main",
    };
  },

  centripetal: (r) => {
    const v = r(5, 30);
    const rad = r(0.5, 5);
    const a = Math.round(((v * v) / rad) * 10) / 10;
    return {
      stem: `A car moves at a constant ${v} m/s around a curve of radius ${rad} m. What is the magnitude of its centripetal acceleration?`,
      ask: "a_c",
      value: a,
      unit: "m/s²",
      decimals: 1,
      solution: [`$a_c = \\frac{v^2}{r} = \\frac{${v}^2}{${rad}} ≈ ${a}\\ \\mathrm{m/s^2}$.`],
      hint: "Constant speed still means acceleration if direction changes.",
      concept: "centripetal acceleration",
      flavour: "jee-main",
    };
  },

  banker: (r) => {
    const rad = r(50, 300);
    const deg = [10, 15, 20][Math.floor(r(0, 2.999))];
    const rad2 = (deg * Math.PI) / 180;
    const v = Math.round(Math.sqrt(rad * G * Math.tan(rad2)) * 10) / 10;
    return {
      stem: `A road of radius ${rad} m is banked at ${deg}° for a frictionless curve. What is the design speed? ($g = 9.8$)`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 1,
      solution: [
        `For frictionless banking, $\\tan\\theta = \\frac{v^2}{rg}$.`,
        `$v = \\sqrt{rg\\tan\\theta} = \\sqrt{${rad}\\times9.8\\times${Math.round(Math.tan(rad2) * 1000) / 1000}} ≈ ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "On a banked curve the normal's horizontal component supplies the centripetal force.",
      concept: "banking of roads",
      flavour: "jee-main",
    };
  },

  work_energy: (r) => {
    const m = r(1, 10);
    const u = r(0, 8);
    const f = r(10, 60);
    const d = r(2, 12);
    const k = 0.5 * m * u * u + f * d;
    return {
      stem: `A ${m} kg block moving at ${u} m/s is pushed by a constant ${f} N force over ${d} m (same direction as motion). Find the final kinetic energy.`,
      ask: "K",
      value: Math.round(k * 10) / 10,
      unit: "J",
      decimals: 1,
      solution: [
        `Work–energy theorem: $W_{net} = \\Delta K$.`,
        `$W = ${f}\\times${d} = ${f * d}\\ \\mathrm{J}$; initial $K = \\tfrac12\\times${m}\\times${u}^2 = ${0.5 * m * u * u}\\ \\mathrm{J}$.`,
        `$K_f = ${Math.round(k * 10) / 10}\\ \\mathrm{J}$.`,
      ],
      hint: "Add the work done to the initial kinetic energy.",
      concept: "work-energy theorem",
      flavour: "jee-main",
    };
  },

  spring_energy: (r) => {
    const k = r(100, 900);
    const x = Math.round(r(0.05, 0.4) * 100) / 100;
    const E = Math.round(0.5 * k * x * x * 1000) / 1000;
    return {
      stem: `A spring of constant $k = ${k}\\ \\mathrm{N/m}$ is compressed by ${x} m. How much energy is stored?`,
      ask: "U",
      value: E,
      unit: "J",
      decimals: 3,
      solution: [`$U = \\tfrac12kx^2 = \\tfrac12\\times${k}\\times(${x})^2 = ${E}\\ \\mathrm{J}$.`],
      hint: "Stored energy is quadratic in the compression.",
      concept: "elastic potential energy",
      flavour: "board",
    };
  },

  momentum_inelastic: (r) => {
    const m1 = r(1, 6);
    const u = r(4, 18);
    const m2 = r(1, 6);
    const v = Math.round((m1 * u) / (m1 + m2) * 100) / 100;
    return {
      stem: `A ${m1} kg body moving at ${u} m/s sticks to a stationary ${m2} kg body. Find their common velocity after impact.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 2,
      solution: [
        `Momentum is conserved during the perfectly inelastic collision: $m_1u_1 = (m_1+m_2)v$.`,
        `$v = \\frac{${m1}\\times${u}}{${m1 + m2}} ≈ ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Momentum conserved, kinetic energy not.",
      concept: "inelastic collisions",
      flavour: "jee-main",
    };
  },

  roll_incline: (r) => {
    const shapes: Array<[string, number]> = [
      ["solid sphere", 0.4],
      ["solid cylinder", 0.5],
      ["hollow cylinder", 1],
      ["ring", 1],
      ["solid disc", 0.5],
    ];
    const s = shapes[Math.floor(r(0, 4.999))];
    const deg = [20, 30, 35][Math.floor(r(0, 2.999))];
    const rad = (deg * Math.PI) / 180;
    const a = Math.round((G * Math.sin(rad)) / (1 + s[1]) * 100) / 100;
    return {
      stem: `A ${s[0]} rolls without slipping down a ${deg}° incline. Find its linear acceleration. ($g = 9.8$)`,
      ask: "a",
      value: a,
      unit: "m/s²",
      decimals: 2,
      solution: [
        `For rolling, $a = \\frac{g\\sin\\theta}{1+I/(mR^2)}$ with $I/(mR^2) = ${s[1]}$.`,
        `$a = \\frac{9.8\\times${Math.round(Math.sin(rad) * 1000) / 1000}}{${1 + s[1]}} ≈ ${a}\\ \\mathrm{m/s^2}$.`,
      ],
      hint: "Use energy conservation, not forces, and remember the rotational term.",
      concept: "rolling motion",
      flavour: "jee-adv",
    };
  },

  orbital_speed: (r) => {
    const alt = [400, 600, 800, 1000][Math.floor(r(0, 3.999))];
    const M = 5.972e24;
    const R = 6.371e6;
    const Gm = 6.674e-11;
    const v = Math.round(Math.sqrt((Gm * M) / (R + alt * 1e3)));
    return {
      stem: `Find the orbital speed of a satellite in a circular orbit ${alt} km above Earth's surface. ($M_\\oplus = 5.972\\times10^{24}$ kg, $R_\\oplus = 6371$ km.)`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 0,
      solution: [
        `For a circular orbit, gravity supplies the centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$.`,
        `$v = \\sqrt{\\frac{GM}{r}}$ with $r = 6371+${alt}$ km.`,
        `$v ≈ ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Radius is measured from the centre of the Earth, not the surface.",
      concept: "orbital mechanics",
      flavour: "jee-main",
    };
  },

  escape_velocity: (r) => {
    const bodies: Array<[string, number, number]> = [
      ["Earth", 5.972e24, 6.371e6],
      ["Moon", 7.35e22, 1.737e6],
      ["Mars", 6.417e23, 3.39e6],
    ];
    const b = bodies[Math.floor(r(0, 2.999))];
    const v = Math.round(Math.sqrt((2 * 6.674e-11 * b[1]) / b[2]));
    // toExponential() renders as "5.972e+24", which is not how physics is written.
    const sci = (x: number, digits = 3) => {
      const [m, e] = x.toExponential(digits - 1).split("e");
      return `${m}\\times10^{${Number(e)}}`;
    };
    return {
      stem: `Calculate the escape velocity from ${b[0]}. ($M = ${sci(b[1])}$ kg, $R = ${(b[2] / 1000).toFixed(0)}$ km.)`,
      ask: "v_e",
      value: v,
      unit: "m/s",
      decimals: 0,
      solution: [
        `Set $\\tfrac12mv^2 = \\frac{GMm}{R}$.`,
        `$v = \\sqrt{\\frac{2GM}{R}} ≈ ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Total energy must be zero at infinity.",
      concept: "escape velocity",
      flavour: "jee-main",
    };
  },

  shm_period_spring: (r) => {
    const m = Math.round(r(0.2, 4) * 10) / 10;
    const k = r(50, 800);
    const T = Math.round(2 * Math.PI * Math.sqrt(m / k) * 1000) / 1000;
    return {
      stem: `A mass of ${m} kg hangs from a spring of constant ${k} N/m. Find the period of small oscillations.`,
      ask: "T",
      value: T,
      unit: "s",
      decimals: 3,
      solution: [`$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{${m}/${k}} ≈ ${T}\\ \\mathrm{s}$.`],
      hint: "Gravity shifts the equilibrium but not the period.",
      concept: "SHM",
      flavour: "board",
    };
  },

  pendulum: (r) => {
    const l = Math.round(r(0.5, 3) * 10) / 10;
    const T = Math.round(2 * Math.PI * Math.sqrt(l / G) * 1000) / 1000;
    return {
      stem: `Find the period of a simple pendulum of length ${l} m. ($g = 9.8\\ \\mathrm{m/s^2}$)`,
      ask: "T",
      value: T,
      unit: "s",
      decimals: 3,
      solution: [`$T = 2\\pi\\sqrt{l/g} = 2\\pi\\sqrt{${l}/9.8} ≈ ${T}\\ \\mathrm{s}$.`],
      hint: "Small-angle approximation only; mass does not matter.",
      concept: "simple pendulum",
      flavour: "board",
    };
  },

  wave_speed: (r) => {
    const T = r(50, 400);
    const mu = Math.round(r(0.005, 0.05) * 1000) / 1000;
    const v = Math.round(Math.sqrt(T / mu) * 10) / 10;
    return {
      stem: `A string of linear density ${mu} kg/m is under a tension of ${T} N. Find the wave speed.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 1,
      solution: [`$v = \\sqrt{T/\\mu} = \\sqrt{${T}/${mu}} ≈ ${v}\\ \\mathrm{m/s}$.`],
      hint: "Speed depends on tension and mass density, not amplitude.",
      concept: "waves on a string",
      flavour: "jee-main",
    };
  },

  beats: (r) => {
    const f1 = r(400, 600);
    const d = r(2, 9);
    return {
      stem: `Two tuning forks of frequencies ${f1} Hz and ${f1 + d} Hz sound together. How many beats are heard per second?`,
      ask: "f_{beat}",
      value: d,
      unit: "Hz",
      decimals: 0,
      solution: [`Beat frequency is the difference: $|${f1 + d}-${f1}| = ${d}\\ \\mathrm{Hz}$.`],
      hint: "Beats come from the envelope of two nearby frequencies.",
      concept: "beats",
      flavour: "board",
    };
  },

  doppler: (r) => {
    const f = r(400, 900);
    const vs = r(20, 60);
    const fp = Math.round(f * (340 / (340 - vs)));
    return {
      stem: `A source emitting ${f} Hz approaches a stationary listener at ${vs} m/s. What frequency is heard? (Speed of sound = 340 m/s.)`,
      ask: "f'",
      value: fp,
      unit: "Hz",
      decimals: 0,
      solution: [
        `$f' = f\\frac{v}{v-v_s}$ for an approaching source.`,
        `$f' = ${f}\\times\\frac{340}{340-${vs}} ≈ ${fp}\\ \\mathrm{Hz}$.`,
      ],
      hint: "Approach raises the perceived frequency.",
      concept: "Doppler effect",
      flavour: "jee-main",
    };
  },

  /* ── Fluids & thermal ── */
  pressure_depth: (r) => {
    const d = r(2, 60);
    return {
      stem: `Find the gauge pressure ${d} m below the surface of water. ($\\rho = 1000\\ \\mathrm{kg/m^3}$)`,
      ask: "p",
      value: Math.round(1000 * G * d),
      unit: "Pa",
      decimals: 0,
      solution: [`$p = \\rho g h = 1000\\times9.8\\times${d} = ${Math.round(1000 * G * d)}\\ \\mathrm{Pa}$.`],
      hint: "Gauge pressure ignores atmospheric pressure.",
      concept: "hydrostatic pressure",
      flavour: "board",
    };
  },

  buoyancy: (r) => {
    const V = Math.round(r(0.01, 0.5) * 1000) / 1000;
    const F = Math.round(1000 * G * V * 10) / 10;
    return {
      stem: `A body displaces ${V} m³ of water. Find the buoyant force on it. ($\\rho_w = 1000$)`,
      ask: "F_b",
      value: F,
      unit: "N",
      decimals: 1,
      solution: [`$F_b = \\rho V g = 1000\\times${V}\\times9.8 ≈ ${F}\\ \\mathrm{N}$.`],
      hint: "Use the displaced volume, not the body's own volume.",
      concept: "Archimedes' principle",
      flavour: "jee-main",
    };
  },

  bernoulli: (r) => {
    const v1 = r(1, 5);
    const ratio = r(2, 8);
    const v2 = Math.round(v1 * ratio * 100) / 100;
    const dp = Math.round(0.5 * 1000 * (v2 * v2 - v1 * v1));
    return {
      stem: `Water flows horizontally through a pipe where the speed increases from ${v1} m/s to ${v2} m/s. Find the pressure drop. ($\\rho = 1000$)`,
      ask: "\\Delta p",
      value: dp,
      unit: "Pa",
      decimals: 0,
      solution: [
        `Bernoulli for horizontal flow: $p_1 + \\tfrac12\\rho v_1^2 = p_2 + \\tfrac12\\rho v_2^2$.`,
        `$\\Delta p = \\tfrac12\\rho(v_2^2-v_1^2) = ${dp}\\ \\mathrm{Pa}$.`,
      ],
      hint: "Faster flow means lower pressure.",
      concept: "Bernoulli's principle",
      flavour: "jee-main",
    };
  },

  calorimetry: (r) => {
    const m = Math.round(r(0.1, 2) * 100) / 100;
    const dT = r(10, 60);
    const c = 4200;
    const Q = Math.round(m * c * dT);
    return {
      stem: `How much heat is needed to raise the temperature of ${m} kg of water by ${dT} °C? ($c = 4200\\ \\mathrm{J\\,kg^{-1}K^{-1}}$)`,
      ask: "Q",
      value: Q,
      unit: "J",
      decimals: 0,
      solution: [`$Q = mc\\Delta T = ${m}\\times4200\\times${dT} = ${Q}\\ \\mathrm{J}$.`],
      hint: "No phase change here, so use mcΔT.",
      concept: "calorimetry",
      flavour: "board",
    };
  },

  ideal_gas: (r) => {
    const n = Math.round(r(1, 5) * 10) / 10;
    const T = r(250, 500);
    const V = Math.round(r(5, 40) * 1000) / 1000;
    const p = Math.round((n * 8.314 * T) / V);
    return {
      stem: `Find the pressure of ${n} mol of an ideal gas occupying ${V} m³ at ${T} K.`,
      ask: "p",
      value: p,
      unit: "Pa",
      decimals: 0,
      solution: [`$pV=nRT \\Rightarrow p = \\frac{${n}\\times8.314\\times${T}}{${V}} ≈ ${p}\\ \\mathrm{Pa}$.`],
      hint: "R = 8.314 J/mol·K.",
      concept: "ideal gas law",
      flavour: "board",
    };
  },

  rms_speed: (r) => {
    const g: Array<[string, number]> = [
      ["H₂", 2.016e-3],
      ["He", 4.003e-3],
      ["O₂", 32e-3],
      ["N₂", 28e-3],
    ];
    const x = g[Math.floor(r(0, 3.999))];
    const T = r(250, 400);
    const v = Math.round(Math.sqrt((3 * 8.314 * T) / x[1]));
    return {
      stem: `Calculate the RMS speed of ${x[0]} molecules at ${T} K.`,
      ask: "v_{rms}",
      value: v,
      unit: "m/s",
      decimals: 0,
      solution: [`$v_{rms} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3\\times8.314\\times${T}}{${x[1].toExponential(3)}}} ≈ ${v}\\ \\mathrm{m/s}$.`],
      hint: "Use molar mass in kg/mol.",
      concept: "kinetic theory",
      flavour: "jee-main",
    };
  },

  carnot: (r) => {
    const Th = r(400, 800);
    const Tc = Math.round(Th * r(0.4, 0.8));
    const e = Math.round((1 - Tc / Th) * 1000) / 10;
    return {
      stem: `A Carnot engine operates between ${Th} K and ${Tc} K. Find its efficiency as a percentage.`,
      ask: "\\eta",
      value: e,
      unit: "%",
      decimals: 1,
      solution: [`$\\eta = 1-\\frac{T_c}{T_h} = 1-\\frac{${Tc}}{${Th}} = ${e}\\%$.`],
      hint: "Temperatures must be absolute.",
      concept: "Carnot efficiency",
      flavour: "jee-main",
    };
  },

  conduction: (r) => {
    const k = r(50, 400);
    const A = Math.round(r(0.01, 0.5) * 100) / 100;
    const dT = r(20, 120);
    const L = Math.round(r(0.1, 1) * 100) / 100;
    const H = Math.round(((k * A * dT) / L) * 10) / 10;
    return {
      stem: `A rod of length ${L} m and cross-section ${A} m² has conductivity ${k} W/m·K. Find the steady heat current for a ${dT} K temperature difference.`,
      ask: "\\frac{dQ}{dt}",
      value: H,
      unit: "W",
      decimals: 1,
      solution: [`$\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{${k}\\times${A}\\times${dT}}{${L}} ≈ ${H}\\ \\mathrm{W}$.`],
      hint: "Heat current is analogous to electric current.",
      concept: "conduction",
      flavour: "board",
    };
  },

  /* ── Electricity ── */
  coulomb: (r) => {
    const q = r(1, 9);
    const r2 = r(0.1, 1);
    const F = Math.round(((9e9 * q * q * 1e-12) / (r2 * r2)) * 10) / 10;
    return {
      stem: `Two charges of ${q} μC each are ${r2} m apart in vacuum. Find the force between them.`,
      ask: "F",
      value: F,
      unit: "N",
      decimals: 1,
      solution: [
        `$F = k\\frac{q_1q_2}{r^2}$ with $k = 9\\times10^9$.`,
        `$F = 9\\times10^9\\times\\frac{(${q}\\times10^{-6})^2}{${r2}^2} ≈ ${F}\\ \\mathrm{N}$.`,
      ],
      hint: "Convert microcoulombs to coulombs first.",
      concept: "Coulomb's law",
      flavour: "board",
    };
  },

  field: (r) => {
    const q = r(1, 9);
    const rad = Math.round(r(0.05, 0.5) * 100) / 100;
    const E = Math.round(((9e9 * q * 1e-6) / (rad * rad)) / 1000);
    return {
      stem: `Find the electric field at ${rad} m from a ${q} μC point charge.`,
      ask: "E",
      value: E,
      unit: "N/C",
      decimals: 0,
      solution: [`$E = \\frac{kq}{r^2} = \\frac{9\\times10^9\\times${q}\\times10^{-6}}{(${rad})^2} ≈ ${E}\\ \\mathrm{N/C}$.`],
      hint: "Field magnitude only; direction is radial.",
      concept: "electric field",
      flavour: "board",
    };
  },

  potential: (r) => {
    const q = r(1, 20);
    const rad = Math.round(r(0.1, 2) * 10) / 10;
    const V = Math.round(((9e9 * q * 1e-6) / rad) / 1000);
    return {
      stem: `Find the potential at ${rad} m from a ${q} μC charge.`,
      ask: "V",
      value: V,
      unit: "V",
      decimals: 0,
      solution: [`$V = \\frac{kq}{r} = \\frac{9\\times10^9\\times${q}\\times10^{-6}}{${rad}} ≈ ${V}\\ \\mathrm{V}$.`],
      hint: "Potential is a scalar — no direction to worry about.",
      concept: "electric potential",
      flavour: "board",
    };
  },

  capacitance: (r) => {
    const A = Math.round(r(0.01, 0.5) * 100) / 100;
    const d = Math.round(r(0.001, 0.01) * 10000) / 10000;
    const C = Math.round(((8.854e-12 * A) / d) * 1e12 * 10) / 10;
    return {
      stem: `A parallel-plate capacitor has plate area ${A} m² separated by ${d} m of air. Find its capacitance in pF.`,
      ask: "C",
      value: C,
      unit: "pF",
      decimals: 1,
      solution: [`$C = \\frac{\\epsilon_0A}{d} = \\frac{8.854\\times10^{-12}\\times${A}}{${d}} ≈ ${C}\\ \\mathrm{pF}$.`],
      hint: "ε₀ = 8.854 × 10⁻¹² F/m.",
      concept: "capacitance",
      flavour: "board",
    };
  },

  resistance: (r) => {
    const rho = [1.68e-8, 2.44e-8, 1.1e-6][Math.floor(r(0, 2.999))];
    const L = r(1, 100);
    // the RNG rounds to 3 decimals, so draw micro-units and scale afterwards
    const A = Math.round(r(1, 5) * 1e7) / 1e13;
    const R = Math.round(((rho * L) / A) * 1000) / 1000;
    return {
      stem: `A wire of length ${L} m and cross-sectional area ${A.toExponential(1)} m² has resistivity ${rho.toExponential(2)} Ω·m. Find its resistance.`,
      ask: "R",
      value: R,
      unit: "Ω",
      decimals: 3,
      solution: [`$R = \\frac{\\rho L}{A} = \\frac{${rho.toExponential(2)}\\times${L}}{${A.toExponential(1)}} ≈ ${R}\\ \\Omega$.`],
      hint: "Resistance grows with length and shrinks with area.",
      concept: "resistance",
      flavour: "jee-main",
    };
  },

  power_dissipation: (r) => {
    const I = r(0.2, 4);
    const R = r(5, 100);
    const P = Math.round(I * I * R * 10) / 10;
    return {
      stem: `A current of ${I} A flows through a ${R} Ω resistor. Find the power dissipated.`,
      ask: "P",
      value: P,
      unit: "W",
      decimals: 1,
      solution: [`$P = I^2R = (${I})^2\\times${R} ≈ ${P}\\ \\mathrm{W}$.`],
      hint: "Use P = I²R when current is known.",
      concept: "electrical power",
      flavour: "board",
    };
  },

  emf_internal: (r) => {
    const emf = r(6, 24);
    const rr = Math.round(r(0.2, 2) * 10) / 10;
    const R = r(2, 20);
    const I = Math.round((emf / (R + rr)) * 1000) / 1000;
    const V = Math.round((emf - I * rr) * 100) / 100;
    return {
      stem: `A battery of EMF ${emf} V and internal resistance ${rr} Ω drives a ${R} Ω resistor. Find the terminal voltage.`,
      ask: "V",
      value: V,
      unit: "V",
      decimals: 2,
      solution: [
        `$I = \\frac{\\varepsilon}{R+r} = ${I}\\ \\mathrm{A}$.`,
        `$V = \\varepsilon - Ir = ${emf} - ${I}\\times${rr} ≈ ${V}\\ \\mathrm{V}$.`,
      ],
      hint: "Terminal voltage is less than EMF whenever current flows.",
      concept: "EMF and internal resistance",
      flavour: "jee-main",
    };
  },

  /* ── Magnetism ── */
  biot_savart_wire: (r) => {
    const I = r(1, 20);
    const d = Math.round(r(0.01, 0.5) * 100) / 100;
    const B = Math.round(((4e-7 * Math.PI * I) / d) * 1e6 * 100) / 100;
    return {
      stem: `Find the magnetic field at ${d} m from a long straight wire carrying ${I} A.`,
      ask: "B",
      value: B,
      unit: "μT",
      decimals: 2,
      solution: [`$B = \\frac{\\mu_0I}{2\\pi d} = \\frac{4\\pi\\times10^{-7}\\times${I}}{2\\pi\\times${d}} ≈ ${B}\\ \\mathrm{\\mu T}$.`],
      hint: "Long straight wire: B ∝ I/d.",
      concept: "magnetic field of a wire",
      flavour: "board",
    };
  },

  lorentz_radius: (r) => {
    const v = r(1e5, 9e5);
    const B = Math.round(r(0.05, 1) * 100) / 100;
    // proton
    const rad = Math.round(((1.672e-27 * v) / (1.602e-19 * B)) * 1e4) / 1e4;
    return {
      stem: `A proton moving at ${v.toExponential(2)} m/s enters a uniform ${B} T field perpendicular to its velocity. Find the radius of its circular path.`,
      ask: "r",
      value: rad,
      unit: "mm",
      decimals: 3,
      solution: [
        `$\\frac{mv^2}{r} = qvB \\Rightarrow r = \\frac{mv}{qB}$.`,
        `$r = \\frac{1.672\\times10^{-27}\\times${v.toExponential(2)}}{1.602\\times10^{-19}\\times${B}} ≈ ${rad}\\ \\mathrm{mm}$.`,
      ],
      hint: "The magnetic force is centripetal.",
      concept: "motion of charge in a field",
      flavour: "jee-main",
    };
  },

  motional_emf: (r) => {
    const B = Math.round(r(0.1, 1.5) * 10) / 10;
    const l = Math.round(r(0.1, 1.5) * 10) / 10;
    const v = r(1, 12);
    const e = Math.round(B * l * v * 100) / 100;
    return {
      stem: `A rod of length ${l} m moves at ${v} m/s perpendicular to a ${B} T magnetic field. Find the motional EMF.`,
      ask: "\\varepsilon",
      value: e,
      unit: "V",
      decimals: 2,
      solution: [`$\\varepsilon = Blv = ${B}\\times${l}\\times${v} = ${e}\\ \\mathrm{V}$.`],
      hint: "Three quantities, all perpendicular.",
      concept: "motional EMF",
      flavour: "jee-main",
    };
  },

  reactance: (r) => {
    const f = r(50, 1000);
    const L = Math.round(r(0.01, 0.5) * 1000) / 1000;
    const X = Math.round(2 * Math.PI * f * L * 10) / 10;
    return {
      stem: `Find the inductive reactance of a ${L} H inductor at ${f} Hz.`,
      ask: "X_L",
      value: X,
      unit: "Ω",
      decimals: 1,
      solution: [`$X_L = \\omega L = 2\\pi fL = 2\\pi\\times${f}\\times${L} ≈ ${X}\\ \\Omega$.`],
      hint: "Reactance grows with frequency.",
      concept: "reactance",
      flavour: "jee-main",
    };
  },

  /* ── Optics ── */
  lens_focal: (r) => {
    const u = -(r(10, 60));
    const f = r(10, 40);
    const v = Math.round((1 / (1 / f + 1 / u)) * 100) / 100;
    const m = Math.round((v / u) * 100) / 100;
    return {
      stem: `An object is placed ${Math.abs(u)} cm from a converging lens of focal length ${f} cm. Find the image distance.`,
      ask: "v",
      value: v,
      unit: "cm",
      decimals: 2,
      solution: [
        `$\\frac{1}{f} = \\frac{1}{v}-\\frac{1}{u}$ with $u = ${u}$ cm (Cartesian).`,
        `$\\frac{1}{v} = \\frac{1}{${f}}+\\frac{1}{${u}} \\Rightarrow v ≈ ${v}\\ \\mathrm{cm}$.`,
        `Magnification $m = v/u ≈ ${m}$.`,
      ],
      hint: "Keep the sign convention consistent throughout.",
      concept: "lens formula",
      flavour: "board",
    };
  },

  critical_angle: (r) => {
    const n = [1.33, 1.5, 1.6, 2.42][Math.floor(r(0, 3.999))];
    const c = Math.round((Math.asin(1 / n) * 180) / Math.PI * 10) / 10;
    return {
      stem: `Find the critical angle for a medium of refractive index ${n} against air.`,
      ask: "C",
      value: c,
      unit: "°",
      decimals: 1,
      solution: [`$\\sin C = 1/n = 1/${n} \\Rightarrow C ≈ ${c}^\\circ$.`],
      hint: "Critical angle exists only from denser to rarer.",
      concept: "total internal reflection",
      flavour: "board",
    };
  },

  ydse_fringe: (r) => {
    const lam = [400, 500, 600, 700][Math.floor(r(0, 3.999))];
    const D = Math.round(r(0.5, 2.5) * 10) / 10;
    const d = Math.round(r(0.1, 1.5) * 10) / 10;
    const beta = Math.round(((lam * 1e-9 * D) / (d * 1e-3)) * 1e6 * 100) / 100;
    return {
      stem: `In a Young's double-slit experiment, ${lam} nm light falls on slits ${d} mm apart. The screen is ${D} m away. Find the fringe width in mm.`,
      ask: "\\beta",
      value: beta,
      unit: "mm",
      decimals: 3,
      solution: [`$\\beta = \\frac{\\lambda D}{d} = \\frac{${lam}\\times10^{-9}\\times${D}}{${d}\\times10^{-3}} ≈ ${beta}\\ \\mathrm{mm}$.`],
      hint: "Convert nm to m and mm to m before dividing.",
      concept: "interference",
      flavour: "jee-main",
    };
  },

  /* ── Modern ── */
  photoelectric: (r) => {
    const lam = [200, 250, 300, 400][Math.floor(r(0, 3.999))];
    const phi = [2.0, 2.5, 3.0][Math.floor(r(0, 2.999))];
    const E = 1240 / lam;
    const K = Math.round((E - phi) * 100) / 100;
    return {
      stem: `Light of wavelength ${lam} nm strikes a metal of work function ${phi} eV. Find the maximum kinetic energy of the emitted electrons.`,
      ask: "K_{max}",
      value: K,
      unit: "eV",
      decimals: 2,
      solution: [
        `Photon energy $E = \\frac{1240}{\\lambda(\\mathrm{nm})} = ${Math.round(E * 100) / 100}\\ \\mathrm{eV}$.`,
        `$K_{max} = E-\\phi = ${Math.round(E * 100) / 100}-${phi} ≈ ${K}\\ \\mathrm{eV}$.`,
      ],
      hint: "hc = 1240 eV·nm is your shortcut.",
      concept: "photoelectric effect",
      flavour: "jee-main",
    };
  },

  bohr_energy: (r) => {
    const n1 = 1;
    const n2 = [2, 3, 4][Math.floor(r(0, 2.999))];
    const E = Math.round(13.6 * (1 / (n1 * n1) - 1 / (n2 * n2)) * 100) / 100;
    return {
      stem: `Find the energy of the photon emitted when hydrogen drops from $n = ${n2}$ to $n = ${n1}$.`,
      ask: "\\Delta E",
      value: E,
      unit: "eV",
      decimals: 2,
      solution: [
        `$E_n = -\\frac{13.6}{n^2}$ eV.`,
        `$\\Delta E = 13.6\\left(\\frac{1}{1^2}-\\frac{1}{${n2}^2}\\right) ≈ ${E}\\ \\mathrm{eV}$.`,
      ],
      hint: "Energy difference is positive for emission.",
      concept: "Bohr model",
      flavour: "jee-main",
    };
  },

  half_life: (r) => {
    const t12 = [5, 8, 12, 20][Math.floor(r(0, 3.999))];
    const n = r(2, 5);
    const frac = Math.round(Math.pow(0.5, n) * 10000) / 100;
    return {
      stem: `A radioactive sample has a half-life of ${t12} days. What percentage remains after ${t12 * n} days?`,
      ask: "\\%",
      value: frac,
      unit: "%",
      decimals: 2,
      solution: [
        `${t12 * n} days is ${n} half-lives.`,
        `Remaining fraction $= (1/2)^{${n}} = ${frac / 100}$.`,
        `So ${frac}% remains.`,
      ],
      hint: "Count half-lives, not days.",
      concept: "radioactive decay",
      flavour: "board",
    };
  },

  /* ── Advanced ── */
  time_dilation: (r) => {
    const beta = Math.round(r(0.3, 0.9) * 100) / 100;
    const t0 = r(1, 20);
    const g = Math.round((1 / Math.sqrt(1 - beta * beta)) * 1000) / 1000;
    const t = Math.round(g * t0 * 100) / 100;
    return {
      stem: `A clock ticks ${t0} s of proper time in a frame moving at $\\beta = ${beta}$. How long does the interval last in the lab frame?`,
      ask: "\\Delta t",
      value: t,
      unit: "s",
      decimals: 2,
      solution: [
        `$\\gamma = \\frac{1}{\\sqrt{1-\\beta^2}} = ${g}$.`,
        `$\\Delta t = \\gamma\\Delta\\tau = ${g}\\times${t0} ≈ ${t}\\ \\mathrm{s}$.`,
      ],
      hint: "The moving clock records proper time — the shortest interval.",
      concept: "time dilation",
      flavour: "nsep",
    };
  },

  de_broglie: (r) => {
    const V = r(50, 5000);
    const lam = Math.round((12.27 / Math.sqrt(V)) * 100) / 100;
    return {
      stem: `Find the de Broglie wavelength of an electron accelerated through ${V} V.`,
      ask: "\\lambda",
      value: lam,
      unit: "Å",
      decimals: 2,
      solution: [
        `For an electron, $\\lambda = \\frac{12.27}{\\sqrt{V}}$ Å.`,
        `$\\lambda = \\frac{12.27}{\\sqrt{${V}}} ≈ ${lam}\\ \\mathrm{\\AA}$.`,
      ],
      hint: "Derive it from λ = h/√(2meV) if you forget the constant.",
      concept: "matter waves",
      flavour: "nsep",
    };
  },

  quantum_well: (r) => {
    const L = Math.round(r(1, 10) * 10) / 10;
    const n = [1, 2, 3][Math.floor(r(0, 2.999))];
    const E = Math.round(((n * n * 6.626e-34 * 6.626e-34) / (8 * 9.109e-31 * Math.pow(L * 1e-9, 2))) / 1.602e-19 * 1000) / 1000;
    return {
      stem: `An electron is confined to an infinite well of width ${L} nm. Find the energy of the $n = ${n}$ state in eV.`,
      ask: "E_n",
      value: E,
      unit: "eV",
      decimals: 3,
      solution: [
        `$E_n = \\frac{n^2h^2}{8mL^2}$.`,
        `$E_{${n}} = \\frac{${n * n}\\times(6.626\\times10^{-34})^2}{8\\times9.109\\times10^{-31}\\times(${L}\\times10^{-9})^2} ≈ ${E}\\ \\mathrm{eV}$.`,
      ],
      hint: "Energy scales as n² and as 1/L².",
      concept: "particle in a box",
      flavour: "inpho",
    };
  },
};

import { GENERATORS_EXTRA, CHAPTER_GENERATORS_EXTRA } from "./generators-extra";
import { GENERATORS_A } from "./numericals-a";
import { GENERATORS_B } from "./numericals-b";
import { GENERATORS_C } from "./numericals-c";
import { CHAPTER_POOLS } from "./chapter-pools";

Object.assign(GENERATORS, GENERATORS_EXTRA, GENERATORS_A, GENERATORS_B, GENERATORS_C);

export interface ChapterGeneratorSpec {
  key: string;
  /** stages this generator feeds */
  stages: number[];
  weight?: number;
}

/** Which generators apply to which chapter, and at which ladder stage. */
export const CHAPTER_GENERATORS: Record<string, ChapterGeneratorSpec[]> = {
  "units-dimensions": [
    { key: "dimensional_check", stages: [4, 5, 8] },
    { key: "percentage_error", stages: [4, 5, 8] },
  ],
  "error-analysis": [
    { key: "percentage_error", stages: [4, 5, 8, 10] },
    { key: "vernier_lc", stages: [5, 8, 11] },
  ],
  "kinematics-1d": [
    { key: "suvat_velocity", stages: [4, 5, 8] },
    { key: "suvat_distance", stages: [4, 5, 8, 10] },
  ],
  "kinematics-2d": [
    { key: "projectile_range", stages: [5, 8, 10] },
    { key: "projectile_time", stages: [4, 5, 8] },
  ],
  "newtons-laws": [
    { key: "atwood", stages: [5, 6, 8, 10] },
    { key: "suvat_velocity", stages: [4] },
  ],
  friction: [
    { key: "friction_incline", stages: [5, 6, 8, 10] },
    { key: "atwood", stages: [6, 9] },
  ],
  "circular-motion": [
    { key: "centripetal", stages: [4, 5, 8] },
    { key: "banker", stages: [6, 8, 10] },
  ],
  "work-energy-power": [
    { key: "work_energy", stages: [5, 6, 8, 10] },
    { key: "spring_energy", stages: [4, 5, 8] },
  ],
  "centre-of-mass": [
    { key: "momentum_inelastic", stages: [6, 8, 10] },
    { key: "work_energy", stages: [5] },
  ],
  "momentum-collisions": [
    { key: "momentum_inelastic", stages: [4, 5, 8, 10, 11] },
    { key: "work_energy", stages: [5, 6] },
  ],
  rotation: [
    { key: "roll_incline", stages: [6, 8, 10, 11] },
    { key: "spring_energy", stages: [5] },
  ],
  gravitation: [
    { key: "orbital_speed", stages: [5, 8, 10] },
    { key: "escape_velocity", stages: [4, 5, 8] },
  ],
  shm: [
    { key: "shm_period_spring", stages: [4, 5, 8] },
    { key: "pendulum", stages: [4, 5, 8, 10] },
  ],
  waves: [
    { key: "wave_speed", stages: [4, 5, 8] },
    { key: "beats", stages: [4, 5] },
    { key: "doppler", stages: [6, 8, 10] },
  ],
  elasticity: [{ key: "conduction", stages: [5, 8] }],
  "equilibrium-flexibility": [
    { key: "atwood", stages: [5, 8, 10] },
    { key: "friction_incline", stages: [6, 8] },
  ],
  "fluid-statics": [
    { key: "pressure_depth", stages: [4, 5, 8] },
    { key: "buoyancy", stages: [5, 8, 10] },
  ],
  "fluid-dynamics": [
    { key: "bernoulli", stages: [5, 6, 8, 10] },
    { key: "pressure_depth", stages: [4] },
  ],
  "surface-tension": [
    { key: "pressure_depth", stages: [4, 6] },
    { key: "buoyancy", stages: [8] },
  ],
  "thermal-expansion": [
    { key: "calorimetry", stages: [4, 5, 8] },
    { key: "conduction", stages: [6] },
  ],
  "kinetic-theory": [
    { key: "ideal_gas", stages: [4, 5, 8] },
    { key: "rms_speed", stages: [5, 8, 10] },
  ],
  thermodynamics: [
    { key: "carnot", stages: [4, 5, 8, 10] },
    { key: "ideal_gas", stages: [5, 6] },
  ],
  "heat-transfer": [
    { key: "conduction", stages: [4, 5, 8, 10] },
    { key: "calorimetry", stages: [5] },
  ],
  electrostatics: [
    { key: "coulomb", stages: [4, 5, 8] },
    { key: "field", stages: [5, 8, 10] },
  ],
  "electric-potential": [
    { key: "potential", stages: [4, 5, 8] },
    { key: "field", stages: [6, 8] },
  ],
  capacitance: [
    { key: "capacitance", stages: [4, 5, 8] },
    { key: "potential", stages: [6] },
  ],
  "current-electricity": [
    { key: "resistance", stages: [4, 5, 8] },
    { key: "power_dissipation", stages: [4, 5, 8, 10] },
    { key: "emf_internal", stages: [6, 8, 10] },
  ],
  "ohms-law-circuits": [
    { key: "emf_internal", stages: [5, 6, 8, 10] },
    { key: "power_dissipation", stages: [5, 8] },
  ],
  "electrostatics-conductors": [
    { key: "field", stages: [6, 8, 10] },
    { key: "potential", stages: [6] },
  ],
  "magnetic-effects": [
    { key: "biot_savart_wire", stages: [4, 5, 8] },
    { key: "lorentz_radius", stages: [6, 8, 10] },
  ],
  "magnetic-materials": [{ key: "biot_savart_wire", stages: [5, 8] }],
  emi: [
    { key: "motional_emf", stages: [4, 5, 8, 10] },
    { key: "reactance", stages: [6] },
  ],
  "alternating-current": [
    { key: "reactance", stages: [4, 5, 8, 10] },
    { key: "power_dissipation", stages: [5, 6] },
  ],
  "em-waves": [
    { key: "reactance", stages: [6] },
    { key: "wave_speed", stages: [5, 8] },
  ],
  "ray-optics": [
    { key: "lens_focal", stages: [4, 5, 8, 10] },
    { key: "critical_angle", stages: [4, 5, 8] },
  ],
  "wave-optics": [
    { key: "ydse_fringe", stages: [5, 6, 8, 10] },
    { key: "critical_angle", stages: [4] },
  ],
  diffraction: [{ key: "ydse_fringe", stages: [5, 6, 8, 10] }],
  polarisation: [{ key: "critical_angle", stages: [5, 6] }],
  photoelectric: [
    { key: "photoelectric", stages: [4, 5, 8, 10] },
    { key: "de_broglie", stages: [6, 8] },
  ],
  atoms: [
    { key: "bohr_energy", stages: [4, 5, 8, 10] },
    { key: "photoelectric", stages: [5, 6] },
  ],
  nuclei: [
    { key: "half_life", stages: [4, 5, 8] },
    { key: "quantum_well", stages: [8, 10, 11] },
  ],
  semiconductors: [
    { key: "power_dissipation", stages: [4, 5, 8] },
    { key: "emf_internal", stages: [6] },
  ],
  relativity: [
    { key: "time_dilation", stages: [5, 8, 10, 11] },
    { key: "de_broglie", stages: [6] },
  ],
  "quantum-intro": [
    { key: "de_broglie", stages: [4, 5, 8] },
    { key: "quantum_well", stages: [5, 6, 8, 10, 11] },
  ],
  "mathematical-physics": [
    { key: "time_dilation", stages: [6] },
    { key: "quantum_well", stages: [6, 8, 10] },
  ],
  "advanced-electrodynamics": [
    { key: "biot_savart_wire", stages: [5, 6, 8] },
    { key: "reactance", stages: [6, 10] },
  ],
  "tensor-basics": [
    { key: "time_dilation", stages: [6, 10, 11] },
    { key: "quantum_well", stages: [6, 8] },
  ],
  "problem-solving-masterclass": [
    { key: "atwood", stages: [8, 10, 11] },
    { key: "momentum_inelastic", stages: [8, 10, 11] },
    { key: "time_dilation", stages: [10, 11] },
  ],
  "olympiad-lab-experiments": [
    { key: "percentage_error", stages: [4, 5, 8] },
    { key: "vernier_lc", stages: [4, 5, 8, 11] },
  ],
  "engineering-physics": [
    { key: "roll_incline", stages: [5, 8] },
    { key: "carnot", stages: [5, 8] },
    { key: "reactance", stages: [6, 10] },
  ],
};

Object.entries(CHAPTER_GENERATORS_EXTRA).forEach(([k, v]) => {
  CHAPTER_GENERATORS[k] = [...(CHAPTER_GENERATORS[k] ?? []), ...v];
});

// The pool plan supersedes the hand-written table above: every chapter gets a
// declared pool for all nine quiz stages, with its own reasoning bank on the
// conceptual stages.
for (const [chapterId, specs] of Object.entries(CHAPTER_POOLS)) {
  CHAPTER_GENERATORS[chapterId] = specs;
}

// The reasoning bank is worth using on every quiz stage, not only the conceptual
// ones: it keeps the numeric stages from repeating one generator when the chapter
// has a small numeric pool, and it is exactly the "assertion–reason" flavour that
// JEE Advanced and olympiads mix into numerical papers.
for (const specs of Object.values(CHAPTER_GENERATORS)) {
  const concept = specs.find((spec) => spec.key === "concept");
  if (concept) concept.stages = [4, 5, 6, 7, 8, 9, 10, 11, 12];
}

export function generatorsFor(chapterId: string, stage: number): string[] {
  const specs = CHAPTER_GENERATORS[chapterId] ?? [];
  return specs
    .filter((s) => s.stages.includes(stage))
    // `concept` is the reasoning bank, filled by the MCQ path rather than a numeric generator
    .map((s) => s.key)
    .filter((k) => k === "concept" || Boolean(GENERATORS[k]));
}

/** Does this chapter/stage declare the reasoning bank? */
export function hasConceptBank(chapterId: string, stage: number): boolean {
  const specs = CHAPTER_GENERATORS[chapterId] ?? [];
  return specs.some((s) => s.key === "concept" && s.stages.includes(stage));
}

/** Chapters that declare any pool at all (used by the content gate). */
export function poolChapters(): string[] {
  return Object.keys(CHAPTER_GENERATORS);
}

export function hasGenerators(chapter: Chapter) {
  return (CHAPTER_GENERATORS[chapter.id]?.length ?? 0) > 0;
}

