/* Parametric generators for chapters the first pass left without any.
   Every numeric answer is computed here, so no answer key can drift. */

import type { RawProblem } from "./generators";

export const G_EXTRA = 9.8;

const r2 = (n: number) => Math.round(n * 100) / 100;

type Gen = (r: (min: number, max: number) => number) => RawProblem;

export const GENERATORS_EXTRA: Record<string, Gen> = {
  /* ── Mathematics ── */
  trig_resultant: (r) => {
    const a = Math.round(r(3, 20));
    const b = Math.round(r(3, 20));
    const th = [30, 45, 60, 90, 120][Math.floor(r(0, 4.99))];
    const val = r2(Math.sqrt(a * a + b * b + 2 * a * b * Math.cos((th * Math.PI) / 180)));
    return {
      stem: `Two vectors of magnitudes $${a}$ and $${b}$ act at $${th}^\\circ$ to each other. Find the magnitude of the resultant.`,
      ask: "|R|",
      value: val,
      unit: "units",
      decimals: 2,
      solution: [
        `$R = \\sqrt{a^2+b^2+2ab\\cos\\theta}$.`,
        `$R = \\sqrt{${a}^2+${b}^2+2(${a})(${b})\\cos ${th}^\\circ}$.`,
        `$R = ${val}$ units.`,
      ],
      hint: "Use the parallelogram law with the angle between the vectors, not the angle each makes with the axis.",
      concept: "vector addition",
    };
  },
  trig_max_sin: (r) => {
    const a = Math.round(r(2, 9));
    const b = Math.round(r(2, 9));
    const val = r2(Math.sqrt(a * a + b * b));
    return {
      stem: `Find the maximum value of $f(\\theta) = ${a}\\sin\\theta + ${b}\\cos\\theta$.`,
      ask: "f_{max}",
      value: val,
      unit: "",
      decimals: 2,
      solution: [
        `Write $f = R\\sin(\\theta+\\phi)$ with $R = \\sqrt{${a}^2+${b}^2}$.`,
        `$R = ${val}$, and the maximum of a sine is 1.`,
        `So $f_{max} = ${val}$.`,
      ],
      hint: "Combine the terms into a single sinusoid; the amplitude is the root of the sum of squares.",
      concept: "phasor amplitude",
    };
  },
  coord_line_distance: (r) => {
    const a = Math.round(r(1, 6));
    const b = Math.round(r(1, 6));
    const c = Math.round(r(2, 30));
    const val = r2(c / Math.sqrt(a * a + b * b));
    return {
      stem: `Find the perpendicular distance from the origin to the line $${a}x + ${b}y = ${c}$.`,
      ask: "d",
      value: val,
      unit: "units",
      decimals: 2,
      solution: [
        `$d = \\dfrac{|ax_0+by_0-c|}{\\sqrt{a^2+b^2}}$ with $(x_0,y_0)=(0,0)$.`,
        `$d = \\dfrac{${c}}{\\sqrt{${a}^2+${b}^2}}$.`,
        `$d = ${val}$.`,
      ],
      hint: "Put the line in the form ax + by + c = 0 and use the standard distance formula.",
      concept: "distance from a line",
    };
  },
  coord_slope_perp: (r) => {
    const m = Math.round(r(1, 9));
    const c = Math.round(r(2, 40));
    const val = r2(-1 / m);
    return {
      stem: `Find the slope of the line perpendicular to $y = ${m}x + ${c}$.`,
      ask: "m_{perp}",
      value: val,
      unit: "",
      decimals: 3,
      solution: [`Product of perpendicular slopes is $-1$.`, `$m_\\perp = -1/${m} = ${val}$.`],
      hint: "Perpendicular slopes multiply to −1 — not to +1.",
      concept: "perpendicular lines",
    };
  },
  calc_derivative_velocity: (r) => {
    const k = Math.round(r(2, 9));
    const p = Math.round(r(2, 4));
    const t = Math.round(r(1, 5));
    const val = r2(k * p * Math.pow(t, p - 1));
    return {
      stem: `A particle's position is $x = ${k}t^{${p}}$ (SI). Find its velocity at $t = ${t}$ s.`,
      ask: "v",
      value: val,
      unit: "m/s",
      decimals: 2,
      solution: [
        `$v = dx/dt = ${k * p}t^{${p - 1}}$.`,
        `At $t = ${t}$: $v = ${k * p}\\times${t}^{${p - 1}} = ${val}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Differentiate once; do not substitute t before differentiating.",
      concept: "derivative as velocity",
    };
  },
  calc_work_variable: (r) => {
    const k = Math.round(r(1, 8));
    const n = Math.round(r(2, 3));
    const a = Math.round(r(1, 5));
    const val = r2((k * Math.pow(a, n + 1)) / (n + 1));
    return {
      stem: `A force $F = ${k}x^{${n}}$ (SI) acts from $x = 0$ to $x = ${a}$ m. Find the work done.`,
      ask: "W",
      value: val,
      unit: "J",
      decimals: 2,
      solution: [
        `$W = \\int_0^{${a}} ${k}x^{${n}}\\,dx$.`,
        `$W = \\dfrac{${k}\\,x^{${n + 1}}}{${n + 1}}\\Big|_0^{${a}}$.`,
        `$W = ${val}\\ \\mathrm{J}$.`,
      ],
      hint: "Work for a variable force is the integral, not F × d.",
      concept: "variable-force work",
    };
  },
  calc_integral_area: (r) => {
    const k = Math.round(r(2, 9));
    return {
      stem: `Evaluate $\\displaystyle\\int_0^{\\pi} ${k}\\sin x\\,dx$.`,
      ask: "I",
      value: 2 * k,
      unit: "",
      decimals: 0,
      solution: [`$\\int_0^{\\pi}\\sin x\\,dx = 2$.`, `So the integral is $${k}\\times2 = ${2 * k}$.`],
      hint: "The area under one hump of sine is 2 — a useful thing to have memorised.",
      concept: "definite integral",
    };
  },
  graph_slope_value: (r) => {
    const v1 = Math.round(r(2, 10));
    const v2 = Math.round(r(12, 30));
    const t1 = Math.round(r(0, 3));
    const t2 = Math.round(r(4, 12));
    const val = r2((v2 - v1) / (t2 - t1));
    return {
      stem: `On a $v$–$t$ graph the velocity is $${v1}\\ \\mathrm{m/s}$ at $t = ${t1}$ s and $${v2}\\ \\mathrm{m/s}$ at $t = ${t2}$ s, with a straight line between. Find the acceleration.`,
      ask: "a",
      value: val,
      unit: "m/s²",
      decimals: 2,
      solution: [
        `Slope of a $v$–$t$ graph is acceleration: $a = \\dfrac{${v2}-${v1}}{${t2}-${t1}}$.`,
        `$a = ${val}\\ \\mathrm{m/s^2}$.`,
      ],
      hint: "Slope, not area. Area would give displacement.",
      concept: "graph slope",
    };
  },
  graph_log_slope: (r) => {
    const n = Math.round(r(2, 4));
    return {
      stem: `A log–log plot of $y$ against $x$ is a straight line of slope $${n}$. Write the relation between $y$ and $x$, and state the exponent.`,
      ask: "exponent",
      value: n,
      unit: "",
      decimals: 0,
      solution: [
        `$\\log y = ${n}\\log x + c$.`,
        `Therefore $y = A x^{${n}}$ — the exponent is the slope.`,
      ],
      hint: "A straight log–log line always means a power law, and the slope is the power.",
      concept: "power-law fitting",
    };
  },
  sci_order_of_magnitude: (r) => {
    const mant = r2(r(1.05, 9.9));
    const exp = Math.round(r(-31, 26));
    const om = mant >= Math.sqrt(10) ? exp + 1 : exp;
    return {
      stem: `Express the order of magnitude of $${mant}\\times10^{${exp}}$.`,
      ask: "O",
      value: om,
      unit: "power of 10",
      decimals: 0,
      solution: [
        `Compare $${mant}$ with $\\sqrt{10}\\approx3.16$.`,
        `${mant >= Math.sqrt(10) ? "It is larger, so round up" : "It is smaller, so round down"}.`,
        `Order of magnitude $= 10^{${om}}$.`,
      ],
      hint: "The threshold is 3.16, not 5.",
      concept: "order of magnitude",
    };
  },
  sci_percentage_change: (r) => {
    const a = Math.round(r(10, 90));
    const b = Math.round(r(10, 90));
    const val = r2(((b - a) / a) * 100);
    return {
      stem: `A quantity changes from $${a}$ to $${b}$. Find the percentage change.`,
      ask: "\\%\\Delta",
      value: val,
      unit: "%",
      decimals: 2,
      solution: [`\\%\\Delta = \\dfrac{${b}-${a}}{${a}}\\times100 = ${val}\\%$.`],
      hint: "Always divide by the original value, never the average.",
      concept: "percentage change",
    };
  },
  ode_terminal_velocity: (r) => {
    const m = Math.round(r(1, 10));
    const k = Math.round(r(2, 20));
    const val = r2((m * G_EXTRA) / k);
    return {
      stem: `A body of mass $${m}$ kg falls under gravity with drag $f = kv$, where $k = ${k}\\ \\mathrm{kg/s}$. Find its terminal speed.`,
      ask: "v_t",
      value: val,
      unit: "m/s",
      decimals: 2,
      solution: [
        `At terminal speed the net force is zero: $mg = kv_t$.`,
        `$v_t = \\dfrac{${m}\\times9.8}{${k}} = ${val}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Terminal speed means zero acceleration, not zero velocity.",
      concept: "terminal velocity",
    };
  },
  ode_damped_frequency: (r) => {
    const w0 = r2(r(4, 12));
    const g = r2(r(0.5, 2));
    const val = r2(Math.sqrt(w0 * w0 - g * g));
    return {
      stem: `A damped oscillator has $\\omega_0 = ${w0}\\ \\mathrm{rad/s}$ and damping coefficient $\\gamma = ${g}\\ \\mathrm{s^{-1}}$. Find its damped angular frequency.`,
      ask: "\\omega_d",
      value: val,
      unit: "rad/s",
      decimals: 2,
      solution: [
        `$\\omega_d = \\sqrt{\\omega_0^2-\\gamma^2}$.`,
        `$\\omega_d = \\sqrt{${w0}^2-${g}^2} = ${val}\\ \\mathrm{rad/s}$.`,
      ],
      hint: "Damping lowers the frequency; it never raises it.",
      concept: "damped oscillation",
    };
  },

  /* ── Mechanics ── */
  friction_max_static: (r) => {
    const m = Math.round(r(1, 20));
    const mu = r2(r(0.1, 0.7));
    const val = r2(mu * m * G_EXTRA);
    return {
      stem: `A block of mass $${m}$ kg rests on a surface with $\\mu_s = ${mu}$. Find the maximum static friction force.`,
      ask: "f_{max}",
      value: val,
      unit: "N",
      decimals: 2,
      solution: [
        `$f_{max} = \\mu_s N = \\mu_s mg$ on a horizontal surface.`,
        `$f_{max} = ${mu}\\times${m}\\times9.8 = ${val}\\ \\mathrm{N}$.`,
      ],
      hint: "Static friction can be anything up to μN — only the limit is fixed.",
      concept: "static friction",
    };
  },
  rotation_torque_alpha: (r) => {
    const tau = Math.round(r(4, 40));
    const I = r2(r(0.5, 6));
    const val = r2(tau / I);
    return {
      stem: `A torque of $${tau}\\ \\mathrm{N\\,m}$ acts on a body of moment of inertia $${I}\\ \\mathrm{kg\\,m^2}$. Find the angular acceleration.`,
      ask: "\\alpha",
      value: val,
      unit: "rad/s²",
      decimals: 2,
      solution: [`$\\tau = I\\alpha \\Rightarrow \\alpha = ${tau}/${I} = ${val}\\ \\mathrm{rad/s^2}$.`],
      hint: "This is the rotational twin of F = ma; no factor of ½ anywhere.",
      concept: "rotational dynamics",
    };
  },
  rotation_rolling_energy: (r) => {
    const m = Math.round(r(1, 10));
    const v = Math.round(r(2, 12));
    const val = r2(0.7 * m * v * v);
    return {
      stem: `A solid sphere of mass $${m}$ kg rolls without slipping at $${v}\\ \\mathrm{m/s}$. Find its total kinetic energy.`,
      ask: "K",
      value: val,
      unit: "J",
      decimals: 2,
      solution: [
        `$K = \\tfrac12 mv^2 + \\tfrac12 I\\omega^2$ with $I = \\tfrac25 mR^2$ and $\\omega = v/R$.`,
        `$K = \\tfrac12 mv^2(1+\\tfrac25) = 0.7mv^2$.`,
        `$K = 0.7\\times${m}\\times${v}^2 = ${val}\\ \\mathrm{J}$.`,
      ],
      hint: "Rolling energy is translation plus rotation, and the two are tied by v = ωR.",
      concept: "rolling energy",
    };
  },
  gravitation_escape: (r) => {
    const M = r2(r(1, 9));
    const R = r2(r(2, 9));
    const val = r2(Math.sqrt((2 * 6.674e-11 * M * 1e24) / (R * 1e6)));
    return {
      stem: `Find the escape speed from a body of mass $${M}\\times10^{24}$ kg and radius $${R}\\times10^{6}$ m.`,
      ask: "v_e",
      value: r2(val / 1000),
      unit: "km/s",
      decimals: 2,
      solution: [
        `$v_e = \\sqrt{2GM/R}$.`,
        `$v_e = \\sqrt{\\dfrac{2\\times6.674\\times10^{-11}\\times${M}\\times10^{24}}{${R}\\times10^{6}}}$.`,
        `$v_e = ${r2(val / 1000)}\\ \\mathrm{km/s}$.`,
      ],
      hint: "Escape speed is √2 times the circular orbital speed at the surface.",
      concept: "escape velocity",
    };
  },
  gravitation_orbital_period: (r) => {
    const M = r2(r(1, 9));
    const rR = r2(r(2, 9));
    const T = 2 * Math.PI * Math.sqrt(Math.pow(rR * 1e6, 3) / (6.674e-11 * M * 1e24));
    return {
      stem: `A satellite orbits at radius $${rR}\\times10^{6}$ m around a body of mass $${M}\\times10^{24}$ kg. Find its orbital period in hours.`,
      ask: "T",
      value: r2(T / 3600),
      unit: "h",
      decimals: 2,
      solution: [
        `$T = 2\\pi\\sqrt{r^3/GM}$.`,
        `$T = 2\\pi\\sqrt{\\dfrac{(${rR}\\times10^6)^3}{6.674\\times10^{-11}\\times${M}\\times10^{24}}}$.`,
        `$T = ${r2(T / 3600)}\\ \\mathrm{h}$.`,
      ],
      hint: "Kepler's third law uses the orbital radius, not the altitude above the surface.",
      concept: "orbital period",
    };
  },
  shm_period_spring: (r) => {
    const m = r2(r(0.1, 5));
    const k = Math.round(r(10, 400));
    const val = r2(2 * Math.PI * Math.sqrt(m / k));
    return {
      stem: `Find the period of a mass $${m}$ kg on a spring of stiffness $${k}\\ \\mathrm{N/m}$.`,
      ask: "T",
      value: val,
      unit: "s",
      decimals: 3,
      solution: [`$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{${m}/${k}} = ${val}\\ \\mathrm{s}$.`],
      hint: "The period is independent of amplitude — that is the definition of SHM.",
      concept: "spring period",
    };
  },
  shm_energy_fraction: (r) => {
    const A = Math.round(r(4, 20));
    const x = Math.round(r(1, A - 1));
    const val = r2((x / A) * (x / A) * 100);
    return {
      stem: `An oscillator has amplitude $${A}$ cm. What percentage of its total energy is potential energy at displacement $${x}$ cm?`,
      ask: "\\%U",
      value: val,
      unit: "%",
      decimals: 2,
      solution: [
        `$U/E = x^2/A^2 = ${x}^2/${A}^2$.`,
        `$= ${val}\\%$.`,
      ],
      hint: "Energy fractions go as the square of the amplitude ratio.",
      concept: "SHM energy",
    };
  },
  waves_wave_speed: (r) => {
    const f = Math.round(r(20, 800));
    const lam = r2(r(0.1, 3));
    const val = r2(f * lam);
    return {
      stem: `A wave has frequency $${f}$ Hz and wavelength $${lam}$ m. Find its speed.`,
      ask: "v",
      value: val,
      unit: "m/s",
      decimals: 2,
      solution: [`$v = f\\lambda = ${f}\\times${lam} = ${val}\\ \\mathrm{m/s}$.`],
      hint: "Frequency is set by the source; wavelength adjusts when the medium changes.",
      concept: "wave speed",
    };
  },
  waves_string_harmonic: (r) => {
    const L = r2(r(0.3, 2));
    const T = Math.round(r(10, 200));
    // RNG rounds to 3 decimals — draw in gram/metre and scale, or mu rounds to zero
    const mu = Math.round(r(1, 50)) / 1000;
    const f1 = Math.sqrt(T / mu) / (2 * L);
    const n = Math.round(r(2, 5));
    return {
      stem: `A string of length $${L}$ m and linear density $${mu}\\ \\mathrm{kg/m}$ is under tension $${T}$ N. Find the frequency of its ${n}th harmonic.`,
      ask: "f_n",
      value: r2(n * f1),
      unit: "Hz",
      decimals: 2,
      solution: [
        `$v = \\sqrt{T/\\mu} = ${r2(Math.sqrt(T / mu))}\\ \\mathrm{m/s}$.`,
        `$f_1 = v/2L = ${r2(f1)}\\ \\mathrm{Hz}$.`,
        `$f_{${n}} = ${n}f_1 = ${r2(n * f1)}\\ \\mathrm{Hz}$.`,
      ],
      hint: "Both ends fixed means nodes at each end, so L = nλ/2.",
      concept: "standing waves",
    };
  },
  elasticity_young: (r) => {
    const F = Math.round(r(50, 2000));
    const L = r2(r(0.5, 3));
    const A = r2(r(1, 20)) * 1e-6;
    const dL = r2(r(0.1, 3)) * 1e-3;
    const val = r2((F * L) / (A * dL) / 1e9);
    return {
      stem: `A wire of length $${L}$ m and cross-section $${r2(A * 1e6)}\\ \\mathrm{mm^2}$ stretches by $${r2(dL * 1e3)}$ mm under a load of $${F}$ N. Find Young's modulus in GPa.`,
      ask: "Y",
      value: val,
      unit: "GPa",
      decimals: 2,
      solution: [
        `$Y = \\dfrac{FL}{A\\,\\Delta L}$.`,
        `$Y = \\dfrac{${F}\\times${L}}{${A.toExponential(2)}\\times${dL.toExponential(2)}}$.`,
        `$Y = ${val}\\ \\mathrm{GPa}$.`,
      ],
      hint: "Convert mm² to m² and mm to m before dividing — this is where most marks are lost.",
      concept: "Young's modulus",
    };
  },
  lagrangian_effective_omega: (r) => {
    const w = r2(r(0.5, 4));
    const m = Math.round(r(0.1, 2) * 10) / 10;
    const val = r2(m * w * w);
    return {
      stem: `A bead of mass $${m}$ kg sits at the end of a rotating rod ($\\omega = ${w}\\ \\mathrm{rad/s}$) at radius $r$. Write the effective outward force per unit radius.`,
      ask: "m\\omega^2",
      value: val,
      unit: "N/m",
      decimals: 2,
      solution: [
        `The effective potential is $-\\tfrac12 m\\omega^2 r^2$.`,
        `Its negative gradient is $m\\omega^2 r$, so the force per unit radius is $m\\omega^2 = ${val}\\ \\mathrm{N/m}$.`,
      ],
      hint: "Differentiate the effective potential; the fictitious force appears automatically.",
      concept: "effective potential",
    };
  },

  /* ── Thermal ── */
  thermo_work_isobaric: (r) => {
    const P = Math.round(r(1, 10)) * 1e5;
    const V1 = r2(r(0.01, 0.1));
    const V2 = r2(V1 + r(0.01, 0.2));
    const val = r2(P * (V2 - V1) / 1000);
    return {
      stem: `A gas expands from $${V1}\\ \\mathrm{m^3}$ to $${V2}\\ \\mathrm{m^3}$ at a constant $${r2(P / 1e5)}\\times10^{5}$ Pa. Find the work done in kJ.`,
      ask: "W",
      value: val,
      unit: "kJ",
      decimals: 2,
      solution: [
        `Isobaric work is $W = P\\Delta V$.`,
        `$W = ${P.toExponential(2)}\\times(${V2}-${V1}) = ${r2(P * (V2 - V1))}\\ \\mathrm{J} = ${val}\\ \\mathrm{kJ}$.`,
      ],
      hint: "At constant pressure the integral collapses to P times the volume change.",
      concept: "isobaric work",
    };
  },
  thermo_carnot: (r) => {
    const Th = Math.round(r(350, 800));
    const Tc = Math.round(r(250, Th - 30));
    const val = r2((1 - Tc / Th) * 100);
    return {
      stem: `A Carnot engine operates between $${Th}$ K and $${Tc}$ K. Find its efficiency in percent.`,
      ask: "\\eta",
      value: val,
      unit: "%",
      decimals: 2,
      solution: [`$\\eta = 1 - T_c/T_h = 1 - ${Tc}/${Th} = ${val}\\%$.`],
      hint: "Carnot efficiency depends only on the two absolute temperatures.",
      concept: "Carnot efficiency",
    };
  },
  atd_entropy_isothermal: (r) => {
    const n = r2(r(0.5, 4));
    const ratio = r2(r(2, 8));
    const val = r2(n * 8.314 * Math.log(ratio));
    return {
      stem: `$${n}$ mol of ideal gas undergoes an isothermal expansion to $${ratio}$ times its volume. Find the entropy change of the gas.`,
      ask: "\\Delta S",
      value: val,
      unit: "J/K",
      decimals: 2,
      solution: [
        `$\\Delta S = nR\\ln(V_2/V_1)$.`,
        `$\\Delta S = ${n}\\times8.314\\times\\ln${ratio} = ${val}\\ \\mathrm{J/K}$.`,
      ],
      hint: "Temperature is constant, so only the volume term of ΔS contributes.",
      concept: "entropy change",
    };
  },

  /* ── Electricity ── */
  electrostatics_uniform_sheet: (r) => {
    const sigma = r2(r(1, 20)) * 1e-6;
    const val = r2(sigma / (2 * 8.854e-12) / 1000);
    return {
      stem: `Find the electric field just outside an infinite uniformly charged sheet with $\\sigma = ${r2(sigma * 1e6)}\\ \\mu\\mathrm{C/m^2}$.`,
      ask: "E",
      value: val,
      unit: "kN/C",
      decimals: 2,
      solution: [
        `$E = \\sigma/2\\varepsilon_0$ for a thin sheet.`,
        `$E = \\dfrac{${sigma.toExponential(2)}}{2\\times8.854\\times10^{-12}} = ${val}\\ \\mathrm{kN/C}$.`,
      ],
      hint: "A thin sheet has two faces of flux, so the factor of 2 survives — unlike a conductor surface.",
      concept: "field of a sheet",
    };
  },
  capacitance_energy: (r) => {
    const C = r2(r(1, 50)) * 1e-6;
    const V = Math.round(r(5, 240));
    const val = r2(0.5 * C * V * V * 1000);
    return {
      stem: `A capacitor of $${r2(C * 1e6)}\\ \\mu\\mathrm{F}$ is charged to $${V}$ V. Find the stored energy in mJ.`,
      ask: "U",
      value: val,
      unit: "mJ",
      decimals: 2,
      solution: [
        `$U = \\tfrac12 CV^2$.`,
        `$U = 0.5\\times${C.toExponential(2)}\\times${V}^2 = ${val}\\ \\mathrm{mJ}$.`,
      ],
      hint: "The ½ is not decoration: the voltage rises from 0 to V as charge accumulates.",
      concept: "capacitor energy",
    };
  },
  capacitance_series: (r) => {
    const C1 = Math.round(r(1, 20));
    const C2 = Math.round(r(1, 20));
    const val = r2((C1 * C2) / (C1 + C2));
    return {
      stem: `Two capacitors of $${C1}\\ \\mu\\mathrm{F}$ and $${C2}\\ \\mu\\mathrm{F}$ are in series. Find the equivalent capacitance.`,
      ask: "C_{eq}",
      value: val,
      unit: "µF",
      decimals: 2,
      solution: [
        `In series, $\\dfrac{1}{C_{eq}} = \\dfrac{1}{${C1}}+\\dfrac{1}{${C2}}$.`,
        `$C_{eq} = \\dfrac{${C1}\\times${C2}}{${C1}+${C2}} = ${val}\\ \\mu\\mathrm{F}$.`,
      ],
      hint: "Series capacitance is smaller than either one — the opposite of resistors.",
      concept: "series capacitance",
    };
  },
  networks_current_divider: (r) => {
    const I = r2(r(0.5, 6));
    const R1 = Math.round(r(2, 20));
    const R2 = Math.round(r(2, 20));
    const val = r2((I * R2) / (R1 + R2));
    return {
      stem: `A current of $${I}$ A splits between parallel resistors $${R1}\\ \\Omega$ and $${R2}\\ \\Omega$. Find the current through the $${R1}\\ \\Omega$ resistor.`,
      ask: "I_1",
      value: val,
      unit: "A",
      decimals: 3,
      solution: [
        `Current divides in inverse proportion to resistance: $I_1 = I\\dfrac{R_2}{R_1+R_2}$.`,
        `$I_1 = ${I}\\times\\dfrac{${R2}}{${R1}+${R2}} = ${val}\\ \\mathrm{A}$.`,
      ],
      hint: "The larger current flows through the smaller resistance — check your answer against that.",
      concept: "current divider",
    };
  },
  emi_motional_emf: (r) => {
    const B = r2(r(0.1, 2));
    const L = r2(r(0.2, 2));
    const v = Math.round(r(1, 20));
    const val = r2(B * L * v);
    return {
      stem: `A rod of length $${L}$ m moves at $${v}\\ \\mathrm{m/s}$ perpendicular to a field of $${B}$ T. Find the induced emf.`,
      ask: "\\varepsilon",
      value: val,
      unit: "V",
      decimals: 2,
      solution: [
        `$\\varepsilon = Blv$ for mutually perpendicular $B$, $l$ and $v$.`,
        `$\\varepsilon = ${B}\\times${L}\\times${v} = ${val}\\ \\mathrm{V}$.`,
      ],
      hint: "All three vectors must be mutually perpendicular; otherwise insert the angle.",
      concept: "motional emf",
    };
  },

  /* ── Optics & modern ── */
  diffraction_slit_width: (r) => {
    const lam = Math.round(r(400, 700));
    const a = r2(r(0.5, 5)) * 1e-3;
    const deg = (Math.asin((lam * 1e-9) / a) * 180) / Math.PI;
    return {
      stem: `Light of $${lam}$ nm passes through a slit of width $${r2(a * 1e3)}$ mm. Find the angular position of the first minimum.`,
      ask: "\\theta_{1}",
      value: deg,
      unit: "°",
      decimals: 4,
      solution: [
        `$a\\sin\\theta = \\lambda$ for the first minimum.`,
        `$\\sin\\theta = \\dfrac{${lam}\\times10^{-9}}{${a.toExponential(2)}}$.`,
        `$\\theta = ${deg.toFixed(4)}^\\circ$.`,
      ],
      hint: "The first minimum is at one full wavelength of path difference — not half.",
      concept: "single-slit minimum",
    };
  },
  diffraction_grating_orders: (r) => {
    const lam = Math.round(r(400, 700));
    const d = r2(r(1, 1.99)) * 1e-6;
    const val = Math.floor(d / (lam * 1e-9));
    return {
      stem: `A grating has slit spacing $${r2(d * 1e6)}\\ \\mu\\mathrm{m}$. Find the maximum order of diffraction visible for $${lam}$ nm light.`,
      ask: "m_{max}",
      value: val,
      unit: "",
      decimals: 0,
      solution: [
        `$d\\sin\\theta = m\\lambda$, and $\\sin\\theta \\le 1$.`,
        `$m_{max} = \\left\\lfloor d/\\lambda \\right\\rfloor = \\left\\lfloor ${r2(d / (lam * 1e-9))} \\right\\rfloor = ${val}$.`,
      ],
      hint: "Take the floor, and note that m = d/λ exactly is not visible (it needs θ = 90°).",
      concept: "grating orders",
    };
  },
  polarisation_malus: (r) => {
    const I0 = Math.round(r(50, 500));
    const th = [15, 30, 45, 60, 75][Math.floor(r(0, 4.99))];
    const val = r2((I0 / 2) * Math.pow(Math.cos((th * Math.PI) / 180), 2));
    return {
      stem: `Unpolarised light of intensity $${I0}\\ \\mathrm{W/m^2}$ passes through a polariser and an analyser at $${th}^\\circ$. Find the final intensity.`,
      ask: "I",
      value: val,
      unit: "W/m²",
      decimals: 2,
      solution: [
        `The polariser halves it to ${r2(I0 / 2)}.`,
        `Malus: $I = ${r2(I0 / 2)}\\cos^2 ${th}^\\circ = ${val}\\ \\mathrm{W/m^2}$.`,
      ],
      hint: "Two stages: the first polariser always halves unpolarised light.",
      concept: "Malus's law",
    };
  },
  photoelectric_stopping: (r) => {
    const phi = r2(r(1.8, 4.5));
    const lam = Math.round(r(150, 500));
    const E = (1240 / lam);
    const val = r2(E - phi);
    return {
      stem: `Light of $${lam}$ nm falls on a metal with work function $${phi}$ eV. Find the stopping potential magnitude.`,
      ask: "V_0",
      value: val > 0 ? val : 0,
      unit: "V",
      decimals: 2,
      solution: [
        `Photon energy $E = 1240/\\lambda\\ \\mathrm{eV} = ${r2(E)}\\ \\mathrm{eV}$ (using $hc = 1240$ eV·nm).`,
        `$eV_0 = E - \\phi = ${r2(E)}-${phi} = ${val}\\ \\mathrm{eV}$, so $V_0 = ${val > 0 ? val : 0}\\ \\mathrm{V}$.`,
      ],
      hint: "Use hc = 1240 eV·nm — it makes every photon-energy problem arithmetic.",
      concept: "stopping potential",
    };
  },
  atoms_bohr_energy: (r) => {
    const n = Math.round(r(1, 5));
    const val = r2(-13.6 / (n * n));
    return {
      stem: `Find the energy of the hydrogen atom in state $n = ${n}$, in eV.`,
      ask: "E_n",
      value: val,
      unit: "eV",
      decimals: 3,
      solution: [`$E_n = -13.6/n^2 = -13.6/${n * n} = ${val}\\ \\mathrm{eV}$.`],
      hint: "The energy is negative — that is what 'bound' means.",
      concept: "Bohr levels",
    };
  },
  atoms_photon_wavelength: (r) => {
    const n1 = Math.round(r(1, 3));
    const n2 = n1 + Math.round(r(1, 3));
    const E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
    const val = r2(1240 / E);
    return {
      stem: `Find the wavelength of the photon emitted in the hydrogen transition $n = ${n2} \\to n = ${n1}$, in nm.`,
      ask: "\\lambda",
      value: val,
      unit: "nm",
      decimals: 2,
      solution: [
        `$\\Delta E = 13.6\\left(\\dfrac{1}{${n1}^2}-\\dfrac{1}{${n2}^2}\\right) = ${r2(E)}\\ \\mathrm{eV}$.`,
        `$\\lambda = 1240/\\Delta E = ${val}\\ \\mathrm{nm}$.`,
      ],
      hint: "Energy decreases downward, so the photon carries the difference — positive.",
      concept: "spectral lines",
    };
  },
  nuclei_binding_energy: (r) => {
    const Z = Math.round(r(1, 20));
    const A = Z + Math.round(r(1, 25));
    const N = A - Z;
    const mH = 1.00783;
    const mn = 1.00866;
    const mAtom = r2(Z * mH + N * mn - r(0.02, 0.25));
    const defect = r2(Z * mH + N * mn - mAtom);
    const val = r2(defect * 931.5);
    return {
      stem: `A nucleus has $Z = ${Z}$, $A = ${A}$, atomic mass $${mAtom}$ u. Find its binding energy in MeV (take $m_H = 1.00783$ u, $m_n = 1.00866$ u, 1 u = 931.5 MeV).`,
      ask: "BE",
      value: val,
      unit: "MeV",
      decimals: 2,
      solution: [
        `Mass defect $= ${Z}(1.00783) + ${N}(1.00866) - ${mAtom} = ${defect}$ u.`,
        `$BE = ${defect}\\times931.5 = ${val}\\ \\mathrm{MeV}$.`,
      ],
      hint: "Use hydrogen atom masses, not bare proton masses, when the atomic mass is given.",
      concept: "mass defect",
    };
  },
  nuclei_half_life: (r) => {
    const N0 = Math.round(r(2, 16)) * 1000;
    const half = Math.round(r(2, 20));
    const t = half * Math.round(r(1, 4));
    const val = Math.round(N0 * Math.pow(0.5, t / half));
    return {
      stem: `A sample of $${N0}$ nuclei has half-life $${half}$ days. How many remain after $${t}$ days?`,
      ask: "N",
      value: val,
      unit: "nuclei",
      decimals: 0,
      solution: [
        `$N = N_0 (1/2)^{t/T_{1/2}} = ${N0}\\times(1/2)^{${t}/${half}}$.`,
        `$N = ${val}$.`,
      ],
      hint: "Exponent is t/T, not T/t — a one-line fix that saves the whole question.",
      concept: "radioactive decay",
    };
  },
  semiconductors_diode_current: (r) => {
    const Is = r2(r(1, 9)) * 1e-9;
    const V = r2(r(0.55, 0.75));
    const I = Is * (Math.exp(V / 0.026) - 1);
    return {
      stem: `A silicon diode has saturation current $${Is.toExponential(1)}$ A at 300 K. Estimate its forward current at $${V}$ V (take $V_T = 26$ mV).`,
      ask: "I",
      value: Number((I * 1000).toPrecision(3)),
      unit: "mA",
      decimals: 3,
      solution: [
        `$I = I_s(e^{V/V_T}-1)$.`,
        `$e^{${V}/0.026} = e^{${r2(V / 0.026)}}$ — an enormous factor.`,
        `$I \\approx ${Number((I * 1000).toPrecision(3))}\\ \\mathrm{mA}$.`,
      ],
      hint: "The exponential makes the current triple for every ~30 mV of forward bias.",
      concept: "diode equation",
    };
  },
  relativity_time_dilation: (r) => {
    const beta = r2(r(0.2, 0.95));
    const t0 = Math.round(r(1, 20));
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const val = r2(gamma * t0);
    return {
      stem: `A clock moves at $${beta}c$. Its rest-frame interval is $${t0}$ s. Find the interval measured in the lab frame.`,
      ask: "\\Delta t",
      value: val,
      unit: "s",
      decimals: 3,
      solution: [
        `$\\gamma = 1/\\sqrt{1-${beta}^2} = ${r2(gamma)}$.`,
        `$\\Delta t = \\gamma\\Delta t_0 = ${val}\\ \\mathrm{s}$.`,
      ],
      hint: "The moving clock is the slow one: proper time is always the shortest interval.",
      concept: "time dilation",
    };
  },
  relativity_energy: (r) => {
    const m = r2(r(1, 9)) * 1e-3;
    const val = r2((m * 9e16) / 1e12);
    return {
      stem: `Find the rest energy of $${r2(m * 1e3)}$ g of matter, in TJ (1 TJ = $10^{12}$ J).`,
      ask: "E_0",
      value: val,
      unit: "TJ",
      decimals: 2,
      solution: [
        `$E_0 = mc^2$.`,
        `$E_0 = ${m.toExponential(2)}\\times(3\\times10^8)^2 = ${(m * 9e16).toExponential(2)}\\ \\mathrm{J} = ${val}\\ \\mathrm{TJ}$.`,
      ],
      hint: "One gram is about 90 TJ — that is why mass–energy equivalence matters only in nuclear physics.",
      concept: "rest energy",
    };
  },
};

/** Which extra generators feed which chapter, and at which stages. */
export const CHAPTER_GENERATORS_EXTRA: Record<string, { key: string; stages: number[] }[]> = {
  "math-trigonometry": [{ key: "trig_resultant", stages: [4, 5, 8] }, { key: "trig_max_sin", stages: [6, 8, 10] }],
  "math-coordinate-geometry": [{ key: "coord_line_distance", stages: [4, 5, 8] }, { key: "coord_slope_perp", stages: [6, 8] }],
  "math-calculus-1": [{ key: "calc_derivative_velocity", stages: [4, 5, 8] }],
  "math-calculus-2": [{ key: "calc_work_variable", stages: [4, 5, 8] }, { key: "calc_integral_area", stages: [6, 8] }],
  "graphs-data-analysis": [{ key: "graph_slope_value", stages: [4, 5, 8] }, { key: "graph_log_slope", stages: [8, 10] }],
  "scientific-notation-approximation": [{ key: "sci_order_of_magnitude", stages: [4, 5] }, { key: "sci_percentage_change", stages: [4, 6, 8] }],
  "math-differential-equations": [{ key: "ode_terminal_velocity", stages: [6, 8, 10] }, { key: "ode_damped_frequency", stages: [8, 10, 11] }],
  friction: [{ key: "friction_max_static", stages: [4, 5, 8] }],
  rotation: [{ key: "rotation_torque_alpha", stages: [4, 5, 8] }, { key: "rotation_rolling_energy", stages: [8, 10] }],
  gravitation: [{ key: "gravitation_escape", stages: [5, 8, 10] }, { key: "gravitation_orbital_period", stages: [5, 8] }],
  shm: [{ key: "shm_period_spring", stages: [4, 5, 8] }, { key: "shm_energy_fraction", stages: [6, 8, 10] }],
  waves: [{ key: "waves_wave_speed", stages: [4, 5] }, { key: "waves_string_harmonic", stages: [8, 10] }],
  elasticity: [{ key: "elasticity_young", stages: [4, 5, 8] }],
  "lagrangian-mechanics": [{ key: "lagrangian_effective_omega", stages: [8, 10, 11] }],
  thermodynamics: [{ key: "thermo_work_isobaric", stages: [4, 5, 8] }, { key: "thermo_carnot", stages: [6, 8, 9] }],
  "advanced-thermodynamics": [{ key: "atd_entropy_isothermal", stages: [8, 10, 11] }],
  electrostatics: [{ key: "electrostatics_uniform_sheet", stages: [4, 5, 8] }],
  capacitance: [{ key: "capacitance_energy", stages: [4, 5, 8] }, { key: "capacitance_series", stages: [4, 6, 8] }],
  "advanced-networks": [{ key: "networks_current_divider", stages: [4, 5, 8] }],
  emi: [{ key: "emi_motional_emf", stages: [4, 5, 8] }],
  diffraction: [{ key: "diffraction_slit_width", stages: [6, 8, 10] }, { key: "diffraction_grating_orders", stages: [8, 9, 10] }],
  polarisation: [{ key: "polarisation_malus", stages: [4, 6, 8] }],
  photoelectric: [{ key: "photoelectric_stopping", stages: [4, 5, 8] }],
  atoms: [{ key: "atoms_bohr_energy", stages: [4, 5] }, { key: "atoms_photon_wavelength", stages: [8, 9] }],
  nuclei: [{ key: "nuclei_binding_energy", stages: [8, 10] }, { key: "nuclei_half_life", stages: [4, 5, 8] }],
  semiconductors: [{ key: "semiconductors_diode_current", stages: [8, 10] }],
  relativity: [{ key: "relativity_time_dilation", stages: [8, 10] }, { key: "relativity_energy", stages: [4, 8, 10] }],
  vectors: [{ key: "trig_resultant", stages: [4, 5, 8] }],
};
