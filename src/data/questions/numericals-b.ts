import type { Rng, RawProblem } from "./generators";

/* ────────────────────────────────────────────────────────────────
   Chapter-specific numerical generators, part B:
   electricity · magnetism · optics · modern physics
   ──────────────────────────────────────────────────────────────── */

const rd = (v: number, d = 2) => Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
const PICK = <T,>(r: Rng, arr: T[]): T => arr[Math.min(arr.length - 1, Math.floor(r(0, arr.length - 0.001)))];
const K = 8.99e9;
const E_CHARGE = 1.6e-19;
const M_E = 9.11e-31;
const H = 6.626e-34;
const C_LIGHT = 3e8;
const M_P = 1.673e-27;
const M_N = 1.675e-27;
const U = 1.66e-27;
const EV = 1.6e-19;

export const GENERATORS_B: Record<string, (r: Rng) => RawProblem> = {
  /* ── Electrostatics ── */

  coulomb_force: (r) => {
    const q1 = PICK(r, [1, 2, 4, 5]);
    const q2 = PICK(r, [2, 3, 6]);
    const d = PICK(r, [0.1, 0.2, 0.5]);
    const F = (K * q1 * 1e-6 * q2 * 1e-6) / (d * d);
    return {
      stem: `Two point charges $${q1}\\ \\mu\\mathrm{C}$ and $${q2}\\ \\mu\\mathrm{C}$ are ${d} m apart in vacuum. Find the magnitude of the force between them.`,
      ask: "F",
      value: rd(F, 3),
      unit: "N",
      decimals: 3,
      solution: [
        `Coulomb's law: $F = \\dfrac{kq_1q_2}{r^2}$ with $k = 8.99\\times10^9$.`,
        `$F = \\dfrac{8.99\\times10^9\\times${q1}\\times10^{-6}\\times${q2}\\times10^{-6}}{${d}^2} = ${rd(F, 3)}\\ \\mathrm{N}$.`,
      ],
      hint: "Microcoulombs are 10⁻⁶ C — forget that and you are off by 10¹².",
      concept: "Coulomb's law",
      flavour: "board",
    };
  },

  electric_potential_point: (r) => {
    const q = PICK(r, [1, 2, 5, 10]);
    const d = PICK(r, [0.1, 0.2, 0.5, 1]);
    const V = (K * q * 1e-6) / d;
    return {
      stem: `A charge of $${q}\\ \\mu\\mathrm{C}$ is isolated in vacuum. What is the potential at ${d} m from it?`,
      ask: "V",
      value: rd(V / 1000, 2),
      unit: "kV",
      decimals: 2,
      solution: [
        `$V = \\dfrac{kq}{r}$.`,
        `$V = \\dfrac{8.99\\times10^9\\times${q}\\times10^{-6}}{${d}} = ${rd(V / 1000, 2)}\\ \\mathrm{kV}$.`,
      ],
      hint: "Potential is a scalar, so no direction is involved.",
      concept: "electric potential",
      flavour: "jee-main",
    };
  },

  field_between_plates: (r) => {
    const V = PICK(r, [100, 200, 500, 1000]);
    const d = PICK(r, [0.002, 0.005, 0.01]);
    const E = V / d;
    return {
      stem: `Two parallel plates ${rd(d * 1000, 1)} mm apart are kept at a potential difference of ${V} V. Find the uniform field between them in kV/m.`,
      ask: "E",
      value: rd(E / 1000, 2),
      unit: "kV/m",
      decimals: 2,
      solution: [
        `For a parallel-plate capacitor the field is uniform: $E = V/d$.`,
        `$E = \\dfrac{${V}}{${d}} = ${rd(E / 1000, 2)}\\ \\mathrm{kV/m}$.`,
      ],
      hint: "Field is volts per metre, not volts.",
      concept: "uniform field",
      flavour: "board",
    };
  },

  parallel_plate_capacitance: (r) => {
    const A = PICK(r, [0.01, 0.02, 0.05]);
    const d = PICK(r, [0.001, 0.002, 0.005]);
    const epsr = PICK(r, [1, 2.5, 4]);
    const Cval = (8.854e-12 * epsr * A) / d;
    return {
      stem: `A parallel-plate capacitor has plate area ${A} m², separation ${rd(d * 1000, 1)} mm and a dielectric of relative permittivity ${epsr} filling the gap. Find its capacitance in nanofarads.`,
      ask: "C",
      value: rd(Cval * 1e9, 3),
      unit: "nF",
      decimals: 3,
      solution: [
        `$C = \\dfrac{\\varepsilon_0\\varepsilon_rA}{d}$.`,
        `$C = \\dfrac{8.854\\times10^{-12}\\times${epsr}\\times${A}}{${d}} = ${(Cval * 1e9).toExponential(3)}\\ \\mathrm{nF}$.`,
      ],
      hint: "A dielectric multiplies capacitance by κ; a larger gap divides it.",
      concept: "capacitance",
      flavour: "jee-main",
    };
  },

  capacitors_series: (r) => {
    const c1 = PICK(r, [2, 3, 4, 6]);
    const c2 = PICK(r, [3, 6, 12]);
    const cs = (c1 * c2) / (c1 + c2);
    return {
      stem: `A $${c1}\\ \\mu\\mathrm{F}$ and a $${c2}\\ \\mu\\mathrm{F}$ capacitor are connected in series. Find the equivalent capacitance.`,
      ask: "C_{eq}",
      value: rd(cs, 3),
      unit: "µF",
      decimals: 3,
      solution: [
        `Series: $\\dfrac{1}{C_{eq}} = \\dfrac{1}{C_1}+\\dfrac{1}{C_2}$.`,
        `$C_{eq} = \\dfrac{${c1}\\times${c2}}{${c1}+${c2}} = ${rd(cs, 3)}\\ \\mu\\mathrm{F}$ — always smaller than the smallest.`,
      ],
      hint: "Series capacitance is like parallel resistance.",
      concept: "series combination",
      flavour: "board",
    };
  },

  energy_stored_capacitor: (r) => {
    const C = PICK(r, [10, 20, 50]);
    const V = PICK(r, [100, 200, 500]);
    const E = 0.5 * C * 1e-6 * V * V;
    return {
      stem: `A $${C}\\ \\mu\\mathrm{F}$ capacitor is charged to ${V} V. How much energy does it store, in millijoules?`,
      ask: "U",
      value: rd(E * 1000, 3),
      unit: "mJ",
      decimals: 3,
      solution: [
        `$U = \\tfrac12CV^2$.`,
        `$U = \\tfrac12(${C}\\times10^{-6})(${V})^2 = ${rd(E * 1000, 3)}\\ \\mathrm{mJ}$.`,
      ],
      hint: "Energy goes as V², so doubling the voltage quadruples it.",
      concept: "energy in a capacitor",
      flavour: "jee-main",
    };
  },

  ohms_law_current: (r) => {
    const V = PICK(r, [6, 12, 24, 120]);
    const R = PICK(r, [2, 4, 5, 10]);
    return {
      stem: `A resistor of ${R} Ω is connected across a ${V} V battery of negligible internal resistance. Find the current.`,
      ask: "I",
      value: rd(V / R, 3),
      unit: "A",
      decimals: 3,
      solution: [`Ohm's law: $I = V/R$.`, `$I = ${V}/${R} = ${rd(V / R, 3)}\\ \\mathrm{A}$.`],
      hint: "Current is charge per second — the unit follows from V = IR.",
      concept: "Ohm's law",
      flavour: "board",
    };
  },

  resistivity_wire: (r) => {
    const rho = PICK(r, [1.7e-8, 1.1e-6, 1e-6]);
    const L = PICK(r, [1, 2, 5, 10]);
    const rad = PICK(r, [0.0002, 0.0005, 0.001]);
    const R = (rho * L) / (Math.PI * rad * rad);
    return {
      stem: `A wire of length ${L} m and radius ${rd(rad * 1000, 1)} mm is made of material of resistivity $${rho.toExponential(1)}\\ \\Omega\\,\\mathrm{m}$. Find its resistance.`,
      ask: "R",
      value: rd(R, 3),
      unit: "Ω",
      decimals: 3,
      solution: [
        `$R = \\dfrac{\\rho L}{A}$ with $A = \\pi r^2 = ${rd(Math.PI * rad * rad * 1e6, 3)}\\times10^{-6}\\ \\mathrm{m^2}$.`,
        `$R = ${rd(R, 3)}\\ \\Omega$.`,
      ],
      hint: "Resistance doubles if you double the length, but quarters if you double the radius.",
      concept: "resistance",
      flavour: "jee-main",
    };
  },

  kirchhoff_parallel_currents: (r) => {
    const V = PICK(r, [6, 12, 24]);
    const R1 = PICK(r, [2, 3, 6]);
    const R2 = PICK(r, [4, 6, 12]);
    const It = V / (1 / (1 / R1 + 1 / R2));
    const eq = (R1 * R2) / (R1 + R2);
    return {
      stem: `Resistors ${R1} Ω and ${R2} Ω are in parallel across a ${V} V supply. Find the total current drawn.`,
      ask: "I",
      value: rd(It, 3),
      unit: "A",
      decimals: 3,
      solution: [
        `Parallel equivalent: $R_{eq} = \\dfrac{${R1}\\times${R2}}{${R1}+${R2}} = ${rd(eq, 3)}\\ \\Omega$.`,
        `$I = V/R_{eq} = ${V}/${rd(eq, 3)} = ${rd(It, 3)}\\ \\mathrm{A}$.`,
      ],
      hint: "The parallel equivalent is smaller than either resistor.",
      concept: "parallel combination",
      flavour: "jee-main",
    };
  },

  power_dissipated: (r) => {
    const R = PICK(r, [4, 10, 22, 47]);
    const I = PICK(r, [0.1, 0.5, 1, 2]);
    const P = I * I * R;
    return {
      stem: `A current of ${I} A flows through a ${R} Ω resistor. How much power is dissipated?`,
      ask: "P",
      value: rd(P, 3),
      unit: "W",
      decimals: 3,
      solution: [`$P = I^2R$.`, `$P = ${I}^2\\times${R} = ${rd(P, 3)}\\ \\mathrm{W}$.`],
      hint: "Use I²R when the current is known, V²/R when the voltage is.",
      concept: "electrical power",
      flavour: "board",
    };
  },

  drift_velocity: (r) => {
    const I = PICK(r, [1, 2, 5]);
    const n = PICK(r, [8.5e28, 5e28]);
    const A = PICK(r, [1e-6, 2e-6]);
    const vd = I / (n * E_CHARGE * A);
    return {
      stem: `A copper wire of cross-section ${(A * 1e6).toFixed(1)} mm² carries ${I} A. Taking the free-electron density as $${n.toExponential(1)}\\ \\mathrm{m^{-3}}$, find the drift speed in mm/s.`,
      ask: "v_d",
      value: rd(vd * 1000, 4),
      unit: "mm/s",
      decimals: 4,
      solution: [
        `$I = nAev_d \\Rightarrow v_d = \\dfrac{I}{nAe}$.`,
        `$v_d = \\dfrac{${I}}{${n.toExponential(1)}\\times${A}\\times1.6\\times10^{-19}} = ${(vd * 1000).toExponential(2)}\\ \\mathrm{mm/s}$.`,
      ],
      hint: "Drift speeds are tiny even for large currents — the field travels fast, the electrons do not.",
      concept: "drift velocity",
      flavour: "jee-main",
    };
  },

  /* ── Magnetism ── */

  biot_savart_wire: (r) => {
    const I = PICK(r, [2, 5, 10]);
    const d = PICK(r, [0.05, 0.1, 0.2]);
    const B = (4e-7 * Math.PI * I) / (2 * Math.PI * d);
    return {
      stem: `A long straight wire carries ${I} A. Find the magnetic field at ${rd(d * 100, 1)} cm from it, in microtesla.`,
      ask: "B",
      value: rd(B * 1e6, 2),
      unit: "µT",
      decimals: 2,
      solution: [
        `For a long straight wire: $B = \\dfrac{\\mu_0I}{2\\pi r}$ with $\\mu_0 = 4\\pi\\times10^{-7}$.`,
        `$B = \\dfrac{4\\pi\\times10^{-7}\\times${I}}{2\\pi\\times${d}} = ${(B * 1e6).toExponential(2)}\\ \\mu\\mathrm{T}$.`,
      ],
      hint: "Field falls off as 1/r — twice as far, half the field.",
      concept: "Biot–Savart law",
      flavour: "jee-main",
    };
  },

  solenoid_field: (r) => {
    const n = PICK(r, [500, 1000, 2000]);
    const I = PICK(r, [1, 2, 4]);
    const B = 4e-7 * Math.PI * n * I;
    return {
      stem: `A solenoid has ${n} turns per metre and carries ${I} A. Find the field deep inside, in millitesla.`,
      ask: "B",
      value: rd(B * 1000, 3),
      unit: "mT",
      decimals: 3,
      solution: [
        `Inside a long solenoid: $B = \\mu_0 n I$.`,
        `$B = 4\\pi\\times10^{-7}\\times${n}\\times${I} = ${(B * 1000).toExponential(3)}\\ \\mathrm{mT}$.`,
      ],
      hint: "Only turns per metre and current matter — the radius does not.",
      concept: "solenoid field",
      flavour: "jee-main",
    };
  },

  force_on_wire: (r) => {
    const I = PICK(r, [2, 5, 10]);
    const L = PICK(r, [0.1, 0.5, 1]);
    const B = PICK(r, [0.2, 0.5, 1.2]);
    const F = I * L * B;
    return {
      stem: `A straight wire ${L} m long carrying ${I} A lies at right angles to a uniform field of ${B} T. Find the force on it.`,
      ask: "F",
      value: rd(F, 3),
      unit: "N",
      decimals: 3,
      solution: [`$F = BIL\\sin\\theta$, and here $\\theta = 90^\\circ$.`, `$F = ${B}\\times${I}\\times${L} = ${rd(F, 3)}\\ \\mathrm{N}$.`],
      hint: "Zero force when the wire is parallel to the field.",
      concept: "magnetic force on a current",
      flavour: "board",
    };
  },

  cyclotron_radius: (r) => {
    const B = PICK(r, [0.1, 0.5, 1]);
    const V = PICK(r, [1000, 2000, 5000]);
    const v = Math.sqrt((2 * E_CHARGE * V) / M_E);
    const rad = (M_E * v) / (E_CHARGE * B);
    return {
      stem: `An electron accelerated through ${V} V enters a uniform field of ${B} T at right angles. Find the radius of its circular path, in millimetres.`,
      ask: "r",
      value: rd(rad * 1000, 2),
      unit: "mm",
      decimals: 2,
      solution: [
        `Accelerated speed: $v = \\sqrt{2eV/m} = ${(v / 1e6).toFixed(2)}\\times10^{6}\\ \\mathrm{m/s}$.`,
        `$r = \\dfrac{mv}{eB} = ${(rad * 1000).toFixed(2)}\\ \\mathrm{mm}$.`,
      ],
      hint: "The magnetic force does no work — it only bends the path.",
      concept: "motion in a magnetic field",
      flavour: "jee-adv",
    };
  },

  mutual_inductance: (r) => {
    const M = PICK(r, [0.2, 0.5, 2]);
    const dI = PICK(r, [2, 4, 10]);
    const dt = PICK(r, [0.1, 0.2, 0.5]);
    const emf = (M * dI) / dt;
    return {
      stem: `The current in one coil increases uniformly by ${dI} A in ${dt} s. If the mutual inductance is ${M} H, find the emf induced in the second coil.`,
      ask: "\\varepsilon",
      value: rd(emf, 3),
      unit: "V",
      decimals: 3,
      solution: [
        `$\\varepsilon = M\\dfrac{dI}{dt}$.`,
        `$\\varepsilon = ${M}\\times\\dfrac{${dI}}{${dt}} = ${rd(emf, 3)}\\ \\mathrm{V}$.`,
      ],
      hint: "Only the rate of change matters, not the current itself.",
      concept: "mutual induction",
      flavour: "jee-main",
    };
  },

  motional_emf: (r) => {
    const B = PICK(r, [0.2, 0.5, 1]);
    const L = PICK(r, [0.2, 0.5, 1]);
    const v = PICK(r, [2, 5, 10]);
    const emf = B * L * v;
    return {
      stem: `A rod ${L} m long moves at ${v} m/s perpendicular to its length, in a uniform field ${B} T perpendicular to both. Find the motional emf.`,
      ask: "\\varepsilon",
      value: rd(emf, 3),
      unit: "V",
      decimals: 3,
      solution: [`$\\varepsilon = BLv$.`, `$\\varepsilon = ${B}\\times${L}\\times${v} = ${rd(emf, 3)}\\ \\mathrm{V}$.`],
      hint: "All three vectors must be mutually perpendicular for BLv to apply directly.",
      concept: "motional emf",
      flavour: "jee-main",
    };
  },

  ac_impedance_rl: (r) => {
    const R = PICK(r, [30, 40, 60]);
    const XL = PICK(r, [40, 80, 120]);
    const Z = Math.sqrt(R * R + XL * XL);
    return {
      stem: `A series circuit has resistance ${R} Ω and inductive reactance ${XL} Ω at the supply frequency. Find the impedance.`,
      ask: "Z",
      value: rd(Z, 2),
      unit: "Ω",
      decimals: 2,
      solution: [
        `$Z = \\sqrt{R^2 + X_L^2}$.`,
        `$Z = \\sqrt{${R}^2+${XL}^2} = ${rd(Z, 2)}\\ \\Omega$.`,
      ],
      hint: "Reactance adds in quadrature, not directly.",
      concept: "AC impedance",
      flavour: "jee-main",
    };
  },

  lc_resonance: (r) => {
    const L = PICK(r, [1e-3, 10e-3, 0.1]);
    const C = PICK(r, [1e-6, 10e-6, 100e-6]);
    const f = 1 / (2 * Math.PI * Math.sqrt(L * C));
    return {
      stem: `A series LCR circuit has $L = ${L}\\ \\mathrm{H}$ and $C = ${C}\\ \\mathrm{F}$. At what frequency does it resonate? Give the answer in hertz.`,
      ask: "f_0",
      value: rd(f, 2),
      unit: "Hz",
      decimals: 2,
      solution: [
        `Resonance: $X_L = X_C \\Rightarrow \\omega_0 = 1/\\sqrt{LC}$.`,
        `$f_0 = \\dfrac{1}{2\\pi\\sqrt{${L}\\times${C}}} = ${rd(f, 2)}\\ \\mathrm{Hz}$.`,
      ],
      hint: "Don't forget the 2π when converting ω to f.",
      concept: "resonance",
      flavour: "jee-main",
    };
  },

  em_wave_relation: (r) => {
    const B0 = PICK(r, [1e-8, 2e-7, 5e-6]);
    const E0 = C_LIGHT * B0;
    return {
      stem: `An electromagnetic wave in vacuum has magnetic amplitude ${B0.toExponential(0)} T. Find the electric amplitude in V/m.`,
      ask: "E_0",
      value: rd(E0, 2),
      unit: "V/m",
      decimals: 2,
      solution: [
        `For a plane wave in vacuum $E_0 = cB_0$.`,
        `$E_0 = 3\\times10^8\\times${B0.toExponential(0)} = ${E0.toExponential(2)}\\ \\mathrm{V/m}$.`,
      ],
      hint: "E and B are in phase and locked in ratio c.",
      concept: "electromagnetic waves",
      flavour: "jee-main",
    };
  },

  /* ── Optics ── */

  snell_angle: (r) => {
    const n1 = 1;
    const n2 = PICK(r, [1.33, 1.5, 1.6]);
    const th1 = PICK(r, [30, 40, 50, 60]);
    const s = (n1 * Math.sin((th1 * Math.PI) / 180)) / n2;
    const th2 = rd((Math.asin(Math.min(1, s)) * 180) / Math.PI, 2);
    return {
      stem: `Light travelling in air strikes a medium of refractive index ${n2} at ${th1}° to the normal. Find the angle of refraction.`,
      ask: "\\theta_2",
      value: th2,
      unit: "°",
      decimals: 2,
      solution: [
        `Snell's law: $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$.`,
        `$\\sin\\theta_2 = \\dfrac{1\\times\\sin${th1}^\\circ}{${n2}} = ${rd(s, 4)} \\Rightarrow \\theta_2 = ${th2}^\\circ$.`,
      ],
      hint: "Into a denser medium the ray bends towards the normal.",
      concept: "refraction",
      flavour: "board",
    };
  },

  critical_angle: (r) => {
    const n = PICK(r, [1.33, 1.5, 1.6, 2.42]);
    const th = rd((Math.asin(1 / n) * 180) / Math.PI, 2);
    return {
      stem: `Find the critical angle for a medium of refractive index ${n} surrounded by air.`,
      ask: "\\theta_c",
      value: th,
      unit: "°",
      decimals: 2,
      solution: [
        `Total internal reflection starts when the refracted ray grazes the surface: $\\sin\\theta_c = 1/n$.`,
        `$\\theta_c = \\sin^{-1}(1/${n}) = ${th}^\\circ$.`,
      ],
      hint: "Only possible going from denser to rarer.",
      concept: "total internal reflection",
      flavour: "jee-main",
    };
  },

  mirror_image_distance: (r) => {
    const f = PICK(r, [10, 15, 20, 30]);
    // the object never sits exactly at the focus — there the image is at infinity
    const u = -PICK(r, [15, 20, 40, 60, 90].filter((x) => x !== f));
    const v = 1 / (1 / f + 1 / u);
    return {
      stem: `An object is placed ${Math.abs(u)} cm in front of a concave mirror of focal length ${f} cm. Find the image distance (positive = in front).`,
      ask: "v",
      value: rd(v, 2),
      unit: "cm",
      decimals: 2,
      solution: [
        `Mirror formula: $\\dfrac{1}{v}+\\dfrac{1}{u} = \\dfrac{1}{f}$ with $u = ${u}$ cm (Cartesian sign convention).`,
        `$\\dfrac1v = \\dfrac1{${f}} - \\dfrac1{${u}} \\Rightarrow v = ${rd(v, 2)}\\ \\mathrm{cm}$.`,
      ],
      hint: "Keep u negative under the Cartesian convention — consistent signs beat memorised cases.",
      concept: "mirror formula",
      flavour: "board",
    };
  },

  lens_power: (r) => {
    const f = PICK(r, [10, 20, 25, 50, -20, -40]);
    return {
      stem: `A lens has focal length ${Math.abs(f)} cm and is ${f > 0 ? "converging" : "diverging"}. Find its power in dioptres (signed).`,
      ask: "P",
      value: rd(100 / f, 3),
      unit: "D",
      decimals: 3,
      solution: [
        `$P = 1/f$ with f in metres.`,
        `$P = 100/${f} = ${rd(100 / f, 3)}\\ \\mathrm{D}$ (${f > 0 ? "positive for converging" : "negative for diverging"}).`,
      ],
      hint: "Power is inverse focal length in metres — cm must be converted.",
      concept: "lens power",
      flavour: "board",
    };
  },

  ydse_fringe_width: (r) => {
    const lambda = PICK(r, [500, 600, 632]);
    const d = PICK(r, [0.5, 1, 2]);
    const D = PICK(r, [1, 1.5, 2]);
    const beta = (lambda * 1e-9 * D) / (d * 1e-3);
    return {
      stem: `In Young's double-slit experiment the slits are ${d} mm apart and the screen is ${D} m away. Using $\\lambda = ${lambda}$ nm, find the fringe width in millimetres.`,
      ask: "\\beta",
      value: rd(beta * 1000, 3),
      unit: "mm",
      decimals: 3,
      solution: [
        `$\\beta = \\dfrac{\\lambda D}{d}$.`,
        `$\\beta = \\dfrac{${lambda}\\times10^{-9}\\times${D}}{${d}\\times10^{-3}} = ${(beta * 1000).toFixed(3)}\\ \\mathrm{mm}$.`,
      ],
      hint: "Fringes widen with wavelength and screen distance, and narrow with slit separation.",
      concept: "interference",
      flavour: "jee-main",
    };
  },

  diffraction_minimum: (r) => {
    const a = PICK(r, [0.1, 0.2, 0.5]);
    const lambda = PICK(r, [500, 600]);
    const D = PICK(r, [1, 2]);
    const y = (lambda * 1e-9 * D) / (a * 1e-3);
    return {
      stem: `Light of wavelength ${lambda} nm passes through a slit ${a} mm wide onto a screen ${D} m away. Find the distance of the first minimum from the centre, in millimetres.`,
      ask: "y_1",
      value: rd(y * 1000, 3),
      unit: "mm",
      decimals: 3,
      solution: [
        `Single-slit minima: $a\\sin\\theta = m\\lambda$, and $\\sin\\theta \\approx y/D$.`,
        `$y_1 = \\dfrac{\\lambda D}{a} = ${(y * 1000).toFixed(3)}\\ \\mathrm{mm}$.`,
      ],
      hint: "First minimum, not first maximum — maxima sit at half-integer multiples.",
      concept: "single-slit diffraction",
      flavour: "jee-main",
    };
  },

  malus_intensity: (r) => {
    const th = PICK(r, [30, 45, 60, 90]);
    const I0 = PICK(r, [100, 200, 400]);
    const I = I0 * Math.pow(Math.cos((th * Math.PI) / 180), 2);
    return {
      stem: `Unpolarised-free linearly polarised light of intensity ${I0} W/m² passes through an analyser at ${th}° to its polarisation direction. Find the transmitted intensity.`,
      ask: "I",
      value: rd(I, 2),
      unit: "W/m²",
      decimals: 2,
      solution: [
        `Malus's law: $I = I_0\\cos^2\\theta$.`,
        `$I = ${I0}\\cos^2${th}^\\circ = ${rd(I, 2)}\\ \\mathrm{W/m^2}$.`,
      ],
      hint: "At 90° nothing gets through; at 45° exactly half.",
      concept: "polarisation",
      flavour: "jee-main",
    };
  },

  /* ── Modern physics ── */

  photon_energy: (r) => {
    const lambda = PICK(r, [200, 400, 500, 620]);
    const E = (H * C_LIGHT) / (lambda * 1e-9);
    return {
      stem: `Find the energy of a photon of wavelength ${lambda} nm, in electron-volts.`,
      ask: "E",
      value: rd(E / EV, 3),
      unit: "eV",
      decimals: 3,
      solution: [
        `$E = hc/\\lambda$; using $hc = 1240\\ \\mathrm{eV\\,nm}$ is the fastest route.`,
        `$E = \\dfrac{1240}{${lambda}} = ${rd(1240 / lambda, 3)}\\ \\mathrm{eV}$.`,
      ],
      hint: "hc ≈ 1240 eV·nm — memorise this single constant and photon energies take one line.",
      concept: "photon energy",
      flavour: "jee-main",
    };
  },

  photoelectric_stopping: (r) => {
    const phi = PICK(r, [2, 2.3, 3]);
    const lambda = PICK(r, [200, 250, 300, 400]);
    const Eph = 1240 / lambda;
    const Kmax = Eph - phi;
    return {
      stem: `Light of wavelength ${lambda} nm falls on a metal of work function ${phi} eV. Find the stopping potential in volts.`,
      ask: "V_0",
      value: rd(Math.max(0, Kmax), 3),
      unit: "V",
      decimals: 3,
      solution: [
        `Photon energy $= 1240/${lambda} = ${rd(Eph, 3)}\\ \\mathrm{eV}$.`,
        `$K_{max} = ${rd(Eph, 3)} - ${phi} = ${rd(Kmax, 3)}\\ \\mathrm{eV}$, so $V_0 = ${rd(Math.max(0, Kmax), 3)}\\ \\mathrm{V}$.`,
      ],
      hint: "Below the threshold wavelength nothing is emitted at all.",
      concept: "photoelectric effect",
      flavour: "jee-main",
    };
  },

  de_broglie: (r) => {
    const V = PICK(r, [100, 200, 400, 1000]);
    const lambda = 12.27 / Math.sqrt(V);
    return {
      stem: `Find the de Broglie wavelength of an electron accelerated through ${V} V, in ångström (1 Å = 0.1 nm).`,
      ask: "\\lambda",
      value: rd(lambda / 10, 4),
      unit: "Å",
      decimals: 4,
      solution: [
        `Non-relativistically $\\lambda = \\dfrac{h}{\\sqrt{2meV}}$, which for an electron reduces to $\\lambda = \\dfrac{12.27}{\\sqrt{V}}$ Å.`,
        `$\\lambda = \\dfrac{12.27}{\\sqrt{${V}}} = ${rd(lambda / 10, 4)}\\ \\mathrm{\\AA}$.`,
      ],
      hint: "Higher accelerating voltage means shorter wavelength.",
      concept: "matter waves",
      flavour: "jee-main",
    };
  },

  bohr_energy_level: (r) => {
    const n = PICK(r, [2, 3, 4, 5]);
    const E = -13.6 / (n * n);
    return {
      stem: `Using the hydrogen model $E_n = -13.6/n^2$ eV, find the energy of the $n = ${n}$ level.`,
      ask: "E_n",
      value: rd(E, 4),
      unit: "eV",
      decimals: 4,
      solution: [
        `$E_n = -\\dfrac{13.6}{n^2}\\ \\mathrm{eV}$.`,
        `$E_{${n}} = -\\dfrac{13.6}{${n * n}} = ${rd(E, 4)}\\ \\mathrm{eV}$.`,
      ],
      hint: "Energies are negative and crowd together as n grows.",
      concept: "Bohr model",
      flavour: "board",
    };
  },

  hydrogen_photon: (r) => {
    const [n1, n2] = PICK(r, [[1, 2], [1, 3], [2, 4], [2, 5], [1, 4]]);
    const E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
    const lambda = 1240 / E;
    return {
      stem: `In hydrogen, an electron falls from $n = ${n2}$ to $n = ${n1}$. Find the wavelength of the emitted photon in nanometres.`,
      ask: "\\lambda",
      value: rd(lambda, 3),
      unit: "nm",
      decimals: 3,
      solution: [
        `$\\Delta E = 13.6\\left(\\dfrac{1}{${n1}^2}-\\dfrac{1}{${n2}^2}\\right) = ${rd(E, 4)}\\ \\mathrm{eV}$.`,
        `$\\lambda = \\dfrac{1240}{${rd(E, 4)}} = ${rd(lambda, 3)}\\ \\mathrm{nm}$.`,
      ],
      hint: "Lyman series ends on n = 1 (ultraviolet), Balmer on n = 2 (visible).",
      concept: "spectral lines",
      flavour: "jee-main",
    };
  },

  half_life_fraction: (r) => {
    const T = PICK(r, [5, 8, 10, 20]);
    const t = PICK(r, [10, 20, 30, 40]);
    const frac = Math.pow(0.5, t / T);
    return {
      stem: `A radioisotope has half-life ${T} days. What fraction remains after ${t} days? Give a percentage.`,
      ask: "(N/N_0)\\times100",
      value: rd(frac * 100, 3),
      unit: "%",
      decimals: 3,
      solution: [
        `$N/N_0 = (1/2)^{t/T} = (1/2)^{${rd(t / T, 3)}}$.`,
        `$= ${rd(frac * 100, 3)}\\%$ remains.`,
      ],
      hint: "Count how many whole half-lives fit; the rest is fractional decay.",
      concept: "radioactive decay",
      flavour: "board",
    };
  },

  mass_defect_energy: (r) => {
    const A = PICK(r, [4, 7, 12, 56]);
    const defect = PICK(r, [0.0075, 0.005, 0.009]);
    const E = (defect * A * 931.5) / A;
    return {
      stem: `A nuclide of mass number ${A} has a mass defect of ${(defect * A).toFixed(4)} u. Find its total binding energy in MeV. (1 u = 931.5 MeV.)`,
      ask: "BE",
      value: rd(defect * A * 931.5, 3),
      unit: "MeV",
      decimals: 3,
      solution: [
        `Mass defect $\\Delta m = ${(defect * A).toFixed(4)}\\ \\mathrm{u}$.`,
        `$BE = \\Delta m \\times 931.5 = ${rd(defect * A * 931.5, 3)}\\ \\mathrm{MeV}$ (about ${rd(E, 2)} MeV per nucleon).`,
      ],
      hint: "Binding energy total vs per nucleon — read the question carefully.",
      concept: "binding energy",
      flavour: "jee-main",
    };
  },

  band_gap_wavelength: (r) => {
    const Eg = PICK(r, [1.1, 1.4, 1.8, 3.2]);
    const lambda = 1240 / Eg;
    return {
      stem: `A semiconductor has band gap ${Eg} eV. Find the longest wavelength of light it can absorb, in nanometres.`,
      ask: "\\lambda",
      value: rd(lambda, 2),
      unit: "nm",
      decimals: 2,
      solution: [
        `Longest absorbed wavelength corresponds to exactly the band gap: $\\lambda = hc/E_g$.`,
        `$\\lambda = \\dfrac{1240}{${Eg}} = ${rd(lambda, 2)}\\ \\mathrm{nm}$.`,
      ],
      hint: "Longer wavelength = less energy. The gap sets the threshold.",
      concept: "band gap",
      flavour: "jee-main",
    };
  },

  /* ── Advanced topics ── */

  lorentz_factor: (r) => {
    const beta = PICK(r, [0.6, 0.8, 0.9, 0.95]);
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    return {
      stem: `A particle moves at ${beta}c. Find its Lorentz factor.`,
      ask: "\\gamma",
      value: rd(gamma, 4),
      unit: "",
      decimals: 4,
      solution: [
        `$\\gamma = \\dfrac{1}{\\sqrt{1-\\beta^2}}$ with $\\beta = ${beta}$.`,
        `$\\gamma = \\dfrac{1}{\\sqrt{1-${beta * beta}}} = ${rd(gamma, 4)}$.`,
      ],
      hint: "γ → ∞ as β → 1; at everyday speeds it is indistinguishable from 1.",
      concept: "Lorentz factor",
      flavour: "university",
    };
  },

  relativistic_mass_energy: (r) => {
    const m = PICK(r, [1, 2, 4]);
    const total = m * Math.pow(C_LIGHT, 2);
    return {
      stem: `Find the rest energy of ${m} kg of matter, in petajoules (1 PJ = 10¹⁵ J).`,
      ask: "E_0",
      value: rd(total / 1e15, 3),
      unit: "PJ",
      decimals: 3,
      solution: [
        `$E_0 = mc^2$.`,
        `$E_0 = ${m}\\times(3\\times10^8)^2 = ${(total / 1e15).toFixed(3)}\\times10^{15}\\ \\mathrm{J} = ${rd(total / 1e15, 3)}\\ \\mathrm{PJ}$.`,
      ],
      hint: "c² = 9×10¹⁶ J/kg — a kilogram is an enormous amount of energy.",
      concept: "mass–energy equivalence",
      flavour: "university",
    };
  },

  time_dilation_lifetime: (r) => {
    const tau = PICK(r, [2, 4, 10]);
    const beta = PICK(r, [0.6, 0.8, 0.9]);
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const t = gamma * tau;
    return {
      stem: `A particle has proper lifetime ${tau} ns and travels at ${beta}c in the lab. What lifetime does the lab measure, in nanoseconds?`,
      ask: "t",
      value: rd(t, 3),
      unit: "ns",
      decimals: 3,
      solution: [
        `$\\gamma = ${rd(gamma, 4)}$, and lab time $t = \\gamma\\tau$.`,
        `$t = ${rd(gamma, 4)}\\times${tau} = ${rd(t, 3)}\\ \\mathrm{ns}$ — this is why fast muons reach the ground.`,
      ],
      hint: "Moving clocks run slow: the lab time is longer than the proper time.",
      concept: "time dilation",
      flavour: "university",
    };
  },

  partition_two_level: (r) => {
    const dE = PICK(r, [0.01, 0.05, 0.1]);
    const T = PICK(r, [100, 300, 1000]);
    const x = dE / (8.617e-5 * T);
    const ratio = Math.exp(-x);
    return {
      stem: `A two-level system has an energy gap of ${dE} eV. At temperature ${T} K, find the ratio of the population in the upper level to the lower one. ($k_B = 8.617\\times10^{-5}$ eV/K.)`,
      ask: "N_2/N_1",
      value: rd(ratio, 5),
      unit: "",
      decimals: 5,
      solution: [
        `Boltzmann factor: $\\dfrac{N_2}{N_1} = e^{-\\Delta E/k_BT}$.`,
        `$\\Delta E/k_BT = \\dfrac{${dE}}{8.617\\times10^{-5}\\times${T}} = ${rd(x, 4)}$, so the ratio is $${(ratio).toExponential(3)}$.`,
      ],
      hint: "If the gap is much larger than kT the excited level is almost empty.",
      concept: "Boltzmann distribution",
      flavour: "university",
    };
  },

  quality_factor: (r) => {
    const f0 = PICK(r, [50, 100, 1000]);
    const bw = PICK(r, [5, 10, 25]);
    return {
      stem: `A damped oscillator resonates at ${f0} Hz with a −3 dB bandwidth of ${bw} Hz. Find its quality factor.`,
      ask: "Q",
      value: rd(f0 / bw, 2),
      unit: "",
      decimals: 2,
      solution: [`$Q = \\dfrac{f_0}{\\Delta f}$.`, `$Q = \\dfrac{${f0}}{${bw}} = ${rd(f0 / bw, 2)}$.`],
      hint: "High Q means a sharp, slow-decaying resonance.",
      concept: "resonance quality factor",
      flavour: "university",
    };
  },

  rlc_damping: (r) => {
    const R = PICK(r, [10, 20, 50]);
    const L = PICK(r, [0.1, 0.5, 1]);
    const alpha = R / (2 * L);
    return {
      stem: `A series RLC circuit has R = ${R} Ω and L = ${L} H. Find the damping constant α (neper/s).`,
      ask: "\\alpha",
      value: rd(alpha, 3),
      unit: "s⁻¹",
      decimals: 3,
      solution: [
        `For a series RLC circuit $\\alpha = \\dfrac{R}{2L}$.`,
        `$\\alpha = \\dfrac{${R}}{2(${L})} = ${rd(alpha, 3)}\\ \\mathrm{s^{-1}}$.`,
      ],
      hint: "Compare α with ω₀ to decide under-, critical or over-damping.",
      concept: "damped oscillations",
      flavour: "university",
    };
  },

  reduced_mass: (r) => {
    const m1 = PICK(r, [1, 2, 3]);
    const m2 = PICK(r, [2, 4, 6]);
    const mu = (m1 * m2) / (m1 + m2);
    return {
      stem: `Two bodies of masses ${m1} u and ${m2} u interact through a central force. Find their reduced mass in u.`,
      ask: "\\mu",
      value: rd(mu, 4),
      unit: "u",
      decimals: 4,
      solution: [
        `$\\mu = \\dfrac{m_1m_2}{m_1+m_2}$.`,
        `$\\mu = \\dfrac{${m1}\\times${m2}}{${m1}+${m2}} = ${rd(mu, 4)}\\ \\mathrm{u}$.`,
      ],
      hint: "Two-body problems reduce to one body of mass μ orbiting a fixed centre.",
      concept: "reduced mass",
      flavour: "nsep",
    };
  },

  virial_estimate: (r) => {
    const n = PICK(r, [1, 2, 3]);
    const k = PICK(r, [2, 5, 10]);
    const T = (2 * k) / (n + 2);
    return {
      stem: `A potential $V(r) = kr^{${n}}$ binds a particle in a circular orbit. Using the virial relation $2\\langle T\\rangle = n\\langle V\\rangle$, find $\\langle T\\rangle/k$ when the orbit has $\\langle V\\rangle = ${k}$ J.`,
      ask: "\\langle T\\rangle",
      value: rd(T, 3),
      unit: "J",
      decimals: 3,
      solution: [
        `The virial theorem gives $\\langle T\\rangle = \\dfrac{n}{2}\\langle V\\rangle$.`,
        `$\\langle T\\rangle = \\dfrac{${n}}{2}\\times${k} = ${rd(T, 3)}\\ \\mathrm{J}$.`,
      ],
      hint: "For gravity (n = −1) this gives ⟨T⟩ = −E, the familiar result.",
      concept: "virial theorem",
      flavour: "inpho",
    };
  },

  lagrangian_energy: (r) => {
    const m = PICK(r, [0.5, 1, 2]);
    const v = PICK(r, [2, 3, 4]);
    const L = 0.5 * m * v * v;
    return {
      stem: `A free particle of mass ${m} kg moves at ${v} m/s. Evaluate its Lagrangian $L = T - V$ (with $V = 0$).`,
      ask: "L",
      value: rd(L, 3),
      unit: "J",
      decimals: 3,
      solution: [
        `For a free particle $L = T = \\tfrac12mv^2$.`,
        `$L = \\tfrac12(${m})(${v})^2 = ${rd(L, 3)}\\ \\mathrm{J}$.`,
      ],
      hint: "L is not the energy — it is T − V, and it is not conserved in general.",
      concept: "Lagrangian",
      flavour: "university",
    };
  },

  conjugate_momentum: (r) => {
    const m = PICK(r, [1, 2, 3]);
    const v = PICK(r, [2, 4, 5]);
    return {
      stem: `A particle has $L = \\tfrac12m\\dot x^2$ with $m = ${m}$ kg. It moves with $\\dot x = ${v}$ m/s. Find the conjugate momentum $p = \\partial L/\\partial\\dot x$.`,
      ask: "p",
      value: m * v,
      unit: "kg·m/s",
      decimals: 2,
      solution: [
        `$p = \\dfrac{\\partial L}{\\partial \\dot x} = m\\dot x$.`,
        `$p = ${m}\\times${v} = ${m * v}\\ \\mathrm{kg\\,m/s}$.`,
      ],
      hint: "For a free particle the conjugate momentum is just mv.",
      concept: "canonical momentum",
      flavour: "university",
    };
  },

  tensor_inertia_diagonal: (r) => {
    const M = PICK(r, [2, 3, 5]);
    const a = PICK(r, [0.2, 0.5, 1]);
    const b = PICK(r, [0.3, 0.6, 1.2]);
    const Izz = (M * (a * a + b * b)) / 12;
    return {
      stem: `A uniform rectangular plate of mass ${M} kg and sides ${a} m × ${b} m rotates about an axis through its centre perpendicular to the plate. Find $I_{zz}$.`,
      ask: "I_{zz}",
      value: rd(Izz, 4),
      unit: "kg·m²",
      decimals: 4,
      solution: [
        `$I_{zz} = \\dfrac{M(a^2+b^2)}{12}$ for a rectangular lamina about its central perpendicular.`,
        `$I_{zz} = \\dfrac{${M}(${a}^2+${b}^2)}{12} = ${rd(Izz, 4)}\\ \\mathrm{kg\\,m^2}$.`,
      ],
      hint: "Perpendicular-axis theorem: I_zz = I_xx + I_yy for a lamina.",
      concept: "inertia tensor",
      flavour: "university",
    };
  },

  gm_resonance: (r) => {
    const L = PICK(r, [0.1, 1, 10]);
    const C = PICK(r, [1e-9, 100e-9]);
    const w = 1 / Math.sqrt(L * C);
    return {
      stem: `An LC tank has $L = ${L}$ H and $C = ${C}$ F. Find its resonant angular frequency.`,
      ask: "\\omega_0",
      value: rd(w, 2),
      unit: "rad/s",
      decimals: 2,
      solution: [
        `$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$.`,
        `$\\omega_0 = \\dfrac{1}{\\sqrt{${L}\\times${C}}} = ${w.toExponential(3)}\\ \\mathrm{rad/s}$.`,
      ],
      hint: "Angular frequency, not hertz — no 2π here.",
      concept: "resonance",
      flavour: "jee-main",
    };
  },

  exponential_fit: (r) => {
    const a = PICK(r, [2, 3, 5]);
    const b = PICK(r, [0.5, 1, 2]);
    const x = PICK(r, [1, 2, 3]);
    return {
      stem: `A data set fits $y = ${a}\\,e^{${b}x}$. Evaluate $y$ at $x = ${x}$, to three decimals.`,
      ask: "y",
      value: rd(a * Math.exp(b * x), 3),
      unit: "",
      decimals: 3,
      solution: [
        `Substitute directly: $y = ${a}\\,e^{${b}\\times${x}} = ${a}\\,e^{${rd(b * x, 3)}}$.`,
        `$y = ${rd(a * Math.exp(b * x), 3)}$.`,
      ],
      hint: "The exponent must be dimensionless — check units before fitting.",
      concept: "exponential fitting",
      flavour: "university",
    };
  },

  least_squares_slope: (r) => {
    const n = 5;
    const slope = PICK(r, [1.5, 2, 3.5]);
    const xs = [1, 2, 3, 4, 5];
    const ys = xs.map((x) => rd(slope * x + 0.5, 2));
    const xbar = 3;
    const ybar = rd(ys.reduce((s, y) => s + y, 0) / n, 3);
    const num = xs.reduce((s, x, i) => s + (x - xbar) * (ys[i] - ybar), 0);
    const den = xs.reduce((s, x) => s + (x - xbar) * (x - xbar), 0);
    return {
      stem: `A calibration gives pairs $(1, ${ys[0]}), (2, ${ys[1]}), (3, ${ys[2]}), (4, ${ys[3]}), (5, ${ys[4]}). Find the least-squares slope.`,
      ask: "m",
      value: rd(num / den, 4),
      unit: "",
      decimals: 4,
      solution: [
        `$\\bar x = 3$, $\\bar y = ${ybar}$.`,
        `$m = \\dfrac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2} = \\dfrac{${rd(num, 3)}}{${den}} = ${rd(num / den, 4)}$.`,
      ],
      hint: "Use deviations from the means, not the raw products.",
      concept: "least squares",
      flavour: "nsep",
    };
  },
};
