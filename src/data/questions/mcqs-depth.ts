import type { MCQ } from "./mcqs";

/* ────────────────────────────────────────────────────────────────
   Hand-authored depth items — stage 7 (Conceptual Depth).

   These are written one at a time, not generated. Every option is a
   statement a student could plausibly believe; the keyed explanation says
   why the tempting one is wrong, which is the thing that actually moves a
   learner. Each item was written against the chapter's own physics.
   ──────────────────────────────────────────────────────────────── */

type Row = Omit<MCQ, "id">;

export const RAW_DEPTH: Row[] = [
  /* ── Foundations ── */
  {
    chapterId: "units-dimensions", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A student checks a formula and finds both sides have dimensions of force. What has been proven?",
    options: [
      "That the formula is dimensionally consistent — not that it is correct",
      "That the formula is correct",
      "That the formula cannot be missing a dimensionless factor",
      "Nothing at all, because dimensions are arbitrary",
    ],
    answer: 0,
    solution:
      "Dimensional consistency is necessary, not sufficient. It cannot detect a missing factor of 2, π, sin θ or any dimensionless function, and it cannot tell you the difference between force and torque (same dimensions, different physics). Consistency rules a formula out; it never rules one in.",
    concept: "limits of dimensional analysis",
  },
  {
    chapterId: "error-analysis", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A quantity is the product of two measurements each known to ±1%. What is the worst-case error in the product?",
    options: ["±2%, because fractional errors add for products", "±1%, because the errors cancel", "±√2%, because they combine in quadrature", "±0.5%, because the product averages them"],
    answer: 0,
    solution:
      "For a product, the fractional errors add: Δz/z = Δa/a + Δb/b. Random, independent errors of the same size would add in quadrature (√2 %) — that is the statistical case, and it is smaller. Worst case is the arithmetic sum, which is why it is called the maximum error.",
    concept: "propagation of errors",
  },
  {
    chapterId: "math-trigonometry", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Why is tan θ ≈ θ only usable in radians, and never in degrees?",
    options: [
      "Because the approximation comes from the arc length s = Rθ, and that relation requires θ in radians",
      "Because degrees are not a real unit",
      "Because the numerator of tan θ is defined in radians",
      "It is usable in degrees as long as θ is below 5°",
    ],
    answer: 0,
    solution:
      "The whole small-angle family (sin θ ≈ θ ≈ tan θ) comes from comparing a chord with an arc: s = Rθ holds only when θ is measured as arc length over radius, i.e. radians. Put 1° into the formula and you get 1 instead of 0.01745 — a factor of 57.",
    concept: "small-angle approximation",
  },
  {
    chapterId: "vectors", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Two vectors have equal magnitudes. Their resultant has the same magnitude as each. What is the angle between them?",
    options: ["120°", "90°", "60°", "180°"],
    answer: 0,
    solution:
      "R² = a² + a² + 2a²cos θ = a² ⇒ 2a²(1 + cos θ) = a² ⇒ cos θ = −1/2 ⇒ θ = 120°. At 60° the resultant is a√3; at 90° it is a√2; at 180° it is zero.",
    concept: "vector addition",
  },

  /* ── Mechanics ── */
  {
    chapterId: "kinematics-1d", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A ball is thrown up and returns to the thrower. At the top of its flight, what are its velocity and acceleration?",
    options: [
      "Velocity zero, acceleration g downward",
      "Velocity zero, acceleration zero",
      "Velocity g, acceleration zero",
      "Velocity zero, acceleration g upward",
    ],
    answer: 0,
    solution:
      "At the highest point the velocity momentarily vanishes, but gravity does not switch off — the acceleration is still g downward throughout the flight. If acceleration were zero there, the ball would hang in the air forever. This is the single most common confusion in vertical motion.",
    concept: "acceleration at the turning point",
  },
  {
    chapterId: "newtons-laws", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A book rests on a table. Which statement about the normal force is correct?",
    options: [
      "It is not a reaction to the book's weight; it is the table's response, and the pair to the book's weight acts on the Earth",
      "It is the Newton's-third-law reaction to the book's weight",
      "It is always equal to mg, whatever else acts on the book",
      "It exists only when the book is moving",
    ],
    answer: 0,
    solution:
      "Newton's third law pairs act on different bodies and are of the same type. The reaction to the book's weight (Earth pulls book) is the book pulling Earth — not the normal force. The normal force is a contact force; if you press down on the book, N rises above mg.",
    concept: "third law pairing",
  },
  {
    chapterId: "friction", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A block is at rest on a rough horizontal floor and nothing pushes it. What is the friction force on it?",
    options: ["Zero", "μsN", "μkN", "mg"],
    answer: 0,
    solution:
      "Static friction is self-adjusting: it takes exactly the value needed to prevent sliding, up to a maximum μsN. With no applied force, the needed value is zero. Substituting μsN by reflex is the classic error — it is the maximum, not the actual value.",
    concept: "static friction is self-adjusting",
  },
  {
    chapterId: "work-energy-power", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A man walks across a room carrying a heavy suitcase at constant height. How much work does he do on the suitcase?",
    options: [
      "Zero — the force he exerts is perpendicular to the motion",
      "mgh, where h is the height of the suitcase",
      "μmgd, where d is the distance walked",
      "Equal to the kinetic energy of the suitcase",
    ],
    answer: 0,
    solution:
      "Work is F·d = Fd cos θ. The force supporting the suitcase is vertical; the displacement is horizontal, so cos 90° = 0. He does no work on the suitcase — his muscles burn because they are doing internal work, not work on the load. Also, at constant speed ΔK = 0, so the net work must be zero anyway.",
    concept: "work requires a component along the displacement",
  },
  {
    chapterId: "circular-motion", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A car drives at constant speed around a flat circular track. Which is true?",
    options: [
      "Its speed is constant but its velocity and acceleration are not; the net force points to the centre",
      "Its acceleration is zero because the speed is constant",
      "Its acceleration points forward, along the velocity",
      "The net force is zero because the motion is uniform",
    ],
    answer: 0,
    solution:
      "Velocity is a vector: its direction changes continuously, so there is an acceleration — the centripetal one, of magnitude v²/r, pointing at the centre. Nothing points 'forward'; if the net force vanished, the car would leave the circle along the tangent.",
    concept: "uniform circular motion",
  },
  {
    chapterId: "momentum-collisions", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "In a perfectly inelastic collision between two blocks, which quantity is definitely conserved?",
    options: ["Momentum, but not kinetic energy", "Kinetic energy, but not momentum", "Both", "Neither"],
    answer: 0,
    solution:
      "With no external impulse, total momentum is conserved. Kinetic energy is not: the blocks stick together and the lost energy goes into heat, sound and deformation. In any collision where objects stick, expect a measurable KE loss — that is the signature, not a mistake.",
    concept: "conservation laws in collisions",
  },
  {
    chapterId: "rotation", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A skater pulls her arms in while spinning on frictionless ice. Angular speed rises. What actually drove the change?",
    options: [
      "Conservation of angular momentum: I fell, so ω had to rise",
      "She applied an external torque by pulling her arms",
      "Centrifugal force pushed her arms inward and spun her faster",
      "Her moment of inertia rose, so ω rose",
    ],
    answer: 0,
    solution:
      "Pulling the arms in is an internal action; it can do work (raising K = L²/2I) but cannot change L, because there is no external torque. ω = L/I, so shrinking I raises ω. Note the energy came from the work her muscles did, not from a torque on the skater.",
    concept: "angular momentum vs energy",
  },
  {
    chapterId: "gravitation", stage: 7, difficulty: 4, exam: "nsep",
    q: "A satellite in a circular orbit is given a small kick along its direction of motion. What happens?",
    options: [
      "It moves into an elliptical orbit; its next favourite point is the opposite side of the ellipse",
      "It spirals outward in a circle of larger radius",
      "It immediately escapes if the kick is forward",
      "It stays in the same circular orbit but faster",
    ],
    answer: 0,
    solution:
      "A prograde kick raises the speed at that point, which becomes perigee of an ellipse — the orbit is not a circle any more, and the satellite climbs to a higher apogee on the far side. Escape needs the speed to reach √2 times circular; a small kick is nowhere near that.",
    concept: "orbit perturbations",
  },
  {
    chapterId: "shm", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "In SHM, where is the acceleration greatest and the speed smallest?",
    options: ["At maximum displacement (the turning points)", "At the mean position", "At half the amplitude", "It is the same everywhere"],
    answer: 0,
    solution:
      "a = −ω²x, so acceleration is largest where |x| is largest — the extremes — and that is exactly where the velocity passes through zero before reversing. At the mean position it is the reverse: speed maximum, acceleration zero. Exam questions love this swap.",
    concept: "phase relationships in SHM",
  },
  {
    chapterId: "waves", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A wave travels along a string. What is moving along the string, and what is not?",
    options: [
      "Energy and phase travel; the string material oscillates about a fixed mean position",
      "The string material travels along with the wave",
      "Only the string material moves; energy stays put",
      "Neither energy nor material moves; only the shape is an illusion",
    ],
    answer: 0,
    solution:
      "A wave transports energy and phase without net transport of matter. Each element of string oscillates transversely about its own equilibrium point. Confusing the two leads to the wrong answer on every question about reflection, standing waves and dispersion.",
    concept: "what a wave transports",
  },

  /* ── Thermal & fluids ── */
  {
    chapterId: "fluid-statics", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A block floats in water. A second identical block is placed on top, and the first still floats. What happened to the buoyant force?",
    options: [
      "It increased, because the displaced volume increased",
      "It stayed the same, because the block is the same block",
      "It decreased, because the block sank deeper and lost pressure",
      "It stayed the same, because buoyancy depends only on the fluid",
    ],
    answer: 0,
    solution:
      "Buoyancy equals the weight of displaced fluid. Floating means F_b = total weight, so doubling the load requires twice the displaced volume — the block sits deeper. Nothing about the fluid changed; the displaced volume did.",
    concept: "Archimedes' principle",
  },
  {
    chapterId: "thermodynamics", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A gas is taken through a closed cycle and returns to its starting state. What is true of Q, W and ΔU over the full cycle?",
    options: [
      "ΔU = 0, but Q = W ≠ 0 in general",
      "Q = 0 because the cycle is closed",
      "ΔU ≠ 0 because heat was exchanged",
      "Q = W = 0 always for a closed cycle",
    ],
    answer: 0,
    solution:
      "Internal energy is a state function: same start and end state, so ΔU = 0 over a cycle. Hence Q = W — the net heat in equals the net work out, and that net work is the area enclosed by the cycle on a pV diagram. For an engine that area is positive; reverse the cycle and it becomes a refrigerator.",
    concept: "cycles and state functions",
  },
  {
    chapterId: "heat-transfer", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Two rods of the same material and length, one twice as thick as the other, carry heat between the same two reservoirs. How do the heat currents compare?",
    options: ["The thicker rod carries four times the current", "Twice", "The same", "Half"],
    answer: 0,
    solution:
      "H = kAΔT/L, and A = πr². Doubling the radius quadruples the area, hence four times the current. This is why thick copper busbars stay cool while a thin wire of the same metal gets hot.",
    concept: "conduction and geometry",
  },

  /* ── Electricity ── */
  {
    chapterId: "electrostatics", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A charged insulator and a charged conductor are both placed in an external field. What is the difference?",
    options: [
      "Inside the conductor the net field is zero; inside the insulator it is not",
      "The field is zero inside both",
      "The field is zero inside neither",
      "The conductor has no free charges, so nothing changes",
    ],
    answer: 0,
    solution:
      "Conductors have free charges that rearrange until the internal field vanishes (that is the definition of electrostatic equilibrium). In an insulator the charges are bound, so the external field penetrates and only partially cancels. That single difference explains shielding, Faraday cages and why capacitors need a dielectric.",
    concept: "conductors in electrostatic equilibrium",
  },
  {
    chapterId: "capacitance", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A charged capacitor is disconnected from its battery and then a dielectric is inserted. Which quantity stays the same?",
    options: ["Charge on the plates", "Voltage across the plates", "Stored energy", "Electric field between the plates"],
    answer: 0,
    solution:
      "Isolated plates cannot lose charge, so Q is fixed. Inserting a dielectric raises C, so V = Q/C falls and the stored energy U = Q²/2C also falls (the dielectric is pulled in, doing work). It is the opposite of the case where the battery stays connected and V is held fixed.",
    concept: "isolated vs connected capacitors",
  },
  {
    chapterId: "current-electricity", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A wire is stretched to twice its length at constant volume. What happens to its resistance?",
    options: ["It quadruples", "It doubles", "It halves", "It stays the same"],
    answer: 0,
    solution:
      "R = ρL/A. At constant volume, doubling L halves A, so R scales as L² — four times. Stretching is a trap because people apply only the length factor and forget that the cross-section must shrink.",
    concept: "resistance under deformation",
  },
  {
    chapterId: "ohms-law-circuits", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Two identical bulbs are in series across a battery. One is unscrewed. What happens to the other?",
    options: ["It goes out, because the circuit is broken", "It gets brighter", "It stays the same brightness", "It flickers"],
    answer: 0,
    solution:
      "In series there is only one path. Removing one bulb breaks that path, so the current becomes zero and the second bulb goes dark — regardless of the fact that it is still physically intact. In parallel the second bulb would carry on, which is why houses are wired in parallel.",
    concept: "series vs parallel failures",
  },

  /* ── Magnetism ── */
  {
    chapterId: "magnetic-effects", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A charged particle moves parallel to a uniform magnetic field. What is the magnetic force on it?",
    options: ["Zero", "qvB", "qvB sin 45°", "It curves the path slightly"],
    answer: 0,
    solution:
      "F = qv × B, so the force vanishes when v and B are parallel. That is why a particle fired along a field line travels in a straight line, while one fired across the field circles. The angle between v and B is the whole story.",
    concept: "magnetic force direction",
  },
  {
    chapterId: "emi", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A magnet is dropped through a copper tube. Why does it fall slowly?",
    options: [
      "Changing flux induces eddy currents, whose field opposes the motion (Lenz's law)",
      "The magnet is attracted to the copper, which is magnetic",
      "Air is trapped inside the tube and cushions the fall",
      "The magnet's field makes the copper instantly radioactive",
    ],
    answer: 0,
    solution:
      "Copper is not ferromagnetic, so it cannot attract the magnet. But the moving flux induces eddy currents in the tube wall, and by Lenz's law those currents produce a field that opposes the change — that is, they brake the magnet. The energy goes into ohmic heating of the tube.",
    concept: "Lenz's law",
  },
  {
    chapterId: "alternating-current", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "In a series LCR circuit at resonance, the current is maximum. What is the power factor?",
    options: ["1, because the impedance is purely resistive and current is in phase with voltage", "0, because reactances cancel", "0.5", "It depends on the resistance"],
    answer: 0,
    solution:
      "Resonance means X_L = X_C, so Z = R and the circuit behaves purely resistively: voltage and current are in phase, cos φ = 1. Note that the power is then V_rms I_rms — a maximum. It is the reactances that cancel, not the phase.",
    concept: "resonance and power factor",
  },

  /* ── Optics ── */
  {
    chapterId: "ray-optics", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Light travels from glass into air. Which statement is true as the angle of incidence grows?",
    options: [
      "The refracted ray bends away from the normal, and beyond the critical angle it disappears entirely",
      "The refracted ray bends towards the normal until it approaches 90°",
      "The light always refracts, with the angle never reaching 90°",
      "The critical angle exists for any pair of media",
    ],
    answer: 0,
    solution:
      "Going from denser to rarer, sin θ₂ = (n₁/n₂) sin θ₁ grows faster than θ₁, so the ray bends away from the normal. When θ₂ would exceed 90° there is no transmitted ray at all — total internal reflection. Going the other way (air to glass) there is no critical angle, because the refracted angle is always smaller.",
    concept: "total internal reflection",
  },
  {
    chapterId: "wave-optics", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "In Young's double-slit experiment the whole apparatus is immersed in water. What happens to the fringe width?",
    options: [
      "It decreases, because the wavelength in water is shorter",
      "It increases, because light slows down in water",
      "It is unchanged, because the geometry has not changed",
      "The fringes disappear completely",
    ],
    answer: 0,
    solution:
      "β = λD/d, and in water λ shrinks by the refractive index (λ/n), so the fringes narrow. The pattern survives — interference is still interference — but the geometry changes. Slower light does not mean wider fringes; shorter wavelength does.",
    concept: "fringe width and medium",
  },
  {
    chapterId: "photoelectric", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "The intensity of the incident light is doubled, the frequency unchanged. What happens to the stopping potential?",
    options: ["It is unchanged; only the photocurrent grows", "It doubles", "It halves", "It rises as √2"],
    answer: 0,
    solution:
      "Stopping potential depends on the maximum kinetic energy of a single electron: eV₀ = hν − φ. Frequency sets the per-photon energy; intensity only sets how many photons arrive. Doubling intensity doubles the saturation current and leaves V₀ exactly where it was — the cleanest test that light is quantised.",
    concept: "intensity vs frequency",
  },
  {
    chapterId: "atoms", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Why do hydrogen's spectral lines converge to a limit at high n?",
    options: [
      "The energy levels crowd together as n grows, so transitions between adjacent high levels differ less and less",
      "The electron moves faster and its clock slows",
      "The nucleus shrinks at high n",
      "The lines are an instrumental artefact",
    ],
    answer: 0,
    solution:
      "E_n = −13.6/n² eV. Spacing between levels goes as 1/n², so consecutive transitions at large n approach zero energy difference, i.e. a series limit. Beyond that limit lies the continuum: the electron is free and the spectrum becomes continuous.",
    concept: "series limit",
  },

  /* ── Advanced ── */
  {
    chapterId: "relativity", stage: 7, difficulty: 4, exam: "inpho",
    q: "A rod flies past you at 0.8c along its length. Which is the correct description of what you measure?",
    options: [
      "Its length is contracted to 60% of its proper length",
      "Its length is expanded, because the clock on the rod runs slow",
      "Its length is unchanged; only its mass increases",
      "It is contracted in every direction, including across its width",
    ],
    answer: 0,
    solution:
      "L = L₀/γ with γ = 1/√(1 − 0.64) = 1.667, giving 0.6 L₀. Contraction is only along the direction of motion — transverse dimensions are untouched. 'Mass increasing' is an outdated way of speaking; what actually grows is the relativistic momentum and energy.",
    concept: "length contraction",
  },
  {
    chapterId: "quantum-intro", stage: 7, difficulty: 4, exam: "inpho",
    q: "An electron is confined to a box of width L. The box is halved. What happens to its ground-state energy?",
    options: ["It quadruples", "It doubles", "It halves", "It is unchanged"],
    answer: 0,
    solution:
      "E₁ = π²ħ²/2mL² ∝ 1/L². Halving L multiplies the energy by four. This is the essence of quantum confinement: tighter box, higher zero-point energy — the reason a quantum dot's colour depends on its size.",
    concept: "quantum confinement",
  },

  /* ── Second batch: the chapters students actually get stuck on ── */
  {
    chapterId: "kinematics-2d", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Two projectiles are launched at 30° and 60° with the same speed. Which statement is correct?",
    options: [
      "They have the same range but different maximum heights and flight times",
      "They have the same range, height and time",
      "They have different ranges; the 60° one goes further",
      "The 30° one stays in the air longer",
    ],
    answer: 0,
    solution:
      "Range depends on sin 2θ, and sin 60° = sin 120°, so complementary angles give equal ranges. Height depends on sin²θ and time on sin θ, both of which are larger for the steeper launch. Complementary angles are a range-only symmetry.",
    concept: "complementary launch angles",
  },
  {
    chapterId: "centre-of-mass", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A firecracker explodes in mid-air. What happens to the centre of mass of the fragments?",
    options: [
      "It continues on exactly the same parabolic path, because the explosion is internal",
      "It stops, because the explosion cancels the motion",
      "It moves straight up, because the fragments fly outward",
      "It jumps to the heaviest fragment",
    ],
    answer: 0,
    solution:
      "Internal forces cannot change the momentum of the system, so the centre of mass obeys the same equation as before the blast: projectile motion. Individual fragments scatter, but the mass-weighted average keeps falling along the original parabola. This is why the centre of mass is worth computing at all.",
    concept: "centre of mass under internal forces",
  },
  {
    chapterId: "elasticity", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A wire and a thick rod are made of the same steel and carry the same load. Which stretches more?",
    options: ["The wire, because the same force is spread over a much smaller area", "The rod, because it has more material", "Both stretch equally, since the material is identical", "Neither stretches; steel is rigid"],
    answer: 0,
    solution:
      "Extension is ΔL = FL/AY. Same F, same Y, but the wire's A is far smaller, so its stress and strain are far larger. Material determines Y; geometry determines the response — the same steel behaves completely differently as a wire and as a girder.",
    concept: "stress vs force",
  },
  {
    chapterId: "fluid-dynamics", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Water flows horizontally through a pipe that narrows. What happens to the pressure in the narrow section?",
    options: [
      "It falls, because the speed rises and Bernoulli's equation holds along a streamline",
      "It rises, because the water is being squeezed",
      "It stays the same, because the pipe is horizontal",
      "It rises, because the mass flow must increase",
    ],
    answer: 0,
    solution:
      "Continuity forces the speed up in the narrow part; Bernoulli then says p + ½ρv² is constant along the streamline, so higher v means lower p. This is counter-intuitive — squeezing does not raise pressure in a flowing fluid — and it is the principle behind the Venturi meter and airplane lift.",
    concept: "Bernoulli's principle",
  },
  {
    chapterId: "surface-tension", stage: 7, difficulty: 4, exam: "nsep",
    q: "Two soap bubbles of radii r and 2r are connected by a tube. What happens?",
    options: [
      "The small bubble shrinks and the large one grows, because pressure is higher inside the smaller bubble",
      "They come to a stable equilibrium at equal radii",
      "The large one shrinks and the small one grows",
      "Nothing; they keep their sizes",
    ],
    answer: 0,
    solution:
      "Excess pressure is 4γ/r, so the smaller bubble has the higher pressure and pushes air into the larger one. The system is unstable and runs away until the small bubble vanishes. It is the same instability that makes a cluster of bubbles merge into one bigger one.",
    concept: "excess pressure",
  },
  {
    chapterId: "kinetic-theory", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Two identical containers hold hydrogen and oxygen at the same temperature and pressure. What is the same in both?",
    options: [
      "The average translational kinetic energy per molecule",
      "The average molecular speed",
      "The number of molecules only if the masses match",
      "The density",
    ],
    answer: 0,
    solution:
      "Temperature is a direct measure of mean translational kinetic energy: (3/2)k_BT per molecule, independent of molecular mass. The rms speed, however, goes as √(T/M), so hydrogen molecules are about four times faster than oxygen ones. Same energy, different speed.",
    concept: "temperature and kinetic energy",
  },
  {
    chapterId: "gravitation", stage: 7, difficulty: 4, exam: "nsep",
    q: "An object is taken from Earth's surface to the centre of the Earth. Assuming a uniform density, what happens to g?",
    options: [
      "It falls linearly to zero at the centre",
      "It stays constant at 9.8 m/s²",
      "It grows without limit as you approach the centre",
      "It falls as 1/r²",
    ],
    answer: 0,
    solution:
      "Inside a uniform sphere, only the mass inside the current radius attracts you, so g = (4/3)πGρr — linear in r, zero at the centre. The 1/r² law applies outside. This shell theorem result is why the centre of the Earth is weightless, not infinitely heavy.",
    concept: "gravity inside a body",
  },
  {
    chapterId: "electric-potential", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "The electric field is zero at some point in space. What can you conclude about the potential there?",
    options: [
      "Nothing directly — the potential could be positive, negative or zero; only its gradient is zero",
      "The potential must be zero",
      "The potential must be a maximum in magnitude",
      "The potential must be discontinuous",
    ],
    answer: 0,
    solution:
      "E = −dV/dr: a zero field says the potential is flat there, not that it is zero. The classic example is the midpoint between two equal positive charges — E cancels, but V is clearly positive. Conversely a point can have zero potential with a large field, such as the midpoint of a dipole.",
    concept: "field and potential are different objects",
  },
  {
    chapterId: "magnetic-materials", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Why does a ferromagnet stay magnetised after the external field is removed?",
    options: [
      "Domains that were already aligned stay aligned, because domain walls are pinned by defects",
      "It keeps an internal current flowing forever",
      "Its atoms retain electric charge",
      "The external field never truly disappears",
    ],
    answer: 0,
    solution:
      "A ferromagnet is divided into domains. In an applied field, favourably oriented domains grow at the expense of others; when the field is removed, defects pin the domain walls so the alignment largely survives — that is remanence. Heating past the Curie point destroys the alignment and the magnetism.",
    concept: "domains and hysteresis",
  },
  {
    chapterId: "em-waves", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "In a plane electromagnetic wave in vacuum, what is the phase relationship between E and B?",
    options: [
      "They oscillate in phase, perpendicular to each other and to the direction of travel",
      "They are 90° out of phase",
      "They are 180° out of phase",
      "They are parallel and oscillate in phase",
    ],
    answer: 0,
    solution:
      "E and B peak together and vanish together; their magnitudes are locked in the ratio E/B = c. They are mutually perpendicular and both perpendicular to the propagation direction — which is what makes E × B point along the energy flow.",
    concept: "transverse electromagnetic waves",
  },
  {
    chapterId: "semiconductors", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A diode is reverse-biased below breakdown. Why does a small current still flow?",
    options: [
      "Thermally generated minority carriers drift across the junction",
      "The depletion layer vanishes",
      "Holes flow freely from p to n",
      "The junction behaves like a short circuit",
    ],
    answer: 0,
    solution:
      "Reverse bias widens the depletion layer, which blocks majority carriers, but it also helps minority carriers — created by thermal generation — to drift across. That gives a small, roughly voltage-independent saturation current, which is why reverse current depends strongly on temperature rather than voltage.",
    concept: "reverse saturation current",
  },
];
