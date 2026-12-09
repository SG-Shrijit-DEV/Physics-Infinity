import type { MCQ } from "./mcqs";

/* ────────────────────────────────────────────────────────────────
   Hand-authored depth items — batch C (stage 8, "Hard").

   Batches A and B gave every chapter a bespoke stage-7 item. This batch goes
   to the chapters that still had only their original three items, and puts a
   quantitative-but-conceptual question into the hard stage: one clean piece of
   reasoning, four options, each a mistake a strong student actually makes.
   ──────────────────────────────────────────────────────────────── */

type Row = Omit<MCQ, "id">;

export const RAW_DEPTH_C: Row[] = [
  {
    chapterId: "error-analysis", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A resistance is found from $R = V/I$ with $V = 10.0 \\pm 0.1\\ \\mathrm{V}$ and $I = 2.00 \\pm 0.02\\ \\mathrm{A}$. What is the percentage error in $R$?",
    options: ["2%", "1%, because the errors partly cancel", "0.5%, because $I$ is in the denominator", "20%, because the relative errors multiply"],
    answer: 0,
    solution:
      "For a quotient the fractional errors add: $0.1/10 + 0.02/2 = 1\\% + 1\\% = 2\\%$. Subtraction is what makes errors partly cancel, not division — and dividing by a small quantity is exactly when the relative error hurts most.",
    concept: "propagation of errors",
  },
  {
    chapterId: "centre-of-mass", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A uniform disc of radius $R$ has a circular hole of radius $R/2$ cut out, with the hole's centre at $R/2$ from the disc's centre. Where is the centre of mass of what remains?",
    options: ["$R/6$ from the centre, on the side away from the hole", "$R/2$ from the centre, towards the hole", "$R/4$ from the centre, away from the hole", "At the centre — cutting a hole cannot move it"],
    answer: 0,
    solution:
      "Treat the hole as negative mass. The remainder has area $\\tfrac34$ of the disc, and the missing piece sits at $R/2$, so $x_{cm} = \\dfrac{0 - \\tfrac14 \\cdot \\tfrac{R}{2}}{\\tfrac34} = -\\dfrac{R}{6}$: the centre of mass moves $R/6$ *away* from the hole. Removing mass always shifts the centre of mass away from what was removed — the intuition that it moves toward the hole (or not at all) is the trap.",
    concept: "centre of mass with negative mass",
  },
  {
    chapterId: "elasticity", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A wire stretches by 1 mm under a load. A second wire of the same material has twice the length and twice the diameter, and carries the same load. Its extension is:",
    options: ["0.5 mm — twice the length but four times the area", "1 mm, because the material and the load are the same", "2 mm, because it is twice as long", "0.25 mm, because the area grows as the square of the diameter"],
    answer: 0,
    solution:
      "$\\Delta L = FL/(AY)$. Doubling $L$ doubles the extension; doubling the *diameter* quadruples the area and quarters it. The two effects give $\\tfrac{2}{4} = \\tfrac12$, so the extension is 0.5 mm. Watching only the length gives 2 mm, and watching only the area gives 0.25 mm — the question is there to make you apply both.",
    concept: "extension of a wire",
  },
  {
    chapterId: "fluid-statics", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A block floats in water with $\\tfrac34$ of its volume submerged. In a liquid of density $1.5\\ \\mathrm{g/cm^3}$ the same block will:",
    options: ["float with half its volume submerged", "sink to the bottom", "float with three quarters submerged, as before", "float with one third submerged"],
    answer: 0,
    solution:
      "Floating means the displaced mass equals the block's mass: $\\rho_b V = \\rho_L V_{sub}$. From water, $\\rho_b = 0.75\\ \\mathrm{g/cm^3}$; dividing by $1.5$ gives a submerged fraction of $\\tfrac12$. The submerged *fraction* is density ratio, not a fixed property of the block.",
    concept: "fraction submerged",
  },
  {
    chapterId: "fluid-dynamics", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "Water flows through a horizontal pipe that narrows to half its area. What happens to the pressure in the narrow section?",
    options: ["It falls, because the speed doubles and Bernoulli gives $P + \\tfrac12\\rho v^2 = $ const", "It rises, because the water is squeezed", "It is unchanged, since the pipe is horizontal", "It falls to exactly zero"],
    answer: 0,
    solution:
      "Continuity gives $v_2 = 2v_1$; Bernoulli along a horizontal streamline then gives $P_2 = P_1 - \\tfrac32\\rho v_1^2$, so the pressure drops. 'Squeezing raises the pressure' is the intuitive but wrong picture: it is the *speed* that rises, and the pressure pays for it.",
    concept: "Bernoulli and continuity",
  },
  {
    chapterId: "kinetic-theory", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "An ideal gas is heated at constant volume. Which statement about its molecules is correct?",
    options: ["Their mean speed rises while the collision rate with the walls rises too", "Their mean speed rises but the pressure is unchanged", "Their mean speed is unchanged; only the collision rate rises", "Their mean kinetic energy falls as the gas expands"],
    answer: 0,
    solution:
      "$v_{rms} \\propto \\sqrt{T}$, so heating raises the speed; at fixed volume the pressure rises both because each molecule carries more momentum and because the wall is hit more often. Claiming a speed change with unchanged pressure confuses constant *volume* with constant *pressure*.",
    concept: "kinetic picture of an ideal gas",
  },
  {
    chapterId: "heat-transfer", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "Two rods of the same length and area, thermal conductivities $K$ and $2K$, are joined end to end between 100 °C and 0 °C. The junction temperature is:",
    options: ["33.3 °C", "50 °C", "66.7 °C", "25 °C"],
    answer: 0,
    solution:
      "In series the same heat current flows in both rods: $K(100 - T) = 2K(T - 0)$, so $T = 100/3 \\approx 33.3$ °C. The junction sits nearer the cold end because the better conductor drops less temperature across it — the average, 50 °C, is the answer for equal conductivities only.",
    concept: "thermal resistance in series",
  },
  {
    chapterId: "electric-potential", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A charge moves along an equipotential surface. What is true?",
    options: ["No work is done by the electric field, and the field is perpendicular to the surface", "The field is zero everywhere on the surface", "The charge must be at rest", "Work is done, but the potential energy is unchanged"],
    answer: 0,
    solution:
      "$W = -q\\Delta V = 0$ along an equipotential, and since $\\mathbf{E} = -\\nabla V$ points along the steepest change, it must be normal to the surface. The field is perpendicular, not zero — a point where $E = 0$ is a special place where equipotentials cross or shrink to a point.",
    concept: "equipotential surfaces",
  },
  {
    chapterId: "capacitance", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A charged capacitor is disconnected from its battery, then a dielectric of constant $K$ is inserted. What happens to the stored energy?",
    options: ["It falls by a factor of $K$", "It rises by a factor of $K$", "It is unchanged", "It rises by $K^2$"],
    answer: 0,
    solution:
      "With the battery off, $Q$ is fixed: $U = Q^2/2C$ and $C$ rises to $KC$, so $U$ falls by $K$. With the battery *on*, $V$ is fixed and $U = \\tfrac12CV^2$ *rises* by $K$. The two cases differ only in what is held constant — which is why the question must say which.",
    concept: "energy stored in a capacitor",
  },
  {
    chapterId: "ohms-law-circuits", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A cell of EMF 12 V and internal resistance 2 Ω drives a 4 Ω resistor. What is the terminal voltage?",
    options: ["8 V", "12 V", "4 V", "6 V"],
    answer: 0,
    solution:
      "Current $I = 12/(2+4) = 2$ A; the internal drop is $2 \\times 2 = 4$ V, so the terminal voltage is $12 - 4 = 8$ V. Quoting 12 V is the classic error: EMF is the open-circuit voltage, not what the cell delivers under load.",
    concept: "terminal voltage",
  },
  {
    chapterId: "magnetic-effects", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A charged particle enters a uniform magnetic field with its velocity at 30° to the field. Its path is:",
    options: ["A helix — circular in the perpendicular plane, uniform along the field", "A circle perpendicular to the field", "A parabola", "A straight line, because the force is zero"],
    answer: 0,
    solution:
      "Only the perpendicular component generates a force, so it produces circular motion at the cyclotron frequency; the parallel component is untouched and gives constant drift along $\\mathbf{B}$. Radius uses $v\\sin\\theta$, pitch uses $v\\cos\\theta$ — mixing the two components is the usual mistake.",
    concept: "motion in a magnetic field",
  },
  {
    chapterId: "alternating-current", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "In a purely inductive AC circuit, the current:",
    options: ["Lags the voltage by 90° and consumes no net power", "Leads the voltage by 90°", "Is in phase with the voltage", "Lags by 45° and dissipates $VI/2$"],
    answer: 0,
    solution:
      "For an inductor $V = L\\,di/dt$ peaks before the current, so current lags by $\\pi/2$; the average of $\\sin\\theta\\cos\\theta$ over a cycle is zero, so the power factor is zero and no net energy is dissipated. Leading by 90° is the capacitor's behaviour.",
    concept: "phase in reactive circuits",
  },
  {
    chapterId: "em-waves", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "An electromagnetic wave travels in the $+x$ direction with $\\mathbf{E}$ along $+y$. Which way does the energy flow, and along which axis is $\\mathbf{B}$?",
    options: ["Along $+x$, with $\\mathbf{B}$ along $+z$, since $\\mathbf{E}\\times\\mathbf{B}$ must point along the propagation", "$\\mathbf{B}$ along $+z$, energy along $+y$", "$\\mathbf{B}$ along $+x$, energy along $+z$", "$\\mathbf{B}$ along $-z$, energy along $+x$"],
    answer: 0,
    solution:
      "The Poynting vector $\\mathbf{S} = \\mathbf{E}\\times\\mathbf{B}/\\mu_0$ gives the energy direction, so $\\hat y \\times \\hat z = \\hat x$: $\\mathbf{B}$ is along $+z$. Choosing $-z$ flips the cross product and would send the energy backwards — a single sign error that reverses the physics.",
    concept: "transverse wave geometry",
  },
  {
    chapterId: "wave-optics", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A Young's double-slit apparatus is immersed in water ($n = 4/3$). The fringe width becomes:",
    options: ["Three quarters of its value in air", "Four thirds of its value in air", "Unchanged, because the geometry is unchanged", "Zero — interference stops in a medium"],
    answer: 0,
    solution:
      "$\\beta = \\lambda D/d$ and $\\lambda_{water} = \\lambda_{air}/n$, so $\\beta$ shrinks by $4/3$ to $\\tfrac34$ of its air value. The geometry is identical — what changed is the wavelength inside the medium, which is exactly why a wavelength measurement can find $n$.",
    concept: "fringe width in a medium",
  },
  {
    chapterId: "photoelectric", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "The intensity of light on a photocathode is doubled at fixed frequency, above threshold. What changes?",
    options: ["The saturation photocurrent doubles; the stopping potential is unchanged", "The stopping potential doubles", "Both the current and the stopping potential double", "Neither changes, because the work function is fixed"],
    answer: 0,
    solution:
      "Intensity sets the number of photons per second, so the current doubles. The stopping potential measures the *maximum kinetic energy* of a single electron, fixed by $h\\nu - \\phi$, so it does not move. That independence is the evidence for photons — a wave picture would predict a larger electron energy.",
    concept: "intensity vs frequency",
  },
  {
    chapterId: "atoms", stage: 8, difficulty: 4, exam: "jee-adv",
    q: "A hydrogen atom in $n = 4$ drops to $n = 2$. How many spectral lines can the whole cascade emit, and which series does the last step belong to?",
    options: ["6 possible lines from $n = 4$; the final step is a Balmer line", "3 lines; the final step is a Lyman line", "1 line; only $4 \\to 2$ is allowed", "4 lines; all are Balmer lines"],
    answer: 0,
    solution:
      "From $n = 4$ the possible downward transitions are $4\\to3, 4\\to2, 4\\to1, 3\\to2, 3\\to1, 2\\to1$ — six, of which one is the $4\\to2$ direct step. Anything ending on $n = 2$ is Balmer (visible); ending on $n = 1$ is Lyman (ultraviolet), so 'all Balmer' is the trap.",
    concept: "hydrogen spectral series",
  },
];
