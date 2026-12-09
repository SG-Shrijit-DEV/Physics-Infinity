import type { MCQ } from "./mcqs";

/* ────────────────────────────────────────────────────────────────
   Hand-authored depth items — batch D, the Challenge Arena (stage 12).

   These are not "hard chapter questions"; they are the ones that separate a
   strong JEE candidate from an olympiad one. Every one of them has a short,
   decisive argument behind it, and every wrong option is a route a good
   student genuinely takes. No item needs a computer. Difficulty 5 by design.
   ──────────────────────────────────────────────────────────────── */

type Row = Omit<MCQ, "id">;

export const RAW_DEPTH_D: Row[] = [
  /* ── Mechanics ── */
  {
    chapterId: "rotation", stage: 12, difficulty: 5, exam: "inpho",
    q: "A uniform rod stands vertically on a frictionless floor and is released from rest. As it falls, what happens to the point of contact?",
    options: [
      "It moves horizontally, because the centre of mass can only fall vertically and the rod must pivot about it",
      "It stays fixed, so the rod rotates about its base like a hinge",
      "It moves vertically upward, because the floor pushes back",
      "It stays fixed but the floor exerts a horizontal force",
    ],
    answer: 0,
    solution:
      "No external horizontal force acts, so the centre of mass falls straight down. For the base to remain the pivot it would have to stay put while the CM moves — impossible for a rigid rod. Instead the contact point slides outwards along the floor; the rod rotates about its centre of mass while the CM descends. On a rough floor, friction is exactly what supplies the horizontal force that keeps the foot fixed, which is why the two cases behave so differently.",
    concept: "falling rod, centre of mass",
  },
  {
    chapterId: "gravitation", stage: 12, difficulty: 5, exam: "ipho",
    q: "A satellite in a circular orbit is given a small tangential impulse in the direction of motion. What happens to its orbit?",
    options: [
      "The point of the burn becomes the perigee; the satellite now travels on a larger ellipse and comes back to the same point",
      "It spirals outward to a circular orbit of larger radius",
      "It continues on the same circle, only faster",
      "It re-enters the atmosphere immediately, because the extra speed cannot be shed",
    ],
    answer: 0,
    solution:
      "The burn raises the speed above circular speed, so gravity can no longer hold the new radius: the orbit becomes an ellipse with the burn point as the *nearest* point (perigee) and the satellite slowing as it climbs to apogee. It returns to the burn point every revolution. To actually circularise at a new radius you need a second burn at apogee (a Hohmann transfer) — a single impulse never produces a larger circle, which is the trap. The most counter-intuitive physical fact: speeding up initially makes the far side of the orbit *higher*, not the near side.",
    concept: "orbital transfers",
  },
  {
    chapterId: "shm", stage: 12, difficulty: 5, exam: "ipho",
    q: "A pendulum's string is slowly shortened by pulling it through the support. What stays constant at first order?",
    options: [
      "The action $E/\\omega$ — an adiabatic invariant, so the amplitude grows as the length shortens",
      "The amplitude, because the oscillation is unchanged",
      "The total energy, because no work is done",
      "The period, because $g$ is unchanged",
    ],
    answer: 0,
    solution:
      "Shortening the string is slow compared with the oscillation (adiabatic), so the action $I = E/\\omega$ is conserved: with $\\omega = \\sqrt{g/L}$ increasing, the energy must rise — the puller does work — and the angular amplitude grows like $L^{-3/4}$ while the linear amplitude shrinks. Energy is *not* conserved (you are pulling), and the amplitude is *not* constant: an adiabatic process changes the amplitude but not the action. This invariant is the standard tool for slowly varying oscillators, from pendulums to plasma loops.",
    concept: "adiabatic invariants",
  },
  {
    chapterId: "surface-tension", stage: 12, difficulty: 5, exam: "ipho",
    q: "Two soap bubbles of radii $r_1$ and $r_2$ are connected by a thin tube. What happens?",
    options: [
      "The smaller bubble empties into the larger, because a soap bubble's pressure is $4\\sigma/r$ — higher for the smaller",
      "They equalise to a common radius",
      "The larger bubble empties into the smaller",
      "Nothing — the pressures are equal because they share the tube",
    ],
    answer: 0,
    solution:
      "A soap bubble has *two* surfaces, so $\\Delta p = 4\\sigma/r$: the smaller bubble has the higher pressure and pushes air through the tube into the larger one, which grows further. The process runs away until the small bubble is a cap. The option 'they equalise to a common radius' fails because equal pressure would need equal radii — and once the radii differ, shrinking the small one raises its pressure further: the equilibrium is unstable, not shared.",
    concept: "Laplace pressure",
  },

  /* ── Electromagnetism ── */
  {
    chapterId: "emi", stage: 12, difficulty: 5, exam: "ipho",
    q: "A magnet falls through a long vertical copper tube. Its terminal motion is characterised by:",
    options: [
      "Constant terminal velocity, because the induced eddy currents produce a drag proportional to speed",
      "Free fall, because copper is not magnetic",
      "An oscillation about the tube's midpoint",
      "Acceleration that increases with time, because the induced EMF grows",
    ],
    answer: 0,
    solution:
      "The changing flux drives eddy currents whose magnetic fields oppose the motion (Lenz). The dissipative force is proportional to velocity, so $mg = bv$ gives a terminal velocity — which is why the magnet takes many seconds to fall a metre. 'Copper is not magnetic' is the classic error: the effect needs a *conductor*, not a ferromagnet, and the same physics brakes a roller coaster.",
    concept: "eddy-current drag",
  },
  {
    chapterId: "electrostatics", stage: 12, difficulty: 5, exam: "jee-adv",
    q: "Two identical conducting spheres carry charges $+Q$ and $-3Q$. They are touched together and separated. The total energy of the pair is now:",
    options: [
      "Lower than before if they were in contact during sharing — energy is dissipated in the redistribution",
      "Exactly the same, because charge is conserved",
      "Higher, because like charges ended up together",
      "Undefined, because the field changes",
    ],
    answer: 0,
    solution:
      "They share to $-Q$ each. Since the two configurations differ only in the distribution of charge and the process is a conduction process, the electrostatic energy drops: the missing energy leaves as heat and spark. Charge conservation is not energy conservation — the standard trap. If the spheres are held far apart, most of the initial energy was in the field of the $+Q$/$-3Q$ pair.",
    concept: "energy in charge sharing",
  },
  {
    chapterId: "magnetic-effects", stage: 12, difficulty: 5, exam: "ipho",
    q: "A charged particle drifts in crossed uniform $\\mathbf{E}$ and $\\mathbf{B}$ fields with $\\mathbf{E}\\perp\\mathbf{B}$. In the frame moving at $\\mathbf{v} = \\mathbf{E}\\times\\mathbf{B}/B^2$, what does the particle do?",
    options: [
      "Pure circular motion — the electric field vanishes in that frame",
      "Pure acceleration along $\\mathbf{E}$",
      "Helical motion with increasing radius",
      "Nothing at all; it is at rest",
    ],
    answer: 0,
    solution:
      "A Lorentz boost to $\\mathbf{v}_d = \\mathbf{E}\\times\\mathbf{B}/B^2$ transforms away the perpendicular electric field (for $E < cB$), leaving only $\\mathbf{B}$: the motion is a clean circle at the cyclotron frequency. In the lab frame that circle is superposed on the constant drift, which is the familiar $\\mathbf{E}\\times\\mathbf{B}$ drift. Saying 'at rest' forgets that the circular motion survives the boost.",
    concept: "E×B drift",
  },
  {
    chapterId: "alternating-current", stage: 12, difficulty: 5, exam: "jee-adv",
    q: "A series LCR circuit is driven far above resonance. The current is best described as:",
    options: [
      "Small and lagging by nearly 90°, because the inductor dominates the impedance",
      "Large and in phase, because reactances cancel",
      "Small and leading by nearly 90°, because the capacitor dominates",
      "Zero, because the circuit blocks high frequencies completely",
    ],
    answer: 0,
    solution:
      "Well above $\\omega_0$, $X_L = \\omega L$ dominates $X_C = 1/\\omega C$, so $Z \\approx \\omega L$ is large (small current) and inductive (current lags). Below resonance the roles swap and the current leads. 'Blocks completely' is the idealisation; a real circuit still passes a little, and the phase never reaches exactly 90° with resistance present.",
    concept: "off-resonance behaviour",
  },

  /* ── Thermal and statistical ── */
  {
    chapterId: "thermodynamics", stage: 12, difficulty: 5, exam: "jee-adv",
    q: "An ideal gas expands into a vacuum inside an insulated container. Which statement is correct?",
    options: [
      "Temperature is unchanged, $W = 0$, $Q = 0$, and entropy increases",
      "Temperature falls, because the gas does work on the vacuum",
      "Temperature rises, because the gas is compressed by the container",
      "Entropy is unchanged, because the process is adiabatic",
    ],
    answer: 0,
    solution:
      "Free expansion does no work (nothing to push against) and exchanges no heat (insulated), so $\\Delta U = 0$ and for an ideal gas $T$ is unchanged. Entropy nevertheless rises: the process is irreversible and the accessible volume has grown, $\\Delta S = nR\\ln(V_2/V_1) > 0$. Confusing 'adiabatic' with 'isentropic' is the trap — adiabatic only means $Q = 0$.",
    concept: "free expansion",
  },
  {
    chapterId: "advanced-thermodynamics", stage: 12, difficulty: 5, exam: "ipho",
    q: "A Carnot engine operates between 600 K and 300 K, and a second between 600 K and 200 K. Which delivers more work per unit heat absorbed, and by how much?",
    options: [
      "The second: 2/3 against 1/2 — a lower sink temperature helps more than raising the source",
      "The first, because a smaller temperature ratio is more efficient",
      "They are equal, because both have the same source",
      "The second, but only if the working substance is ideal",
    ],
    answer: 0,
    solution:
      "$\\eta = 1 - T_C/T_H$: the first gives $1 - 300/600 = 0.5$, the second $1 - 200/600 = 0.667$. Efficiency depends only on the two temperatures — never on the working substance, which is Carnot's theorem. The practical consequence (and the reason deep-sea or cryogenic cooling is so valuable) is that lowering the sink buys more than raising the source.",
    concept: "Carnot efficiency",
  },
  {
    chapterId: "advanced-thermodynamics", stage: 12, difficulty: 5, exam: "university",
    q: "One mole of gas doubles its volume isothermally and reversibly. What is $\\Delta S$ of the gas, and of the universe?",
    options: [
      "$\\Delta S_{gas} = R\\ln 2 > 0$ and $\\Delta S_{universe} = 0$",
      "$\\Delta S_{gas} = 0$ and $\\Delta S_{universe} > 0$",
      "Both zero, because the temperature is constant",
      "$\\Delta S_{gas} < 0$ and $\\Delta S_{universe} > 0$",
    ],
    answer: 0,
    solution:
      "For an isothermal expansion $\\Delta S = nR\\ln(V_2/V_1) = R\\ln 2$, and reversibility means the reservoir's entropy change is exactly the negative of that: the universe gains nothing. Isothermal does not mean isentropic — the gas absorbs heat $Q = nRT\\ln 2$ to stay at constant $T$, and that heat carries the entropy in. An irreversible version of the same expansion would give the same gas entropy but a positive universe entropy, which is the point of the word 'reversibly'.",
    concept: "entropy of an isothermal expansion",
  },

  /* ── Waves, optics, modern ── */
  {
    chapterId: "waves", stage: 12, difficulty: 5, exam: "ipho",
    q: "A source moves towards a wall at speed $u$, and the reflected sound is heard by a listener standing beside the source. The observed frequency is:",
    options: [
      "$f\\,(c+u)/(c-u)$ — doubled Doppler shift, once approaching the wall, once approaching the listener",
      "$f\\,(c+u)/(c-u)$ only if the wall also moves",
      "$f\\,(c-u)/(c+u)$",
      "$f$, because the source is not moving relative to the listener",
    ],
    answer: 0,
    solution:
      "Two shifts compose: the wall receives $f' = f\\,c/(c-u)$, and re-emits it as a moving source approaching the stationary listener, giving $f'' = f'\\,(c+u)/c = f\\,(c+u)/(c-u)$. The source's motion relative to the *listener* is irrelevant in between — the wall is an intermediate moving-free reflector, and a common error is to cancel the two effects to give $f$.",
    concept: "double Doppler shift",
  },
  {
    chapterId: "quantum-intro", stage: 12, difficulty: 5, exam: "ipho",
    q: "A particle sits in the ground state of an infinite square well of width $L$. The well is suddenly widened to $2L$. Which statement is correct?",
    options: [
      "The wavefunction is unchanged immediately after the change, so the particle is left in a superposition of the new well's eigenstates",
      "The particle stays in the new ground state, because its energy cannot change",
      "The particle leaves the well, because its original energy is below the new ground state",
      "The energy is unchanged while the wavefunction expands to fill the new well instantly",
    ],
    answer: 0,
    solution:
      "A sudden change of the Hamiltonian leaves the *state* untouched: the same $\\psi(x) = \\sqrt{2/L}\\sin(\\pi x/L)$ on $[0,2L]$, which is no longer an eigenstate of the wider well. Expanding it in the new basis gives a superposition dominated by the new ground state — the standard sudden-approximation result — so the energy is uncertain in the sense that the state carries a spread of possible energies rather than one definite value. The original energy is *above* the new ground state ($\\propto 1/L^2$ vs $1/(2L)^2$), so the particle cannot 'fall out' of the well; that option inverts the energy ordering.",
    concept: "sudden approximation",
  },
  {
    chapterId: "nuclei", stage: 12, difficulty: 5, exam: "ipho",
    q: "In a nuclear fission reactor, why must the moderator be light?",
    options: [
      "Because a neutron loses the most energy per collision with a nucleus of similar mass",
      "Because heavy nuclei absorb too few neutrons",
      "Because light nuclei are radioactive and add heat",
      "Because the moderator must be a metal",
    ],
    answer: 0,
    solution:
      "Elastic scattering off a nucleus of mass $A$ leaves the neutron with a fraction $\\left(\\frac{A-1}{A+1}\\right)^2$ of its energy. For hydrogen ($A=1$) the worst case is zero energy transfer and the average loss is large; for lead ($A=207$) a neutron bounces off almost elastically and barely slows. The moderator must therefore be light (water, heavy water, graphite). Absorption cross-section is a separate design concern — being 'too few' is not why heavy moderators fail.",
    concept: "neutron moderation",
  },
  {
    chapterId: "relativity", stage: 12, difficulty: 5, exam: "ipho",
    q: "Two events are simultaneous in frame S but separated by distance $\\Delta x$. In a frame moving along $x$ at speed $v$, the time separation is:",
    options: [
      "$\\Delta t' = -\\gamma v \\Delta x/c^2$ — the leading event flips depending on the sign of $\\Delta x$",
      "$\\Delta t' = 0$, because simultaneity is absolute",
      "$\\Delta t' = \\gamma \\Delta x/v$",
      "$\\Delta t'$ is imaginary, so the frame is not allowed",
    ],
    answer: 0,
    solution:
      "The Lorentz transform gives $\\Delta t' = \\gamma(\\Delta t - v\\Delta x/c^2)$; with $\\Delta t = 0$ this is $-\\gamma v\\Delta x/c^2$. Events simultaneous in one frame are not simultaneous in another unless they are at the same place, and the *order* can even reverse. Relativity of simultaneity is not a paradox: no signal connects the events, so no causal order can be violated.",
    concept: "relativity of simultaneity",
  },
];
