import type { MCQ } from "./mcqs";

/* ────────────────────────────────────────────────────────────────
   Hand-authored depth items — batch B (stage 7, Conceptual Depth).

   Batch A covered the 40 chapters that already had bespoke items; this
   batch closes the remaining 21, so every chapter in the tree now owns at
   least one written-by-hand question. Each option is a belief a real
   student holds; the explanation names the tempting wrong option.
   ──────────────────────────────────────────────────────────────── */

type Row = Omit<MCQ, "id">;

export const RAW_DEPTH_B: Row[] = [
  /* ── Foundations: mathematics ── */
  {
    chapterId: "math-coordinate-geometry", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A projectile's path is a parabola $y = x - x^2/20$ (both in metres). How far does it land?",
    options: ["20 m", "10 m", "40 m", "5 m"],
    answer: 0,
    solution:
      "Landing means $y = 0$ again: $x(1 - x/20) = 0$, so $x = 0$ (launch) or $x = 20$ m. The vertex at $x = 10$ m gives the maximum height, $y = 5$ m — a very common mix-up is to quote the vertex's $x$ as the range.",
    concept: "roots of a trajectory",
  },
  {
    chapterId: "math-coordinate-geometry", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Earth's orbit has semi-major axis $a$ and semi-minor axis $b$, with $b$ slightly less than $a$. In Kepler's third law, which one appears?",
    options: ["$a$ — the period depends on the semi-major axis alone", "$b$, because the orbit's shape sets the period", "The mean of $a$ and $b$", "$ab$, because area matters"],
    answer: 0,
    solution:
      "$T^2 = 4\\pi^2 a^3/(GM)$ contains only the semi-major axis. That is why a comet and a circular orbit with the same $a$ have the same period even though the comet's eccentricity is huge. Using $b$ (the tempting choice) breaks the law for every eccentric orbit.",
    concept: "Kepler's third law",
  },
  {
    chapterId: "math-calculus-1", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A particle has $x(t) = t^3 - 3t^2$. At $t = 2$ s, what is happening to it?",
    options: ["Velocity is zero and the acceleration is positive", "Velocity is zero and acceleration is zero", "It is at the origin", "It is moving in the negative direction with positive acceleration"],
    answer: 0,
    solution:
      "$v = 3t^2 - 6t = 3t(t-2)$, so $v = 0$ at $t = 2$. $a = 6t - 6 = +6\\ \\mathrm{m/s^2}$ there, so the particle is at a turning point, not at equilibrium — a vanishing derivative of position says nothing about the second derivative.",
    concept: "turning points vs equilibria",
  },
  {
    chapterId: "math-calculus-1", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "For a particle on a line, why is $a = v\\,dv/dx$ useful where $a = d^2x/dt^2$ is not?",
    options: ["It turns time-dependent motion into a separable equation in $x$ and $v$, so $v(x)$ comes out even when $t$ is unknown", "It is a different, more exact law of motion", "Because $v$ is always constant in such problems", "Because $x$ is the independent variable in Newton's second law"],
    answer: 0,
    solution:
      "Writing $a = v\\,dv/dx$ removes $t$ entirely: $\\int v\\,dv = \\int a\\,dx$ gives $v$ as a function of position, which is exactly what a velocity-dependent force needs. It is the same law, only rewritten by the chain rule — the distractor that calls it a *different* law is the trap.",
    concept: "chain rule in kinematics",
  },
  {
    chapterId: "math-calculus-2", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A force $F = kx^2$ acts from $x = 0$ to $x = a$. Which error survives to the final answer?",
    options: ["Using $F \\times a$ with the force evaluated at the end point instead of integrating", "Using the wrong limits of integration", "Forgetting the constant of integration", "Using $\\int kx^2\\,dx = kx^3/3$"],
    answer: 0,
    solution:
      "$W = \\int_0^a kx^2\\,dx = ka^3/3$, not $ka^3$. Multiplying the end-point force by the distance overstates the work by a factor of 3 — the standard 'average force' error. A definite integral has no constant of integration, so that distractor is a red herring.",
    concept: "work as an integral",
  },
  {
    chapterId: "math-calculus-2", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "You must find the field at the centre of a semicircular charged arc. Which substitution makes the integral one-dimensional?",
    options: ["Parametrise by the angle $\\theta$ along the arc, so $dq = \\lambda R\\,d\\theta$", "Parametrise by $x$, the horizontal coordinate", "Use $r$ as the variable even though every point is at the same $r$", "Split the arc into two halves and add the magnitudes"],
    answer: 0,
    solution:
      "On a circular arc the distance $R$ is constant, so the only thing that varies is the angle: $dq = \\lambda R\\,d\\theta$ turns the vector sum into $\\int \\cos\\theta\\,d\\theta$. Using $x$ reintroduces a square root; adding magnitudes of two halves ignores the vector cancellation that makes the perpendicular component vanish.",
    concept: "choosing the integration variable",
  },
  {
    chapterId: "graphs-data-analysis", stage: 7, difficulty: 3, exam: "jee-main",
    q: "A $v$–$t$ graph rises linearly from 0 to $10\\ \\mathrm{m/s}$ in 4 s. What does the enclosed area mean, and what is it?",
    options: ["Displacement, $20$ m", "Acceleration, $2.5\\ \\mathrm{m/s^2}$", "Displacement, $40$ m", "Jerk, $0.625\\ \\mathrm{m/s^3}$"],
    answer: 0,
    solution:
      "Area under a $v$–$t$ graph is displacement: $\\tfrac12 \\times 4 \\times 10 = 20$ m. The slope, not the area, is the acceleration ($2.5\\ \\mathrm{m/s^2}$). Multiplying base × height without the $\\tfrac12$ gives 40 m — the classic triangle-as-rectangle error.",
    concept: "area under a graph",
  },
  {
    chapterId: "graphs-data-analysis", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Data for a pendulum suggests $T \\propto L^n$. What is the correct way to find $n$?",
    options: ["Plot $\\log T$ against $\\log L$; the slope is $n$", "Plot $T$ against $L$ and take the slope", "Plot $T^2$ against $L$ and read $n$ off the intercept", "Average all $T/L$ ratios"],
    answer: 0,
    solution:
      "A power law becomes a straight line on log–log axes and the slope *is* the exponent — that is the whole reason for linearising. $T$ vs $L$ is a curve whose slope has units and changes from point to point; $T/L$ is not even constant for $n \\ne 1$, so averaging it gives a meaningless number.",
    concept: "linearising a power law",
  },
  {
    chapterId: "scientific-notation-approximation", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "$(1.02)^{10}$ is asked for to three digits without a calculator. Which is the defensible estimate, and why?",
    options: ["$\\approx 1.22$, from $1 + nx$ with $x = 0.02$", "$\\approx 1.20$, exactly $1 + nx$", "$\\approx 1.02$, because the extra power is negligible", "$\\approx 1.00$, because $x$ is small"],
    answer: 0,
    solution:
      "$(1+x)^n \\approx 1 + nx = 1.20$ is the first-order term; the next term, $\\tfrac{n(n-1)}{2}x^2 \\approx 0.018$, is not negligible at the 1% level, so a good estimate is $\\approx 1.22$. Quoting 1.20 as if exact is the trap: the approximation's own error must be estimated before the answer is trusted.",
    concept: "error of a binomial approximation",
  },
  {
    chapterId: "scientific-notation-approximation", stage: 7, difficulty: 4, exam: "nsep",
    q: "A drop of radius $1\\ \\mathrm{mm}$ is split into drops of radius $1\\ \\mu\\mathrm{m}$. Roughly how does the total surface energy change?",
    options: ["It rises by a factor of about $10^3$, because area scales as $1/r$ for fixed total volume", "It is unchanged, because the total volume is unchanged", "It falls by $10^3$", "It rises by a factor of $10^6$"],
    answer: 0,
    solution:
      "For fixed volume, $N \\propto (R/r)^3$ drops each carry area $4\\pi r^2$, so total area $\\propto R^3/r$. With $R/r = 10^3$ the area — and with it $\\sigma A$ — grows by $10^3$. Energy conservation of volume is exactly the mistake: mass is conserved, surface energy is not.",
    concept: "scaling of surface energy",
  },
  {
    chapterId: "math-differential-equations", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A block on a rough table is given a push and slides. Which equation describes its speed?",
    options: ["$dv/dt = -\\mu g$, giving $v$ decreasing linearly to zero", "$dv/dt = -kv$, giving exponential decay that never quite stops", "$d^2x/dt^2 = -\\omega^2 x$", "$dv/dt = 0$ until it stops"],
    answer: 0,
    solution:
      "Kinetic friction is constant in magnitude, so the deceleration is constant and $v$ falls on a straight line, reaching zero in finite time. Exponential decay belongs to a force proportional to $v$ (viscous drag); the distractors that borrow it are the usual error — the *form* of the answer must match the *form* of the force.",
    concept: "matching the ODE to the force law",
  },
  {
    chapterId: "math-differential-equations", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "A driven oscillator is described by $\\ddot x + 2\\gamma \\dot x + \\omega_0^2 x = F_0\\cos\\omega t$. What does the general solution contain that the homogeneous one does not?",
    options: ["A particular solution oscillating at the driving frequency $\\omega$", "A second arbitrary constant", "A growing exponential term", "Nothing — the transient is the whole answer"],
    answer: 0,
    solution:
      "The general solution is transient + steady state: the homogeneous part fixes the constants from initial conditions and decays as $e^{-\\gamma t}$, while the particular solution tracks the driver at frequency $\\omega$. Dropping the particular solution is the classic error — it is the part that survives, and it is where resonance appears.",
    concept: "transient vs steady state",
  },

  /* ── Mechanics / thermal ── */
  {
    chapterId: "equilibrium-flexibility", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A uniform ladder leans against a smooth wall. Why must there be friction at the floor?",
    options: ["The wall exerts only a normal force, so the floor's friction is the sole horizontal force and must balance it", "Because the ladder's weight has a horizontal component", "Because the wall pushes the ladder outward at the top and no other force can oppose it except gravity", "Friction is only needed if the ladder is not uniform"],
    answer: 0,
    solution:
      "A smooth wall can push only perpendicular to itself, i.e. horizontally. With no friction at the floor there is nothing to balance that push, so the ladder slides. Weight is vertical and cannot do the job — the option that sends gravity to fight a horizontal force is the tempting wrong one.",
    concept: "constraints on reaction forces",
  },
  {
    chapterId: "equilibrium-flexibility", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "For a ladder problem, about which point should you take torques?",
    options: ["The foot, so the floor's two unknown forces drop out", "The centre of mass, so weight drops out", "The top, always", "Any point — the choice cannot change the arithmetic"],
    answer: 0,
    solution:
      "Torque about a point removes every force acting *through* that point. The foot carries both the normal force and friction — two unknowns — so pivoting there leaves one unknown. The choice never changes the physics, but it decides whether you solve one equation or three; 'any point' is true and useless.",
    concept: "strategic choice of pivot",
  },
  {
    chapterId: "thermal-expansion", stage: 7, difficulty: 3, exam: "jee-main",
    q: "A metal plate with a circular hole is heated. What happens to the hole?",
    options: ["It expands, exactly as if the hole were made of metal", "It shrinks, because the metal expands into it", "It stays the same size", "It expands only if the plate is unconstrained"],
    answer: 0,
    solution:
      "Thermal expansion is a scaling of every length in the body, so a hole is a length like any other and grows with the same $\\alpha$. The intuition that the surrounding metal squeezes inward is the trap: expansion is a magnification of the shape, not material crowding into a void.",
    concept: "expansion of a cavity",
  },
  {
    chapterId: "thermal-expansion", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Two rods of equal length, different materials, are heated equally and constrained between rigid walls. Which develops the larger stress?",
    options: ["The one with the larger $\\alpha Y$ product", "The one with the larger $\\alpha$ alone", "The one with the larger $Y$ alone", "Both develop the same stress, because the strain is the same"],
    answer: 0,
    solution:
      "Thermal stress is $\\sigma = Y\\alpha\\Delta T$: the free expansion $\\alpha\\Delta T$ is the strain the wall prevents, and $Y$ converts it to stress. Neither factor alone decides. The distractor 'same strain means same stress' is wrong precisely because $Y$ differs between materials.",
    concept: "thermal stress",
  },

  /* ── Electricity ── */
  {
    chapterId: "electrostatics-conductors", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "A point charge $+Q$ sits inside a neutral hollow conducting sphere. What is the field outside the sphere?",
    options: ["That of a point charge $+Q$ at the centre, because the outer surface carries $+Q$ uniformly", "Zero, because the conductor shields everything", "That of $+Q$ at its actual off-centre position", "Twice that of $+Q$, because both surfaces are charged"],
    answer: 0,
    solution:
      "The cavity wall acquires $-Q$ and the outer surface $+Q$; the outer surface is an equipotential with no external field leaking onto it, so the charge spreads uniformly — the outside world sees a centred point charge. Shielding works both ways: the cavity is hidden from outside, but the outside knows the total enclosed charge.",
    concept: "shielding and induced charge",
  },
  {
    chapterId: "electrostatics-conductors", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Why does charge concentrate at sharp points on a conductor?",
    options: ["The surface must be an equipotential, and curvature forces a higher local surface charge density to keep it so", "Because sharp points are closer to infinity", "Because the field inside a point is undefined", "Because charge is attracted to the smallest area by gravity"],
    answer: 0,
    solution:
      "An equipotential surface with high curvature needs a higher $\\sigma$ locally to maintain the same potential — the result is $\\sigma \\propto 1/r$ of curvature, hence enormous fields at tips (the principle of the lightning conductor). Nothing about gravity or 'closer to infinity' enters; it is a boundary-value consequence.",
    concept: "charge density and curvature",
  },

  /* ── Optics ── */
  {
    chapterId: "diffraction", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "For a single slit of width $a$, the first dark fringe is at $a\\sin\\theta = \\lambda$. What is the width of the central bright band on a screen at distance $D$?",
    options: ["$2\\lambda D/a$ — the central band spans the minima on both sides", "$\\lambda D/a$", "$\\lambda D/(2a)$", "$4\\lambda D/a$"],
    answer: 0,
    solution:
      "The first minima lie at $\\pm\\lambda/a$ in angle, so the central maximum is $2\\lambda D/a$ wide — twice the width of every secondary maximum. Quoting $\\lambda D/a$ (the tempting half) forgets that the pattern is symmetric about the axis.",
    concept: "width of the central maximum",
  },
  {
    chapterId: "diffraction", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Which change sharpens a telescope's image of two close stars?",
    options: ["A larger objective aperture, since the resolution limit is $1.22\\lambda/D$", "A longer tube, since magnification rises", "A smaller aperture, so less light is gathered", "A shorter wavelength of *observation* only after magnification"],
    answer: 0,
    solution:
      "Diffraction sets the resolution at $\\theta_{min} = 1.22\\lambda/D$: only the aperture diameter helps. Magnification cannot manufacture information the aperture never collected — a small aperture blurs and dims. This is why every serious telescope is built around a large objective.",
    concept: "resolving power",
  },
  {
    chapterId: "polarisation", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "Two ideal polarisers are crossed, so no light passes. A third is inserted between them at 45° to both. What happens?",
    options: ["Light now passes, at about $I_0/8$", "Still nothing passes", "All the light passes", "Half the light passes"],
    answer: 0,
    solution:
      "Malus's law applies at each sheet: after the first, $I_0/2$; at 45° to that, $(I_0/2)\\cos^2 45^\\circ = I_0/4$; at 45° to the last, and 90° to the first, another factor $\\tfrac12$ gives $I_0/8$. The insertion *creates* a transmission channel — the intuition that a third filter can only darken things is the trap.",
    concept: "Malus's law",
  },
  {
    chapterId: "polarisation", stage: 7, difficulty: 4, exam: "nsep",
    q: "Reflected light is fully polarised at Brewster's angle. What is true of the refracted ray there?",
    options: ["It is partially polarised, and the reflected and refracted rays are 90° apart", "It is also fully polarised", "It is unpolarised", "It is absorbed entirely"],
    answer: 0,
    solution:
      "At $\\theta_B$ the reflected ray is fully $s$-polarised and the refracted ray is partially polarised (mostly $p$); the two rays are perpendicular. The refracted ray can never be fully polarised by a single interface — photons are not lost, only re-weighted.",
    concept: "Brewster's angle",
  },

  /* ── Modern ── */
  {
    chapterId: "nuclei", stage: 7, difficulty: 3, exam: "jee-adv",
    q: "After four half-lives, what fraction of a sample remains, and what has happened to the activity?",
    options: ["$1/16$ remains; the activity has fallen by the same factor of 16", "$1/4$ remains; the activity is unchanged", "$1/16$ remains; the activity is unchanged", "Zero remains; decay is complete"],
    answer: 0,
    solution:
      "$N = N_0(1/2)^4 = N_0/16$, and activity $A = \\lambda N$ falls with it. The idea that 'the sample decays but its activity is fixed' confuses $\\lambda$ (constant) with $A$ (proportional to $N$). Decay is asymptotic — it never reaches exactly zero, which is why a sample is called spent only by comparison with background.",
    concept: "half-life arithmetic",
  },
  {
    chapterId: "nuclei", stage: 7, difficulty: 4, exam: "jee-adv",
    q: "Why is the binding energy per nucleon curve flat near $A \\approx 60$ but falling for heavy nuclei?",
    options: ["The short-range strong force saturates while Coulomb repulsion grows with $Z^2$, so fission of heavy nuclei releases energy", "Because heavy nuclei have too few neutrons to bind at all", "Because the strong force weakens with distance inside the nucleus", "Because binding energy per nucleon must always decrease with $A$"],
    answer: 0,
    solution:
      "Nuclear binding is a competition between a saturating short-range attraction and a long-range Coulomb repulsion $\\propto Z^2/A^{1/3}$ per nucleon. Past iron the repulsion wins, so splitting a heavy nucleus releases energy — that is fission. 'The strong force weakens with distance' is subtly wrong: it saturates because each nucleon only touches its neighbours.",
    concept: "binding energy curve",
  },

  /* ── Advanced ── */
  {
    chapterId: "mathematical-physics", stage: 7, difficulty: 4, exam: "university",
    q: "A complex exponential $e^{i\\omega t}$ is used instead of $\\cos\\omega t$. What does the imaginary part actually mean?",
    options: ["A bookkeeping partner that carries the phase, so linear operations can be done once and the real part taken at the end", "A second, physical oscillation at right angles", "Energy stored in the field", "It must be discarded because it is unphysical at every step"],
    answer: 0,
    solution:
      "Complex notation is a linear-algebra trick: derivatives become multiplication by $i\\omega$, phases become angles, and the real part is the physical field. The imaginary part is not a separate physical oscillation (that trap is common), but it cannot be thrown away *during* the calculation either — nonlinear operations like $|E|^2$ need the full complex amplitude.",
    concept: "complex representation",
  },
  {
    chapterId: "mathematical-physics", stage: 7, difficulty: 4, exam: "university",
    q: "A series expansion of $\\frac{1}{1+x}$ is used to describe a physical effect at $x = 3$. What has gone wrong?",
    options: ["The expansion about $x = 0$ converges only for $|x| < 1$; beyond that it diverges and the result is meaningless", "The expansion is exact for all $x$ but slow to converge", "Nothing — a divergent series can still be trusted after enough terms", "Only the first term matters, so the rest can be dropped"],
    answer: 0,
    solution:
      "$\\frac{1}{1+x} = 1 - x + x^2 - \\dots$ has radius of convergence 1 set by the pole at $x = -1$; at $x = 3$ the terms grow without bound. The fix is to expand about a point near the region of interest, not to keep adding terms.",
    concept: "radius of convergence",
  },
  {
    chapterId: "advanced-electrodynamics", stage: 7, difficulty: 4, exam: "university",
    q: "A capacitor charges while current flows through the wire to its plates. Where does the energy stored in the field actually travel?",
    options: ["Through the field around the circuit, along the Poynting vector $\\mathbf{E}\\times\\mathbf{B}/\\mu_0$", "Inside the copper, carried by the drifting electrons", "Through the battery's terminals only", "Radially outward from the capacitor, never along the wires"],
    answer: 0,
    solution:
      "Poynting's theorem locates the energy flux in $\\mathbf{S} = \\mathbf{E}\\times\\mathbf{B}/\\mu_0$: for a charging capacitor it points from the surrounding space into the gap, carrying the field energy. Electrons drift at millimetres per second and carry essentially none of it — the 'energy travels in the wire' picture is the standard misconception.",
    concept: "Poynting flux",
  },
  {
    chapterId: "advanced-electrodynamics", stage: 7, difficulty: 4, exam: "university",
    q: "Why did Maxwell need to add the displacement current to Ampère's law?",
    options: ["Without it, charge conservation is violated when a capacitor charges", "Without it, Faraday's law would be wrong", "Because magnetic monopoles exist", "To make the equations symmetric in appearance only"],
    answer: 0,
    solution:
      "Taking the divergence of $\\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J}$ gives zero, which forces $\\partial\\rho/\\partial t = 0$ — impossible while a capacitor charges. Adding $\\mu_0\\varepsilon_0\\,\\partial\\mathbf{E}/\\partial t$ restores $\\nabla\\cdot\\mathbf{J} + \\partial\\rho/\\partial t = 0$ and, as a bonus, predicts electromagnetic waves at $c$. It was a consistency requirement, not a cosmetic one.",
    concept: "displacement current",
  },
  {
    chapterId: "tensor-basics", stage: 7, difficulty: 4, exam: "university",
    q: "A stress tensor component $\\sigma_{xy}$ is quoted. What does it mean physically?",
    options: ["The force in the $y$ direction per unit area on a surface whose normal is $x$", "The force in the $x$ direction per unit area on a surface whose normal is $y$", "The strain along the $xy$ diagonal", "The pressure in the $xy$ plane"],
    answer: 0,
    solution:
      "The first index names the surface normal, the second the force direction: $\\sigma_{xy}$ is a shear traction on the $x$-face, pointing along $y$. Symmetry of the stress tensor makes $\\sigma_{xy} = \\sigma_{yx}$ for a body in equilibrium, which is exactly why the two readings are numerically equal and the index order trips everyone up.",
    concept: "stress tensor components",
  },
  {
    chapterId: "tensor-basics", stage: 7, difficulty: 5, exam: "university",
    q: "Why is the moment of inertia of a general body a tensor rather than a number?",
    options: ["Because $\\mathbf{L} = I\\boldsymbol{\\omega}$ need not be parallel to $\\boldsymbol{\\omega}$ unless the body rotates about a principal axis", "Because the mass distribution is never uniform", "Because angular velocity is a vector", "Because energy depends on the square of $\\omega$"],
    answer: 0,
    solution:
      "For a rigid body, $L_i = I_{ij}\\omega_j$: a matrix maps one vector to another, and they align only along principal axes. Spinning a book about a non-principal axis produces a wobble — $L$ and $\\omega$ precess about each other — and that is precisely the information a single scalar $I$ throws away.",
    concept: "inertia tensor",
  },
  {
    chapterId: "problem-solving-masterclass", stage: 7, difficulty: 4, exam: "inpho",
    q: "An olympiad problem asks for the period of a bead on a frictionless wire in the shape of a cycloid. What is the strongest first move?",
    options: ["Check the limiting cases and look for a coordinate in which the restoring force is linear", "Write Newton's equations and integrate numerically from the start", "Assume small oscillations and use $\\sqrt{\\ell/g}$ with $\\ell$ the arc length", "Ignore the wire's shape — the period is always $2\\pi\\sqrt{h/g}$"],
    answer: 0,
    solution:
      "A cycloid is the tautochrone precisely because arc length from the bottom gives a *linear* restoring force, so the period is exactly $4\\pi\\sqrt{R/g}$ for any amplitude. Recognising that structure beats brute force; the small-angle guess would be wrong for large amplitude and misses the whole point.",
    concept: "structure before algebra",
  },
  {
    chapterId: "problem-solving-masterclass", stage: 7, difficulty: 4, exam: "ipho",
    q: "A problem gives more data than the number of unknowns. What does that usually signal?",
    options: ["A conservation law or symmetry makes most of the data unnecessary — the extra numbers are a check, not a requirement", "The problem is over-determined and has no solution", "One of the given values must be wrong", "Every datum must appear in the final expression"],
    answer: 0,
    solution:
      "Redundant data is a designed feature of olympiad problems: an invariant (energy, momentum, angular momentum, action) collapses the problem to one equation, and the leftovers let you verify the answer. Treating the surplus as an error, or forcing every number into the algebra, is how candidates run out of time.",
    concept: "invariants and redundant data",
  },
  {
    chapterId: "olympiad-lab-experiments", stage: 7, difficulty: 3, exam: "nsep",
    q: "A stopwatch reading is consistently 0.2 s late because of the experimenter's reaction time. What kind of error is it, and what fixes it?",
    options: ["A systematic error; calibrate or use an electronic timer", "A random error; average more readings", "A systematic error; averaging removes it", "A random error; calibrate the stopwatch"],
    answer: 0,
    solution:
      "A reaction-time lag shifts every reading the same way — that is systematic, and averaging cannot remove a bias. Only calibration, a different instrument, or a differential measurement helps. Averaging *does* help with the scatter of random error, which is why the two categories must be told apart before any fix is chosen.",
    concept: "systematic vs random error",
  },
  {
    chapterId: "olympiad-lab-experiments", stage: 7, difficulty: 4, exam: "inpho",
    q: "You must measure a resistance to 1% with a voltmeter and ammeter. Which is the better scheme when the resistance is small?",
    options: ["Ammeter in series, voltmeter across the *combination*, with the ammeter's own resistance corrected for", "Voltmeter across the resistor while the ammeter reads its current, ignoring the meter's drop", "Either scheme — the meter resistances never matter", "Use a bridge only, since meters cannot reach 1%"],
    answer: 0,
    solution:
      "For a small $R$ the ammeter's resistance is a large fraction of the total, so the voltmeter must read across the pair and the reading corrected: $R = V/I - R_A$. The naive connection leaves out the meter's drop and biases the result low. Choosing the voltmeter-across-resistor scheme is right only when $R$ is large compared with the ammeter.",
    concept: "meter loading errors",
  },
  {
    chapterId: "engineering-physics", stage: 7, difficulty: 3, exam: "university",
    q: "A mechanical oscillator and an LCR circuit are said to be analogous. Which pairing is correct?",
    options: ["Mass ↔ inductance, damping ↔ resistance, stiffness ↔ inverse capacitance", "Mass ↔ capacitance, damping ↔ inductance, stiffness ↔ resistance", "Mass ↔ resistance, damping ↔ capacitance, stiffness ↔ inductance", "There is no correspondence beyond the mathematics"],
    answer: 0,
    solution:
      "Both obey $\\ddot q + 2\\gamma\\dot q + \\omega_0^2 q = F/m$ with $q$ the displacement or charge. Inertia stores kinetic energy like an inductor stores magnetic energy, damping dissipates like resistance, and stiffness stores potential energy like $1/C$. The correspondence is physical, which is why the same resonance curve and quality factor describe a car suspension and a radio tuner.",
    concept: "mechanical–electrical analogy",
  },
  {
    chapterId: "engineering-physics", stage: 7, difficulty: 4, exam: "university",
    q: "A heat engine draws 500 J of heat and rejects 400 J per cycle. What is its efficiency, and what limits it?",
    options: ["20%; the Carnot bound set by the two reservoir temperatures", "80%; the fraction of heat converted", "20%; nothing can improve it", "100%; all 500 J can be converted in principle"],
    answer: 0,
    solution:
      "$\\eta = W/Q_H = (500-400)/500 = 20\\%$, and it can never exceed $1 - T_C/T_H$. Calling 20% the *heat-rejection* fraction (80%) is the arithmetic trap; calling it a hard ceiling is the conceptual one — real efficiency is below Carnot, not equal to it, and any engine claiming to beat it is a perpetual-motion proposal.",
    concept: "engine efficiency",
  },
  {
    chapterId: "lagrangian-mechanics", stage: 7, difficulty: 4, exam: "university",
    q: "For a mass on a spring, $L = \\tfrac12 m\\dot x^2 - \\tfrac12 kx^2$. Why is the potential term subtractive?",
    options: ["Because $L = T - V$ is defined so that the Euler–Lagrange equation reproduces $m\\ddot x = -kx$", "Because potential energy is negative for a spring", "Because the sign is a convention with no physical content", "Because $T + V$ would give a different frequency"],
    answer: 0,
    solution:
      "Take $L = T - V$: $\\partial L/\\partial \\dot x = m\\dot x$, $\\partial L/\\partial x = -kx$, and E-L gives $m\\ddot x = -kx$. The same Lagrangian yields $\\dot H = 0$ with $H = T + V$ as the conserved energy — so the minus sign is what makes both the dynamics and energy conservation come out, not an arbitrary habit.",
    concept: "the Lagrangian sign",
  },
  {
    chapterId: "lagrangian-mechanics", stage: 7, difficulty: 5, exam: "university",
    q: "A bead slides on a hoop rotating at constant $\\Omega$. Which motion does the Lagrangian pick up that Newton's laws make awkward to see?",
    options: ["An effective potential with a centrifugal term $ -\\tfrac12 m\\Omega^2 r^2$ that can create a new stable equilibrium off the axis", "A Coriolis term that does all the work", "A time-dependent mass", "Nothing — the two methods are identical in every respect"],
    answer: 0,
    solution:
      "With $T$ written in the rotating coordinates, $\\theta$-independent time dependence folds $\\Omega$ into an effective potential $V_{eff} = V - \\tfrac12 m\\Omega^2 r_\\perp^2$. Past a critical $\\Omega$ its minimum moves off-axis — a bifurcation that appears (the hoop's bead climbing the wall) without a single fictitious force written down. Great method, but the two frameworks are not 'identical': Lagrange automates the bookkeeping that Newton makes you do by hand.",
    concept: "effective potential",
  },
  {
    chapterId: "advanced-thermodynamics", stage: 7, difficulty: 4, exam: "university",
    q: "A two-level system has energies $0$ and $\\varepsilon$. At very low temperature, what does $Z$ become?",
    options: ["$Z \\to 1$, so the ground state dominates and the heat capacity vanishes exponentially", "$Z \\to 2$, so both levels stay equally populated", "$Z \\to 0$, so the entropy vanishes", "$Z$ is temperature-independent for two levels"],
    answer: 0,
    solution:
      "$Z = 1 + e^{-\\varepsilon/k_BT} \\to 1$ as $T \\to 0$: only the ground state is accessible, so the internal energy and entropy both go to zero and the heat capacity is exponentially suppressed — a Schottky anomaly that peaks at $k_BT \\sim \\varepsilon$ and dies at both ends. The $Z \\to 2$ answer is the high-$T$ limit, and it is easy to mix the two up.",
    concept: "two-level partition function",
  },
  {
    chapterId: "advanced-thermodynamics", stage: 7, difficulty: 5, exam: "university",
    q: "Why does a Gibbs free energy minimum describe equilibrium at fixed $T$ and $P$?",
    options: ["Because $G = H - TS$ is the potential whose natural variables are $T$ and $P$, and any spontaneous process lowers $G$", "Because $G$ is always the total energy", "Because entropy is maximised at fixed $P$", "Because $F$ and $G$ are interchangeable once $T$ is fixed"],
    answer: 0,
    solution:
      "A Legendre transform from $U$ to $G$ swaps the extensive variables you do not control ($S$, $V$) for the ones you do ($T$, $P$); at fixed $T$ and $P$ the second law becomes $dG \\le 0$, so equilibrium is the $G$ minimum. Using $F$ is the trap: it is the right potential at fixed $T$ and *volume*, and the two differ by $PV$, which is not negligible for a gas reacting at constant pressure.",
    concept: "thermodynamic potentials",
  },
  {
    chapterId: "advanced-networks", stage: 7, difficulty: 3, exam: "university",
    q: "An RLC series circuit is driven at exactly its resonant frequency. What is true?",
    options: ["The impedance is purely resistive and minimum, so the current is maximum and in phase with the drive", "The impedance is maximum and the current minimum", "The capacitor and inductor voltages are zero", "The current leads the voltage by 90°"],
    answer: 0,
    solution:
      "At $\\omega_0 = 1/\\sqrt{LC}$ the reactances cancel, $Z = R$, and the current peaks in phase with the source. The inductor and capacitor voltages are *not* zero — they are equal and opposite, and at high $Q$ each can far exceed the source voltage (the reason a small radio signal can destroy a tuning capacitor).",
    concept: "series resonance",
  },
  {
    chapterId: "advanced-networks", stage: 7, difficulty: 4, exam: "university",
    q: "A diode is modelled by $I = I_s(e^{V/V_T} - 1)$ with $V_T \\approx 26\\ \\mathrm{mV}$. Why is it dangerous to treat it as a fixed 0.7 V drop in every circuit?",
    options: ["The exponential means a small voltage change multiplies the current, so the 'drop' depends on the current and the temperature", "0.7 V is only correct for silicon, so germanium is the danger", "Because the diode's resistance is negative", "Because $V_T$ is constant and the model is linear"],
    answer: 0,
    solution:
      "The diode's effective resistance is $V_T/I$, which changes by a factor of $e \\approx 2.7$ for every 26 mV — and $V_T$ itself grows with temperature. A fixed drop is a coarse rule of thumb that fails badly in low-current or precision circuits, where the exponential (and a load line, or small-signal resistance) is the honest model.",
    concept: "exponential device models",
  },
];
