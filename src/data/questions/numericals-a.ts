import type { Rng, RawProblem } from "./generators";

/* ────────────────────────────────────────────────────────────────
   Chapter-specific numerical generators, part A:
   foundations · mechanics · oscillations & waves · fluids & thermal

   Every answer is computed from a closed-form relation, so it is exact
   (up to the stated rounding) and reproducible from the printed stem.
   ──────────────────────────────────────────────────────────────── */

const rd = (v: number, d = 2) => Math.round(v * Math.pow(10, d)) / Math.pow(10, d);
const GRAV = 9.8;
const PICK = <T,>(r: Rng, arr: T[]): T => arr[Math.min(arr.length - 1, Math.floor(r(0, arr.length - 0.001)))];

export const GENERATORS_A: Record<string, (r: Rng) => RawProblem> = {
  /* ── Foundations ── */

  cg_distance: (r) => {
    const k = PICK(r, [1, 2, 3, 0.5]);
    const [a, b, c] = PICK(r, [
      [3, 4, 5],
      [5, 12, 13],
      [8, 6, 10],
      [7, 24, 25],
      [9, 12, 15],
    ]);
    const d = rd(k * c, 2);
    return {
      stem: `A particle moves from $(0,0)$ to $(${rd(k * a, 2)},\\ ${rd(k * b, 2)})$ metres in a straight line. Find the distance travelled.`,
      ask: "d",
      value: d,
      unit: "m",
      decimals: 2,
      solution: [
        `Distance $= \\sqrt{x^2+y^2} = \\sqrt{${rd(k * a, 2)}^2 + ${rd(k * b, 2)}^2}$.`,
        `$= ${d}\\ \\mathrm{m}$.`,
      ],
      hint: "Straight-line distance is the hypotenuse of the coordinate displacements.",
      concept: "coordinate geometry",
      flavour: "board",
    };
  },

  trig_height_small_angle: (r) => {
    const theta = PICK(r, [1, 2, 3, 4, 5]);
    const base = PICK(r, [100, 150, 200, 250, 400]);
    const h = rd(base * theta * Math.PI / 180, 2);
    return {
      stem: `A tower subtends an angle $\\theta = ${theta}^\\circ$ at a point ${base} m away on level ground. Estimate its height using the small-angle approximation.`,
      ask: "h",
      value: h,
      unit: "m",
      decimals: 2,
      solution: [
        `Small angles: $\\tan\\theta \\approx \\theta$ in radians, and $\\theta = ${theta}^\\circ = ${rd(theta * Math.PI / 180, 4)}$ rad.`,
        `$h \\approx d\\theta = ${base} \\times ${rd(theta * Math.PI / 180, 4)} = ${h}\\ \\mathrm{m}$.`,
      ],
      hint: "Convert degrees to radians first — the approximation only works in radians.",
      concept: "small-angle approximation",
      flavour: "board",
    };
  },

  trig_law_cosines: (r) => {
    const a = PICK(r, [3, 4, 5, 6, 8]);
    const b = PICK(r, [4, 5, 6, 7, 10]);
    const C = PICK(r, [60, 120]);
    const c = rd(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((C * Math.PI) / 180)), 2);
    return {
      stem: `Two force vectors of magnitude $${a}\\ \\mathrm{N}$ and $${b}\\ \\mathrm{N}$ act at $${C}^\\circ$ to each other. Find the magnitude of their resultant.`,
      ask: "R",
      value: c,
      unit: "N",
      decimals: 2,
      solution: [
        `Resultant: $R^2 = a^2+b^2+2ab\\cos\\theta$, with $\\theta = ${C}^\\circ$ the angle <em>between</em> the vectors.`,
        `$R = \\sqrt{${a}^2+${b}^2+2(${a})(${b})\\cos ${C}^\\circ} = ${c}\\ \\mathrm{N}$.`,
      ],
      hint: "The included angle, not the supplementary angle, goes into the cosine rule.",
      concept: "vector addition",
      flavour: "jee-main",
    };
  },

  calc_velocity_from_s: (r) => {
    const a = PICK(r, [2, 3, 4, 5]);
    const b = PICK(r, [3, 6, 9, 12]);
    const t = PICK(r, [1, 2, 3, 4]);
    const v = 2 * a * t + b;
    return {
      stem: `A particle's displacement is $s = ${a}t^2 + ${b}t$ (SI units). Find its velocity at $t = ${t}$ s.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 1,
      solution: [
        `Differentiate: $v = \\dfrac{ds}{dt} = ${2 * a}t + ${b}$.`,
        `At $t = ${t}$: $v = ${2 * a * t} + ${b} = ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Differentiate once, then substitute the time.",
      concept: "differentiation",
      flavour: "jee-main",
    };
  },

  calc_definite_integral: (r) => {
    const a = PICK(r, [2, 3, 4, 6]);
    const n = PICK(r, [2, 3]);
    const T = PICK(r, [2, 3, 4]);
    const val = rd((a * Math.pow(T, n + 1)) / (n + 1), 2);
    return {
      stem: `A force $F = ${a}t^{${n}}$ N acts on a body from $t = 0$ to $t = ${T}$ s. Find the impulse delivered.`,
      ask: "J",
      value: val,
      unit: "N·s",
      decimals: 2,
      solution: [
        `Impulse $J = \\int F\\,dt = \\int_0^{${T}} ${a}t^{${n}}dt$.`,
        `$J = \\dfrac{${a}\\,${T}^{${n + 1}}}{${n + 1}} = ${val}\\ \\mathrm{N\\,s}$.`,
      ],
      hint: "Impulse is the area under the force–time graph.",
      concept: "definite integration",
      flavour: "jee-main",
    };
  },

  vec_dot: (r) => {
    const a1 = PICK(r, [1, 2, 3, -2]);
    const a2 = PICK(r, [2, 3, 4, -1]);
    const b1 = PICK(r, [1, 2, -1, 3]);
    const b2 = PICK(r, [3, -2, 4, 1]);
    const val = a1 * b1 + a2 * b2;
    return {
      stem: `Vectors $\\vec A = ${a1}\\hat i + ${a2}\\hat j$ and $\\vec B = ${b1}\\hat i + ${b2}\\hat j$. Find $\\vec A\\cdot\\vec B$.`,
      ask: "\\vec A\\cdot\\vec B",
      value: val,
      unit: "",
      decimals: 0,
      solution: [
        `$\\vec A\\cdot\\vec B = ${a1}\\times${b1} + ${a2}\\times${b2}$.`,
        `$= ${val}$ (negative means the angle exceeds $90^\\circ$).`,
      ],
      hint: "Multiply matching components and add.",
      concept: "dot product",
      flavour: "jee-main",
    };
  },

  graph_slope: (r) => {
    const t1 = PICK(r, [0, 1, 2]);
    const t2 = t1 + PICK(r, [2, 4, 5]);
    const v1 = PICK(r, [2, 4, 6]);
    const a = PICK(r, [1.5, 2, 2.5, 3]);
    const v2 = rd(v1 + a * (t2 - t1), 2);
    return {
      stem: `A velocity–time graph passes through $(${t1}\\,\\mathrm{s},\\ ${v1}\\,\\mathrm{m/s})$ and $(${t2}\\,\\mathrm{s},\\ ${v2}\\,\\mathrm{m/s})$. Find the acceleration it implies.`,
      ask: "a",
      value: a,
      unit: "m/s²",
      decimals: 2,
      solution: [
        `Slope of a $v$–$t$ graph is acceleration: $a = \\dfrac{\\Delta v}{\\Delta t}$.`,
        `$a = \\dfrac{${v2} - ${v1}}{${t2} - ${t1}} = ${a}\\ \\mathrm{m/s^2}$.`,
      ],
      hint: "On a v–t graph the gradient is the acceleration, the area is the displacement.",
      concept: "graph reading",
      flavour: "board",
    };
  },

  binomial_approx: (r) => {
    const x = PICK(r, [0.01, 0.02, 0.03, 0.05]);
    const n = PICK(r, [2, 3, 4]);
    const appr = rd((1 + n * x) * 100, 2);
    const exact = rd(Math.pow(1 + x, n) * 100, 2);
    return {
      stem: `Use the binomial approximation to evaluate $(1 + ${x})^{${n}}$, expressed as a percentage of 1.`,
      ask: "(1+x)^n \\times 100",
      value: appr,
      unit: "%",
      decimals: 2,
      solution: [
        `For small $x$: $(1+x)^n \\approx 1 + nx$.`,
        `$\\approx 1 + ${n}\\times${x} = ${appr/100}$, i.e. $${appr}\\%$ (exact value $${exact}\\%$).`,
      ],
      hint: "Keep only the first-order term; the neglected terms are O(x²).",
      concept: "binomial approximation",
      flavour: "jee-main",
    };
  },

  exp_decay_fraction: (r) => {
    const tau = PICK(r, [2, 4, 5, 10]);
    const t = PICK(r, [1, 2, 3, 6]);
    const frac = rd(100 * Math.exp(-t / tau), 2);
    return {
      stem: `A quantity decays as $N = N_0e^{-t/\\tau}$ with $\\tau = ${tau}$ s. What percentage remains at $t = ${t}$ s?`,
      ask: "N/N_0 \\times 100",
      value: frac,
      unit: "%",
      decimals: 2,
      solution: [
        `$N/N_0 = e^{-t/\\tau} = e^{-${t}/${tau}} = ${rd(Math.exp(-t / tau), 4)}$.`,
        `So $${frac}\\%$ remains.`,
      ],
      hint: "After one time constant, e⁻¹ ≈ 37% is left.",
      concept: "exponential decay",
      flavour: "jee-main",
    };
  },

  de_omega: (r) => {
    const k = PICK(r, [100, 200, 400, 900]);
    const m = PICK(r, [0.5, 1, 2]);
    const w = rd(Math.sqrt(k / m), 3);
    return {
      stem: `A mass $m = ${m}$ kg hangs on a spring of stiffness $k = ${k}$ N/m. Find the natural angular frequency.`,
      ask: "\\omega",
      value: w,
      unit: "rad/s",
      decimals: 2,
      solution: [
        `For SHM, $\\omega = \\sqrt{k/m}$.`,
        `$\\omega = \\sqrt{${k}/${m}} = ${w}\\ \\mathrm{rad/s}$.`,
      ],
      hint: "ω² = k/m — no amplitude appears.",
      concept: "SHM equation",
      flavour: "jee-main",
    };
  },

  /* ── Mechanics ── */

  suvat_brake_distance: (r) => {
    const v = PICK(r, [10, 15, 20, 25, 30]);
    const a = PICK(r, [4, 5, 8, 10]);
    const d = rd((v * v) / (2 * a), 2);
    return {
      stem: `A car moving at $${v}\\ \\mathrm{m/s}$ brakes with a constant deceleration of $${a}\\ \\mathrm{m/s^2}$. How far does it travel before stopping?`,
      ask: "s",
      value: d,
      unit: "m",
      decimals: 2,
      solution: [
        `Use $v^2 = u^2 + 2as$ with $v = 0$: $s = \\dfrac{u^2}{2a}$.`,
        `$s = \\dfrac{${v}^2}{2\\times${a}} = ${d}\\ \\mathrm{m}$ — note it scales as $u^2$, so double the speed means four times the distance.`,
      ],
      hint: "Stopping distance grows with the square of the speed.",
      concept: "equations of motion",
      flavour: "board",
    };
  },

  suvat_stop_time: (r) => {
    const v = PICK(r, [12, 18, 24, 30]);
    const a = PICK(r, [3, 4, 6]);
    const t = rd(v / a, 2);
    return {
      stem: `A body moving at $${v}\\ \\mathrm{m/s}$ is brought to rest in a distance of $${rd((v * v) / (2 * a), 2)}$ m. How long does the braking take?`,
      ask: "t",
      value: t,
      unit: "s",
      decimals: 2,
      solution: [
        `From $v^2 = u^2 - 2as$: $a = \\dfrac{u^2}{2s} = ${a}\\ \\mathrm{m/s^2}$.`,
        `$t = \\dfrac{u}{a} = \\dfrac{${v}}{${a}} = ${t}\\ \\mathrm{s}$ (equivalently $t = 2s/u$).`,
      ],
      hint: "Average velocity during uniform deceleration is u/2.",
      concept: "equations of motion",
      flavour: "jee-main",
    };
  },

  projectile_max_height: (r) => {
    const u = PICK(r, [20, 30, 40, 50]);
    const th = PICK(r, [30, 37, 45, 53, 60]);
    const H = rd((u * u * Math.pow(Math.sin((th * Math.PI) / 180), 2)) / (2 * GRAV), 2);
    return {
      stem: `A projectile is launched at $${u}\\ \\mathrm{m/s}$ at $${th}^\\circ$ to the horizontal. Find its maximum height. Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
      ask: "H",
      value: H,
      unit: "m",
      decimals: 2,
      solution: [
        `Only the vertical component matters: $H = \\dfrac{u^2\\sin^2\\theta}{2g}$.`,
        `$H = \\dfrac{${u}^2 \\times \\sin^2${th}^\\circ}{2(9.8)} = ${H}\\ \\mathrm{m}$.`,
      ],
      hint: "Vertical component at the peak is zero — apply v² = u² − 2gH to the vertical motion.",
      concept: "projectile motion",
      flavour: "jee-main",
    };
  },

  projectile_range_same: (r) => {
    const R = PICK(r, [40, 60, 80, 100]);
    const u = PICK(r, [20, 25, 30, 40]);
    const sin2 = (R * GRAV) / (u * u);
    const th = rd((0.5 * Math.asin(Math.min(1, sin2)) * 180) / Math.PI, 2);
    const R2 = rd((u * u * Math.sin((2 * th * Math.PI) / 180)) / GRAV, 2);
    return {
      stem: `With launch speed $${u}\\ \\mathrm{m/s}$, the smallest launch angle that gives a range of $${R2}$ m is:`,
      ask: "\\theta",
      value: th,
      unit: "°",
      decimals: 2,
      solution: [
        `Range $R = \\dfrac{u^2\\sin 2\\theta}{g}$, so $\\sin 2\\theta = \\dfrac{gR}{u^2}$.`,
        `$\\sin 2\\theta = \\dfrac{9.8\\times${R2}}{${u}^2} \\Rightarrow 2\\theta = ${rd(2 * th, 2)}^\\circ \\Rightarrow \\theta = ${th}^\\circ$.`,
      ],
      hint: "Two angles give the same range: θ and 90° − θ. The smaller one is the flatter, longer flight.",
      concept: "projectile motion",
      flavour: "jee-main",
    };
  },

  river_crossing_time: (r) => {
    const d = PICK(r, [100, 200, 400, 500]);
    const v = PICK(r, [2, 4, 5, 8]);
    const t = rd(d / v, 2);
    return {
      stem: `A swimmer who can move at $${v}\\ \\mathrm{m/s}$ in still water crosses a river ${d} m wide, aiming straight across. The current flows along the bank. How long does the crossing take?`,
      ask: "t",
      value: t,
      unit: "s",
      decimals: 2,
      solution: [
        `The current is perpendicular to the crossing direction and cannot change the across-time.`,
        `$t = \\dfrac{d}{v} = \\dfrac{${d}}{${v}} = ${t}\\ \\mathrm{s}$.`,
      ],
      hint: "Only the component across the river decides the crossing time.",
      concept: "relative velocity",
      flavour: "jee-main",
    };
  },

  lift_apparent_weight: (r) => {
    const m = PICK(r, [40, 50, 60, 70]);
    const a = PICK(r, [1, 2, 3, 4]);
    const up = r(0, 1) > 0.5;
    const N = rd(m * (GRAV + (up ? a : -a)), 1);
    return {
      stem: `A person of mass ${m} kg stands on a weighing scale in a lift accelerating ${up ? "upwards" : "downwards"} at $${a}\\ \\mathrm{m/s^2}$. What does the scale read (in newtons)?`,
      ask: "N",
      value: N,
      unit: "N",
      decimals: 1,
      solution: [
        `Apply Newton's second law to the person: $N - mg = ma$ (taking ${up ? "up" : "down"} as positive).`,
        `$N = m(g ${up ? "+" : "−"} a) = ${m}(${GRAV} ${up ? "+" : "−"} ${a}) = ${N}\\ \\mathrm{N}$.`,
      ],
      hint: "The scale reads the normal force, not mg.",
      concept: "Newton's second law",
      flavour: "board",
    };
  },

  friction_required_force: (r) => {
    const m = PICK(r, [2, 5, 10, 20]);
    const mu = PICK(r, [0.2, 0.25, 0.3, 0.4]);
    const F = rd(mu * m * GRAV, 2);
    return {
      stem: `A block of mass ${m} kg rests on a horizontal floor with coefficient of static friction $\\mu_s = ${mu}$. What minimum horizontal force starts it moving? Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
      ask: "F",
      value: F,
      unit: "N",
      decimals: 2,
      solution: [
        `Normal force $N = mg = ${rd(m * GRAV, 2)}\\ \\mathrm{N}$.`,
        `Limiting friction $f_{max} = \\mu_sN = ${mu}\\times${rd(m * GRAV, 2)} = ${F}\\ \\mathrm{N}$, so the applied force must just exceed this.`,
      ],
      hint: "The block moves only when the applied force beats μN.",
      concept: "friction",
      flavour: "board",
    };
  },

  friction_angle_repose: (r) => {
    const mu = PICK(r, [0.2, 0.3, 0.5, 0.58, 0.75]);
    const th = rd((Math.atan(mu) * 180) / Math.PI, 2);
    return {
      stem: `A block slides down a rough incline at constant speed when the incline is $\\theta$. If $\\mu_k = ${mu}$ for the surface, find $\\theta$.`,
      ask: "\\theta",
      value: th,
      unit: "°",
      decimals: 2,
      solution: [
        `Constant speed means $mg\\sin\\theta = \\mu_k mg\\cos\\theta$.`,
        `$\\tan\\theta = \\mu_k = ${mu} \\Rightarrow \\theta = ${th}^\\circ$.`,
      ],
      hint: "At constant sliding speed the net force along the incline is zero.",
      concept: "angle of repose",
      flavour: "jee-main",
    };
  },

  conical_pendulum: (r) => {
    const L = PICK(r, [0.5, 1, 1.5, 2]);
    const th = PICK(r, [30, 37, 45, 53, 60]);
    const w = rd(Math.sqrt(GRAV / (L * Math.cos((th * Math.PI) / 180))), 3);
    const T = rd((2 * Math.PI) / w, 2);
    return {
      stem: `A conical pendulum has a string of length ${L} m making a constant angle ${th}° with the vertical. Find its period of revolution.`,
      ask: "T",
      value: T,
      unit: "s",
      decimals: 2,
      solution: [
        `Vertical: $T\\cos\\theta = mg$. Horizontal: $T\\sin\\theta = m\\omega^2L\\sin\\theta$.`,
        `So $\\omega = \\sqrt{g/(L\\cos\\theta)} = ${w}\\ \\mathrm{rad/s}$ and $T = 2\\pi/\\omega = ${T}\\ \\mathrm{s}$.`,
      ],
      hint: "Divide the horizontal equation by the vertical one to eliminate tension.",
      concept: "circular motion",
      flavour: "jee-main",
    };
  },

  power_force_velocity: (r) => {
    const F = PICK(r, [50, 100, 200, 400]);
    const v = PICK(r, [2, 3, 5, 8]);
    const P = F * v;
    return {
      stem: `An engine exerts a constant driving force of ${F} N while the vehicle moves at a steady $${v}\\ \\mathrm{m/s}$. Find the power delivered.`,
      ask: "P",
      value: P,
      unit: "W",
      decimals: 0,
      solution: [
        `Power is force times velocity along the force: $P = Fv$.`,
        `$P = ${F}\\times${v} = ${P}\\ \\mathrm{W} = ${rd(P / 1000, 2)}\\ \\mathrm{kW}$.`,
      ],
      hint: "P = Fv; at constant speed the driving force equals the resistive force.",
      concept: "power",
      flavour: "board",
    };
  },

  com_two_particles: (r) => {
    const m1 = PICK(r, [1, 2, 3]);
    const m2 = PICK(r, [2, 4, 5]);
    const x1 = PICK(r, [0, 1, 2]);
    const x2 = PICK(r, [4, 6, 10]);
    const xc = rd((m1 * x1 + m2 * x2) / (m1 + m2), 3);
    return {
      stem: `Two particles of masses ${m1} kg and ${m2} kg sit at $x = ${x1}$ m and $x = ${x2}$ m on a light rod. Find the x-coordinate of their centre of mass.`,
      ask: "x_{cm}",
      value: xc,
      unit: "m",
      decimals: 2,
      solution: [
        `$x_{cm} = \\dfrac{m_1x_1 + m_2x_2}{m_1+m_2}$.`,
        `$= \\dfrac{${m1}(${x1}) + ${m2}(${x2})}{${m1 + m2}} = ${xc}\\ \\mathrm{m}$.`,
      ],
      hint: "It is a mass-weighted average — the heavier mass pulls it closer to itself.",
      concept: "centre of mass",
      flavour: "board",
    };
  },

  elastic_collision_v1: (r) => {
    const m1 = PICK(r, [1, 2, 3]);
    const m2 = PICK(r, [1, 2, 4]);
    const u = PICK(r, [4, 6, 10]);
    const v1 = rd(((m1 - m2) / (m1 + m2)) * u, 2);
    return {
      stem: `A ball of mass ${m1} kg moving at $${u}\\ \\mathrm{m/s}$ collides elastically head-on with a stationary ball of mass ${m2} kg. Find the final velocity of the first ball (positive = forward).`,
      ask: "v_1",
      value: v1,
      unit: "m/s",
      decimals: 2,
      solution: [
        `For a 1-D elastic collision with a stationary target: $v_1 = \\dfrac{m_1-m_2}{m_1+m_2}u$.`,
        `$v_1 = \\dfrac{${m1}-${m2}}{${m1 + m2}}\\times${u} = ${v1}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Equal masses swap velocities; a lighter ball bounces back.",
      concept: "elastic collision",
      flavour: "jee-main",
    };
  },

  mi_rod_center: (r) => {
    const M = PICK(r, [2, 3, 5, 10]);
    const L = PICK(r, [1, 2, 3]);
    const I = rd((M * L * L) / 12, 3);
    return {
      stem: `A uniform rod of mass ${M} kg and length ${L} m rotates about an axis through its centre, perpendicular to its length. Find its moment of inertia.`,
      ask: "I",
      value: I,
      unit: "kg·m²",
      decimals: 3,
      solution: [
        `Through the centre: $I = \\dfrac{ML^2}{12}$.`,
        `$I = \\dfrac{${M}\\times${L}^2}{12} = ${I}\\ \\mathrm{kg\\,m^2}$ (through one end it would be $ML^2/3$).`,
      ],
      hint: "Centre is ML²/12, end is ML²/3 — parallel-axis theorem links them.",
      concept: "moment of inertia",
      flavour: "jee-main",
    };
  },

  angular_momentum_conservation: (r) => {
    const I1 = PICK(r, [2, 3, 4]);
    const I2 = PICK(r, [1, 1.5, 0.5]);
    const w1 = PICK(r, [2, 4, 6]);
    const w2 = rd((I1 * w1) / I2, 2);
    return {
      stem: `A skater with moment of inertia ${I1} kg·m² spins at ${w1} rad/s. She pulls her arms in and her moment of inertia becomes ${I2} kg·m². Find her new angular speed.`,
      ask: "\\omega_2",
      value: w2,
      unit: "rad/s",
      decimals: 2,
      solution: [
        `No external torque, so $L = I\\omega$ is conserved: $I_1\\omega_1 = I_2\\omega_2$.`,
        `$\\omega_2 = \\dfrac{${I1}\\times${w1}}{${I2}} = ${w2}\\ \\mathrm{rad/s}$.`,
      ],
      hint: "Shrinking I must increase ω if L is fixed.",
      concept: "angular momentum",
      flavour: "jee-main",
    };
  },

  satellite_period: (r) => {
    const R = PICK(r, [2, 3, 4, 7]);
    // Kepler: T^2 = (4 pi^2 / GM) r^3, with GM_earth = 3.986e14 m^3/s^2
    const rM = R * 6.371e6;
    const T = (2 * Math.PI * Math.sqrt(Math.pow(rM, 3) / 3.986e14)) / 3600;
    const T2 = rd(T, 2);
    return {
      stem: `A satellite orbits at a distance of ${R} Earth radii from Earth's centre. Find its orbital period in hours. (Take $GM_\\oplus = 3.986\\times10^{14}\\ \\mathrm{m^3/s^2}$, $R_\\oplus = 6.371\\times10^{6}$ m.)`,
      ask: "T",
      value: T2,
      unit: "h",
      decimals: 2,
      solution: [
        `Kepler's third law: $T = 2\\pi\\sqrt{r^3/GM}$.`,
        `$r = ${R}\\times6.371\\times10^6 = ${rd(rM / 1e6, 1)}\\times10^6$ m, giving $T = ${T2}\\ \\mathrm{h}$.`,
      ],
      hint: "T² ∝ r³ — use the given GM, not g.",
      concept: "satellite motion",
      flavour: "jee-main",
    };
  },

  lever_advantage: (r) => {
    const de = PICK(r, [0.5, 1, 1.5]);
    const dl = PICK(r, [2, 3, 4]);
    const load = PICK(r, [200, 400, 500]);
    const eff = rd((load * dl) / de, 1);
    return {
      stem: `A lever has its effort arm ${de} m and load arm ${dl} m. What effort is needed to lift a ${load} N load?`,
      ask: "F",
      value: eff,
      unit: "N",
      decimals: 1,
      solution: [
        `Rotational equilibrium about the fulcrum: $F\\,d_{effort} = W\\,d_{load}$.`,
        `$F = \\dfrac{${load}\\times${dl}}{${de}} = ${eff}\\ \\mathrm{N}$; the mechanical advantage is ${rd(dl / de, 2)}.`,
      ],
      hint: "Longer effort arm means less effort but more distance moved.",
      concept: "torque equilibrium",
      flavour: "board",
    };
  },

  youngs_elongation: (r) => {
    const F = PICK(r, [100, 200, 500]);
    const L = PICK(r, [1, 2, 3]);
    const A = PICK(r, [1e-6, 2e-6, 5e-6]);
    const Y = PICK(r, [2e11, 1.1e11, 7e10]);
    const dL = (F * L) / (A * Y);
    return {
      stem: `A wire of length ${L} m, cross-section $${A.toExponential(0).replace("e-6", "}\\times10^{-6}\\ \\mathrm{m^2")}$ and Young's modulus $${Y.toExponential(0).replace("e+11", "}\\times10^{11}\\ \\mathrm{Pa")}$ is loaded with ${F} N. Find its extension in millimetres.`,
      ask: "\\Delta L",
      value: rd(dL * 1000, 3),
      unit: "mm",
      decimals: 3,
      solution: [
        `$Y = \\dfrac{F/A}{\\Delta L/L} \\Rightarrow \\Delta L = \\dfrac{FL}{AY}$.`,
        `$\\Delta L = \\dfrac{${F}\\times${L}}{${A.toExponential(0)}\\times${Y.toExponential(0)}} = ${(dL * 1000).toExponential(2)}\\ \\mathrm{m} = ${rd(dL * 1000, 3)}\\ \\mathrm{mm}$.`,
      ],
      hint: "Strain = stress/Y; extension is strain × original length.",
      concept: "Young's modulus",
      flavour: "jee-main",
    };
  },

  /* ── Oscillations, waves, fluids, thermal ── */

  shm_total_energy: (r) => {
    const k = PICK(r, [50, 100, 200, 400]);
    const A = PICK(r, [0.02, 0.05, 0.1, 0.2]);
    const E = rd(0.5 * k * A * A * 1000, 3);
    return {
      stem: `A particle of mass on a spring of stiffness ${k} N/m oscillates with amplitude ${A} m. Find the total mechanical energy of the oscillation (in millijoules).`,
      ask: "E",
      value: E,
      unit: "mJ",
      decimals: 3,
      solution: [
        `Total energy of SHM: $E = \\tfrac12 kA^2$.`,
        `$E = \\tfrac12(${k})(${A})^2 = ${rd(0.5 * k * A * A, 5)}\\ \\mathrm{J} = ${E}\\ \\mathrm{mJ}$.`,
      ],
      hint: "The total is fixed; kinetic and potential trade back and forth.",
      concept: "energy in SHM",
      flavour: "jee-main",
    };
  },

  shm_velocity_at_x: (r) => {
    const A = PICK(r, [0.1, 0.2, 0.4]);
    const w = PICK(r, [2, 4, 5, 10]);
    const x = rd(A * PICK(r, [0.3, 0.5, 0.6, 0.8]), 3);
    const v = rd(w * Math.sqrt(A * A - x * x), 3);
    return {
      stem: `In SHM with amplitude ${A} m and angular frequency ${w} rad/s, find the speed when the displacement is ${x} m.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 3,
      solution: [
        `$v = \\omega\\sqrt{A^2 - x^2}$.`,
        `$v = ${w}\\sqrt{${A}^2-${x}^2} = ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Speed is maximum at the mean position and zero at the extremes.",
      concept: "velocity in SHM",
      flavour: "jee-main",
    };
  },

  string_wave_speed: (r) => {
    const T = PICK(r, [10, 40, 90, 160]);
    const mu = PICK(r, [0.001, 0.004, 0.01, 0.025]);
    const v = rd(Math.sqrt(T / mu), 2);
    return {
      stem: `A string of linear density ${mu} kg/m is held under a tension of ${T} N. Find the speed of transverse waves on it.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 2,
      solution: [
        `$v = \\sqrt{T/\\mu}$.`,
        `$v = \\sqrt{${T}/${mu}} = ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Tension up, or density up — check which direction the speed moves.",
      concept: "waves on a string",
      flavour: "jee-main",
    };
  },

  standing_wave_fundamental: (r) => {
    const v = PICK(r, [100, 200, 300, 340]);
    const L = PICK(r, [0.5, 1, 1.5, 2]);
    const f = rd(v / (2 * L), 2);
    return {
      stem: `A string of length ${L} m, fixed at both ends, carries transverse waves at ${v} m/s. Find the fundamental frequency.`,
      ask: "f_1",
      value: f,
      unit: "Hz",
      decimals: 2,
      solution: [
        `The fundamental fits half a wavelength: $L = \\lambda/2$.`,
        `$f_1 = \\dfrac{v}{2L} = \\dfrac{${v}}{2(${L})} = ${f}\\ \\mathrm{Hz}$.`,
      ],
      hint: "Fixed ends are nodes, so each harmonic adds one more half-wavelength.",
      concept: "standing waves",
      flavour: "jee-main",
    };
  },

  hydraulic_press: (r) => {
    const d1 = PICK(r, [0.02, 0.04, 0.05]);
    const d2 = PICK(r, [0.2, 0.3, 0.4]);
    const F1 = PICK(r, [50, 100, 200]);
    const F2 = rd((F1 * d2 * d2) / (d1 * d1), 1);
    return {
      stem: `In a hydraulic press the small piston has diameter ${rd(d1 * 100, 1)} cm and the large piston ${rd(d2 * 100, 1)} cm. What load can a ${F1} N force on the small piston support?`,
      ask: "F_2",
      value: F2,
      unit: "N",
      decimals: 1,
      solution: [
        `Pascal's law: $F_2 = F_1\\dfrac{A_2}{A_1} = F_1\\left(\\dfrac{d_2}{d_1}\\right)^2$.`,
        `$F_2 = ${F1}\\left(\\dfrac{${d2}}{${d1}}\\right)^2 = ${F2}\\ \\mathrm{N}$.`,
      ],
      hint: "Force scales with area, so it scales as the square of the diameter.",
      concept: "Pascal's law",
      flavour: "board",
    };
  },

  torricelli_speed: (r) => {
    const h = PICK(r, [0.5, 1.25, 2, 5]);
    const v = rd(Math.sqrt(2 * GRAV * h), 2);
    return {
      stem: `Water escapes through a small hole ${h} m below the surface of a large open tank. Find the efflux speed.`,
      ask: "v",
      value: v,
      unit: "m/s",
      decimals: 2,
      solution: [
        `Bernoulli between the surface and the hole gives $v = \\sqrt{2gh}$.`,
        `$v = \\sqrt{2\\times9.8\\times${h}} = ${v}\\ \\mathrm{m/s}$.`,
      ],
      hint: "Same speed as a body falling freely through that depth.",
      concept: "Torricelli's law",
      flavour: "jee-main",
    };
  },

  venturi_drop: (r) => {
    const v1 = PICK(r, [1, 2, 3]);
    const v2 = PICK(r, [4, 5, 6]);
    const rho = 1000;
    const dp = rd(0.5 * rho * (v2 * v2 - v1 * v1) / 1000, 2);
    return {
      stem: `Water flows through a horizontal pipe, speeding up from ${v1} m/s to ${v2} m/s at a constriction. Find the pressure drop in kPa. ($\\rho = 1000\\ \\mathrm{kg/m^3}$.)`,
      ask: "\\Delta p",
      value: dp,
      unit: "kPa",
      decimals: 2,
      solution: [
        `Bernoulli at equal heights: $\\Delta p = \\tfrac12\\rho(v_2^2 - v_1^2)$.`,
        `$\\Delta p = \\tfrac12(1000)(${v2}^2-${v1}^2) = ${rd(dp * 1000, 0)}\\ \\mathrm{Pa} = ${dp}\\ \\mathrm{kPa}$.`,
      ],
      hint: "Faster flow means lower pressure — no height term since the pipe is horizontal.",
      concept: "Bernoulli's equation",
      flavour: "jee-main",
    };
  },

  capillary_rise: (r) => {
    const gamma = PICK(r, [0.072, 0.05, 0.03]);
    const rad = PICK(r, [0.0002, 0.0005, 0.001]);
    const h = (2 * gamma * 1) / (1000 * GRAV * rad);
    return {
      stem: `Water (surface tension ${gamma} N/m, density 1000 kg/m³) rises in a capillary of radius ${rd(rad * 1000, 1)} mm. Find the height of the column (contact angle ≈ 0).`,
      ask: "h",
      value: rd(h * 100, 2),
      unit: "cm",
      decimals: 2,
      solution: [
        `$h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$ with $\\theta \\approx 0$.`,
        `$h = \\dfrac{2(${gamma})}{1000(9.8)(${rad})} = ${rd(h, 4)}\\ \\mathrm{m} = ${rd(h * 100, 2)}\\ \\mathrm{cm}$.`,
      ],
      hint: "Thinner tube, higher rise — the radius is in the denominator.",
      concept: "capillary action",
      flavour: "jee-main",
    };
  },

  excess_pressure_bubble: (r) => {
    const gamma = PICK(r, [0.03, 0.05, 0.072]);
    const rad = PICK(r, [0.001, 0.002, 0.005]);
    const dp = rd((4 * gamma) / rad, 2);
    return {
      stem: `Find the excess pressure inside a soap bubble of radius ${rd(rad * 1000, 1)} mm (surface tension ${gamma} N/m).`,
      ask: "\\Delta p",
      value: dp,
      unit: "Pa",
      decimals: 2,
      solution: [
        `A soap bubble has two surfaces: $\\Delta p = \\dfrac{4\\gamma}{r}$ (a liquid drop would be $2\\gamma/r$).`,
        `$\\Delta p = \\dfrac{4(${gamma})}{${rad}} = ${dp}\\ \\mathrm{Pa}$.`,
      ],
      hint: "Soap bubble = two surfaces; drop = one.",
      concept: "surface tension",
      flavour: "jee-main",
    };
  },

  linear_expansion: (r) => {
    const L = PICK(r, [1, 2, 5]);
    const alpha = PICK(r, [1.2e-5, 1.7e-5, 2.3e-5]);
    const dT = PICK(r, [20, 50, 100]);
    const dL = L * alpha * dT;
    return {
      stem: `A rod of length ${L} m has coefficient of linear expansion $${alpha.toExponential(1)}\\ \\mathrm{K^{-1}}$. How much does it expand when heated through ${dT} K? Give the answer in millimetres.`,
      ask: "\\Delta L",
      value: rd(dL * 1000, 4),
      unit: "mm",
      decimals: 4,
      solution: [
        `$\\Delta L = L\\alpha\\Delta T$.`,
        `$\\Delta L = ${L}\\times${alpha.toExponential(1)}\\times${dT} = ${dL.toExponential(2)}\\ \\mathrm{m} = ${rd(dL * 1000, 4)}\\ \\mathrm{mm}$.`,
      ],
      hint: "Expansion is linear in both length and temperature change.",
      concept: "thermal expansion",
      flavour: "board",
    };
  },

  carnot_efficiency: (r) => {
    const Th = PICK(r, [500, 600, 800]);
    const Tc = PICK(r, [300, 350, 400]);
    const eff = rd((1 - Tc / Th) * 100, 2);
    return {
      stem: `A Carnot engine works between ${Th} K and ${Tc} K. Find its efficiency.`,
      ask: "\\eta",
      value: eff,
      unit: "%",
      decimals: 2,
      solution: [
        `Carnot efficiency depends only on the reservoir temperatures: $\\eta = 1 - \\dfrac{T_c}{T_h}$.`,
        `$\\eta = 1 - \\dfrac{${Tc}}{${Th}} = ${rd(eff / 100, 4)} = ${eff}\\%$.`,
      ],
      hint: "Temperatures must be absolute — never Celsius.",
      concept: "Carnot cycle",
      flavour: "jee-main",
    };
  },

  adiabatic_work: (r) => {
    const P1 = PICK(r, [1e5, 2e5]);
    const V1 = PICK(r, [0.01, 0.02]);
    const ratio = PICK(r, [2, 4, 8]);
    const g = PICK(r, [1.4, 1.67]);
    const V2 = V1 * ratio;
    const P2 = P1 * Math.pow(ratio, -g);
    const W = (P1 * V1 - P2 * V2) / (g - 1);
    return {
      stem: `An ideal gas ($\\gamma = ${g}$) expands adiabatically from $P_1 = ${P1.toExponential(0)}\\ \\mathrm{Pa}$, $V_1 = ${V1}$ m³ to ${ratio} times that volume. Find the work done by the gas in kJ.`,
      ask: "W",
      value: rd(W / 1000, 2),
      unit: "kJ",
      decimals: 2,
      solution: [
        `Adiabatic: $P_2 = P_1(V_1/V_2)^\\gamma = ${rd(P2 / 1000, 2)}\\ \\mathrm{kPa}$.`,
        `$W = \\dfrac{P_1V_1 - P_2V_2}{\\gamma-1} = ${rd(W / 1000, 2)}\\ \\mathrm{kJ}$.`,
      ],
      hint: "For an adiabatic process Q = 0, so the work comes out of internal energy.",
      concept: "adiabatic process",
      flavour: "jee-adv",
    };
  },

  conduction_rate: (r) => {
    const k = PICK(r, [50, 200, 400]);
    const A = PICK(r, [0.01, 0.05, 0.1]);
    const dT = PICK(r, [20, 50, 100]);
    const L = PICK(r, [0.01, 0.05, 0.1]);
    const H = (k * A * dT) / L;
    return {
      stem: `A slab of thickness ${L} m and area ${A} m² has thermal conductivity ${k} W/(m·K). The faces differ by ${dT} K. Find the steady heat current in watts.`,
      ask: "H",
      value: rd(H, 1),
      unit: "W",
      decimals: 1,
      solution: [
        `Fourier's law: $H = \\dfrac{kA\\,\\Delta T}{L}$.`,
        `$H = \\dfrac{${k}\\times${A}\\times${dT}}{${L}} = ${rd(H, 1)}\\ \\mathrm{W}$.`,
      ],
      hint: "Thicker slab, less flow; bigger area, more flow.",
      concept: "conduction",
      flavour: "jee-main",
    };
  },

  stefan_luminosity: (r) => {
    const T = PICK(r, [300, 500, 1000]);
    const A = PICK(r, [0.01, 0.1, 1]);
    const e = PICK(r, [0.5, 0.8, 1]);
    const P = 5.670e-8 * e * A * Math.pow(T, 4);
    return {
      stem: `A blackbody of area ${A} m² at ${T} K radiates into surroundings much colder than itself. Take $\\sigma = 5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}K^{-4}}$ and emissivity ${e}. Find the radiated power in watts.`,
      ask: "P",
      value: rd(P, 2),
      unit: "W",
      decimals: 2,
      solution: [
        `Stefan–Boltzmann: $P = e\\sigma A T^4$.`,
        `$P = ${e}\\times5.67\\times10^{-8}\\times${A}\\times${T}^4 = ${rd(P, 2)}\\ \\mathrm{W}$.`,
      ],
      hint: "T to the fourth power — a 2× temperature rise means 16× the power.",
      concept: "thermal radiation",
      flavour: "jee-main",
    };
  },
};
