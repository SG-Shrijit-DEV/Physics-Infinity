import type { Chapter } from "@/data/curriculum/types";

export interface Approach {
  id: "intuitive" | "algebra" | "calculus" | "olympiad" | "engineering";
  name: string;
  tag: string;
  needs: string;
  body: string;
  latex?: string;
  note: string;
}

interface Pair {
  /** what the non-calculus route can prove */
  algebra: string;
  algebraLatex?: string;
  /** what only the calculus route reaches */
  calculus: string;
  calculusLatex?: string;
  olympiad: string;
  engineering: string;
}

const PAIRS: Record<string, Pair> = {
  "kinematics-1d": {
    algebra: "With constant acceleration only, the three equations of motion come from the average-velocity idea: v = (u+v)/2 is exact because the v–t graph is a straight line. Its area gives displacement.",
    algebraLatex: "v = u + at,\\quad s = ut + \\tfrac12 at^2,\\quad v^2 = u^2 + 2as",
    calculus: "For any acceleration, integrate. This is the only route that survives when a is not constant — a spring, a drag force, a rocket losing mass.",
    calculusLatex: "v = \\int a\\,dt,\\quad s = \\int v\\,dt,\\quad a = v\\frac{dv}{ds}",
    olympiad: "Olympiad problems rarely give constant acceleration. The identity a = v dv/ds turns a time problem into a space problem, which is usually separable when the force depends only on position.",
    engineering: "Displacement is the integral of a velocity signal and acceleration is its second derivative. Every motion sensor, vehicle model and control loop uses this relationship directly.",
  },
  "newtons-laws": {
    algebra: "For a block on a slope with friction, resolve along and perpendicular to the incline and solve two simultaneous equations. Fine for a single rigid block.",
    algebraLatex: "mg\\sin\\theta - \\mu mg\\cos\\theta = ma",
    calculus: "When force depends on position or velocity, Newton's second law becomes a differential equation whose solution is a function of time, not a number.",
    calculusLatex: "m\\frac{d^2x}{dt^2} = F(x, \\dot x)",
    olympiad: "Most olympiad mechanics reduces to choosing the right coordinate and writing the differential equation. Separating variables is the standard move; guessing the solution is the faster one.",
    engineering: "This is the equation of motion of every mechanical system. Structural dynamics, vehicle suspension and robotics all begin with m ẍ = F.",
  },
  "work-energy-power": {
    algebra: "For a constant force, work is F·d cos θ and the work–energy theorem follows from the kinematic equations in three lines.",
    algebraLatex: "W = Fd\\cos\\theta = \\Delta K",
    calculus: "For a varying force, work is the integral of F along the path — and potential energy is defined only because that integral is path-independent for conservative forces.",
    calculusLatex: "W = \\int \\vec F\\cdot d\\vec r,\\quad F = -\\frac{dU}{dx}",
    olympiad: "The potential-energy route sidesteps the dynamics entirely. If you can write U(x), energy conservation answers most questions about speeds and turning points without integrating forces.",
    engineering: "Energy methods are how engineers avoid solving differential equations: virtual work, strain energy and Lagrangian mechanics all build on this integral.",
  },
  shm: {
    algebra: "For a spring, you can verify that x = A cos ωt works by differentiating twice — but you cannot derive it without calculus, only confirm it.",
    algebraLatex: "T = 2\\pi\\sqrt{m/k}",
    calculus: "The equation ẍ = −ω²x has exactly one family of solutions, and calculus proves it. This is how you know SHM is universal rather than a special case.",
    calculusLatex: "\\ddot x + \\omega^2 x = 0 \\Rightarrow x = A\\cos(\\omega t + \\phi)",
    olympiad: "Small oscillations about any stable equilibrium are SHM with ω² = U''(x₀)/m. That single calculus result answers pendulums, floating cylinders, rolling in a bowl and molecular vibrations.",
    engineering: "Every vibrating structure is a set of coupled oscillators. Modal analysis is the eigenvalue problem of ẍ = −ω²x with matrix stiffness.",
  },
  rotation: {
    algebra: "For a rolling body, you can use τ = Iα with tabulated moments of inertia and get every answer for standard shapes.",
    algebraLatex: "\\tau = I\\alpha,\\quad K = \\tfrac12 I\\omega^2",
    calculus: "I = ∫r²dm is the definition; without it you cannot compute the moment of inertia of anything that is not already in a table, and you cannot derive the parallel-axis theorem.",
    calculusLatex: "I = \\int r^2\\,dm,\\quad I = I_{cm} + Md^2",
    olympiad: "Olympiad rotation problems are chosen precisely because the inertia must be integrated — a cone, a cut disc, a wire loop — or because the axis moves.",
    engineering: "Flywheels, turbines and crankshafts are designed from the inertia tensor. The 3×3 matrix is the engineering version of this integral.",
  },
  "fluid-dynamics": {
    algebra: "Bernoulli's equation can be presented as an energy statement per unit volume, and for steady flow along a streamline that framing is correct.",
    algebraLatex: "p + \\tfrac12\\rho v^2 + \\rho gh = \\text{const}",
    calculus: "Continuity is ∂ρ/∂t + ∇·(ρv) = 0; Bernoulli is an integral of Euler's equation along a streamline. Only the calculus route tells you when Bernoulli fails — across vorticity, through a shock, in unsteady flow.",
    calculusLatex: "\\nabla\\cdot\\vec v = 0,\\quad \\rho\\frac{D\\vec v}{Dt} = -\\nabla p + \\rho\\vec g",
    olympiad: "Torricelli, siphon and efflux problems are Bernoulli applications, but the marks are in justifying the assumptions — irrotational, steady, inviscid — which requires the differential form.",
    engineering: "Pipe networks, aerofoils and turbomachinery are designed from the Navier–Stokes equations, of which Bernoulli is the simplest special case.",
  },
  thermodynamics: {
    algebra: "For an ideal gas, W = PΔV at constant pressure and ΔU = nCᵥΔT, so the first law can be applied process by process.",
    algebraLatex: "\\Delta U = Q - W,\\quad W = \\int P\\,dV",
    calculus: "The work done in any process is ∫P dV — an area on the P–V diagram. This is why the path matters, and why entropy (∫dQ_rev/T) is a state function while heat is not.",
    calculusLatex: "W = \\int_{V_1}^{V_2} P\\,dV,\\quad dS = \\frac{dQ_{rev}}{T}",
    olympiad: "Olympiad thermodynamics asks for efficiencies of non-standard cycles and for entropy changes on paths the textbook never draws. The integrals are unavoidable.",
    engineering: "Heat engines, refrigeration cycles and compressors are specified by their P–V and T–s diagrams — both integral quantities.",
  },
  "wave-optics": {
    algebra: "Fringe spacing follows from Δ = d sin θ and the small-angle approximation, giving β = λD/d in three lines.",
    algebraLatex: "\\beta = \\frac{\\lambda D}{d}",
    calculus: "The intensity pattern is the squared modulus of a phasor sum — an integral over the aperture. Only this route explains single-slit diffraction, the missing orders and the envelope.",
    calculusLatex: "I(\\theta) \\propto \\left|\\int e^{i\\phi(x)}\\,dx\\right|^2",
    olympiad: "Diffraction gratings with missing orders, thin-film interference with phase shifts, and resolution limits all require the phasor integral.",
    engineering: "Diffraction sets the resolution limit of every camera, telescope and lithography machine. The integral is the design tool.",
  },
  photoelectric: {
    algebra: "Einstein's equation eV₀ = hν − φ explains the threshold, the linearity and the intensity independence in one line.",
    algebraLatex: "eV_0 = h\\nu - \\phi",
    calculus: "Not strictly needed — this is genuinely a quantum postulate, not a calculus result. The honest answer is that this chapter is where the algebraic route is complete.",
    olympiad: "Olympiad problems combine the photoelectric equation with de Broglie wavelengths and photon flux, which is arithmetic plus care with units.",
    engineering: "Photomultipliers, solar cells and photodetectors are specified by quantum efficiency, which comes directly from this relation.",
  },
  gravitation: {
    algebra: "For a circular orbit, equating gravitational and centripetal force gives v = √(GM/r) and T² ∝ r³.",
    algebraLatex: "v = \\sqrt{GM/r},\\quad T^2 = \\frac{4\\pi^2 r^3}{GM}",
    calculus: "Elliptical orbits, escape velocity and the potential of a shell need integration: U = −∫F dr and Kepler's laws follow from the differential equation of the orbit.",
    calculusLatex: "U = -\\frac{GMm}{r},\\quad v_{esc} = \\sqrt{2GM/R}",
    olympiad: "Orbit-shape problems, transfer trajectories and gravitational binding energy are integral problems. The virial theorem is the shortcut worth knowing.",
    engineering: "Mission design is numerical integration of the two-body problem, with the vis-viva equation as the first sanity check.",
  },
  electrostatics: {
    algebra: "Coulomb's law plus superposition answers any finite set of point charges, one pair at a time.",
    algebraLatex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}",
    calculus: "Continuous charge distributions require E = ∫dE, and Gauss's law in integral form turns a hard integral into a trivial one whenever symmetry allows.",
    calculusLatex: "\\vec E = \\frac{1}{4\\pi\\varepsilon_0}\\int\\frac{dq\\,\\hat r}{r^2},\\quad \\oint\\vec E\\cdot d\\vec A = \\frac{Q_{enc}}{\\varepsilon_0}",
    olympiad: "Field of a ring, disc, hemispherical shell or a non-uniform rod — all integral problems, and all standard olympiad fare.",
    engineering: "Field solvers (FEM, boundary element) discretise exactly these integrals; understanding the analytic case is how you sanity-check the software.",
  },
  "magnetic-effects": {
    algebra: "F = qv×B and F = BIL sin θ handle point charges and straight wires. The right-hand rule does the rest.",
    algebraLatex: "\\vec F = q\\vec v\\times\\vec B,\\quad F = BIL\\sin\\theta",
    calculus: "The field of an arbitrary current loop needs the Biot–Savart integral, and Ampère's law needs it in line-integral form.",
    calculusLatex: "d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2},\\quad \\oint\\vec B\\cdot d\\vec l = \\mu_0 I_{enc}",
    olympiad: "Field on the axis of a solenoid or a rotating charged ring are standard olympiad integrals; the magnetic dipole moment generalises them.",
    engineering: "Motor and actuator design is field computation — the magnetic circuit analogy is Ampère's law applied to iron.",
  },
  "emi": {
    algebra: "Faraday's law as ε = −dΦ/dt works for a rod sliding on rails and for a coil rotating at constant speed.",
    algebraLatex: "\\varepsilon = -\\frac{d\\Phi}{dt}",
    calculus: "The general statement is a line integral of E around a loop equal to the surface integral of ∂B/∂t — which is what makes induction a field law rather than a circuit rule.",
    calculusLatex: "\\oint\\vec E\\cdot d\\vec l = -\\frac{d}{dt}\\int\\vec B\\cdot d\\vec A",
    olympiad: "Induced fields in moving conductors, eddy currents and non-uniform magnetic fields are where the algebraic form breaks down.",
    engineering: "Transformers, generators and induction motors are all designed from the flux-linkage derivative, and losses are eddy-current losses.",
  },
  "quantum-intro": {
    algebra: "The de Broglie relation and the infinite-well energies are quotable results — you can use them without ever writing a differential equation.",
    algebraLatex: "\\lambda = h/p,\\quad E_n = \\frac{n^2h^2}{8mL^2}",
    calculus: "The well energies are derived by solving −(ħ²/2m)ψ'' = Eψ with ψ(0) = ψ(L) = 0. Without that, quantisation looks like a rule rather than a consequence of boundary conditions.",
    calculusLatex: "-\\frac{\\hbar^2}{2m}\\psi'' = E\\psi,\\quad \\psi_n = \\sqrt{\\tfrac2L}\\sin\\frac{n\\pi x}{L}",
    olympiad: "Expectation values, probability densities and the uncertainty principle are all integral statements about ψ.",
    engineering: "Quantum wells, tunnelling and semiconductor band structure come from exactly this eigenvalue problem.",
  },
};

const GENERIC: Pair = {
  algebra: "At the algebraic level the chapter's relations can be applied to a single configuration, with all quantities held constant.",
  calculus: "At the calculus level the same relations become integrals or differential equations, which is what allows varying quantities and arbitrary shapes.",
  olympiad: "The olympiad route asks which quantity is conserved or extremal, then uses the differential form only when the algebraic one fails.",
  engineering: "The engineering route asks for the numerical value with an error bar, which is the integral form evaluated on a real geometry.",
};

export function approachesFor(ch: Chapter): Approach[] {
  const p = PAIRS[ch.id] ?? GENERIC;
  const f = ch.formulas[0];
  return [
    {
      id: "intuitive",
      name: "Intuition first",
      tag: "no symbols",
      needs: "nothing",
      body: `${ch.blurb} Before any equation: ${ch.ideas[0]}`,
      note: "If you cannot say this in one sentence without symbols, the equations will not stick.",
    },
    {
      id: "algebra",
      name: "Without calculus",
      tag: "Class 10–12 · JEE Main",
      needs: "algebra, trigonometry",
      body: p.algebra,
      latex: p.algebraLatex,
      note: "This is the level the board exam tests, and it is complete for the cases it covers.",
    },
    {
      id: "calculus",
      name: "With calculus",
      tag: "Class 11–12 · JEE Adv",
      needs: "differentiation, integration",
      body: p.calculus,
      latex: p.calculusLatex ?? f?.latex,
      note: "This is the level that survives a change of conditions — which is what exams actually test.",
    },
    {
      id: "olympiad",
      name: "Olympiad route",
      tag: "NSEP → IPhO",
      needs: "conservation laws, estimation",
      body: p.olympiad,
      note: "Olympiad problems are chosen to break the algebraic route. Recognise the break early.",
    },
    {
      id: "engineering",
      name: "Engineering view",
      tag: "University · applied",
      needs: "numerical methods",
      body: p.engineering,
      note: "Same physics, different question: not 'what is the answer' but 'how sensitive is it to the inputs'.",
    },
  ];
}
