/* Extra pitfalls and tricks for chapters whose first pass was thin.
   Merged into the chapter records at load time so every chapter has at least three. */

export const EXTRA_PITFALLS: Record<string, string[]> = {
  "math-coordinate-geometry": [
    "Using the angle with the x-axis as θ in the projection of a 3D vector — the direction cosines are what project, and they must satisfy cos²α + cos²β + cos²γ = 1.",
    "Forgetting that the distance formula comes from a perpendicular, not from a straight line to any point on the line.",
  ],
  "graphs-data-analysis": [
    "Reading the slope off a curved graph at the wrong point — the instantaneous slope is the tangent, not the chord between two data points.",
    "Plotting raw variables when a linearised plot would show the relationship directly; a curve tells you far less than a straight line.",
  ],
  "scientific-notation-approximation": [
    "Rounding intermediate results — significant figures belong at the end of the calculation, not at every step.",
    "Treating 2.5 × 10³ as having one order of magnitude regardless of the mantissa; the 3.16 threshold decides up or down.",
  ],
  "math-differential-equations": [
    "Solving the homogeneous equation and forgetting the particular solution when the equation is driven.",
    "Applying initial conditions to the general solution before the particular solution is added — the constants come last.",
  ],
  "centre-of-mass": [
    "Assuming the centre of mass is inside the body — it is outside for a ring, a bent wire or a boomerang.",
    "Using the centre of mass as a pivot in a torque problem when the body is not in free space; the choice of pivot is free, but the reaction forces at a hinge are not.",
  ],
  elasticity: [
    "Confusing stress (force per area) with strain (fractional deformation) when reading a graph — the slope of the stress–strain curve is the modulus, the area under it is energy density.",
    "Using the full weight to compute the stretch of a hanging wire: the tension varies along it, so the average is half the value at the top.",
  ],
  "equilibrium-flexibility": [
    "Assuming a smooth wall supplies friction — if a surface is called smooth, the reaction is normal only, and the ladder problem becomes very different.",
    "Taking torques about a point where an unknown force acts, then wondering why the unknown did not disappear: it is the force that should vanish, not the torque.",
  ],
  "fluid-statics": [
    "Adding atmospheric pressure twice: gauge pressure excludes it, absolute pressure includes it, and the two must not be mixed in one equation.",
    "Assuming the buoyant force acts at the centre of mass of the object — it acts at the centre of the displaced fluid, which is a different point for a floating body.",
  ],
  "fluid-dynamics": [
    "Applying Bernoulli across a region with viscosity or across a pump: the constant changes, and the equation silently becomes wrong.",
    "Forgetting that continuity requires incompressibility — in a gas the density changes and Av is not constant.",
  ],
  "surface-tension": [
    "Using 2T/R for a soap bubble: a bubble has two surfaces, so the excess pressure is 4T/R. A liquid drop has one, hence 2T/R.",
    "Assuming a larger bubble drains into a smaller one: the smaller bubble has the higher excess pressure, so air flows the other way.",
  ],
  "thermal-expansion": [
    "Forgetting that expansion changes area and volume as the square and cube of the linear coefficient — β = 2α and γ = 3α.",
    "Ignoring that a constrained rod develops thermal stress even though its length does not change; the stress is YαΔT.",
  ],
  "kinetic-theory": [
    "Mixing up v_rms, v_mean and v_most_probable — they differ by fixed factors (√3, √(8/π), √2 in units of √(RT/M)).",
    "Treating internal energy as ½mv² per molecule without the degrees-of-freedom factor: 3/2 kT for monatomic, 5/2 for diatomic at room temperature.",
  ],
  "heat-transfer": [
    "Adding thermal conductivities in a composite wall — the thermal resistances (L/kA) add, and the conductivities do not.",
    "Forgetting that radiation always occurs alongside convection and conduction; at high temperature it dominates and goes as T⁴.",
  ],
  "electric-potential": [
    "Treating potential as a vector — it is a scalar and adds algebraically, which is the entire reason it is useful.",
    "Setting the potential of a conductor's surface to zero without a reason: only the difference matters, and a different choice gives the same field.",
  ],
  "ohms-law-circuits": [
    "Ignoring internal resistance when computing terminal voltage, which changes every answer in a real circuit.",
    "Assuming the ammeter's resistance is zero and the voltmeter's is infinite — in a problem that states them, that assumption is worth marks.",
  ],
  "electrostatics-conductors": [
    "Using σ/2ε₀ for the field just outside a conductor — there is no field behind the surface, so all the flux exits one face and the factor of 2 disappears.",
    "Believing the field inside a hollow conductor is zero when a charge is inside it — the cavity field is not zero, only the field in the metal is.",
  ],
  "magnetic-materials": [
    "Treating ferromagnetism as a strong paramagnetism: its origin is quantum exchange and domain alignment, not thermal alignment of moments.",
    "Confusing B and H — inside a material they differ by μ₀M, and the hysteresis loop is plotted in one or the other depending on the field.",
  ],
  "em-waves": [
    "Assuming E and B are in phase in every medium: in a conductor they are out of phase, and that phase difference is what makes the field decay.",
    "Forgetting that the wave carries momentum as well as energy — the momentum flux is S/c², and it is what exerts radiation pressure.",
  ],
  "wave-optics": [
    "Using Δ = d sin θ with θ measured from the normal in a medium of index n without dividing by n: the wavelength inside the medium is λ/n.",
    "Assuming the fringes stay equally spaced far off axis — the small-angle approximation fails and the spacing becomes non-uniform.",
  ],
  diffraction: [
    "Using half-wavelength path differences for the single-slit minima — the minima occur at whole wavelengths (a sin θ = mλ); the half-wavelength condition gives the secondary maxima.",
    "Forgetting that the central maximum of a single slit is twice as wide as the others.",
  ],
  polarisation: [
    "Applying Malus's law to unpolarised light — the first polariser halves the intensity without a cos² factor; only the second one obeys Malus.",
    "Assuming reflected light is polarised at every angle: it is fully polarised only at the Brewster angle.",
  ],
  atoms: [
    "Using the ground-state energy with the wrong sign — bound states have negative energy, and the ionisation energy is the magnitude.",
    "Treating Bohr orbits as literal paths: they give the right energies but the electron has no trajectory.",
  ],
  nuclei: [
    "Mixing up atomic mass and nuclear mass when computing the mass defect — use hydrogen atom masses with atomic masses, protons with bare nuclei.",
    "Assuming all nuclei with more nucleons are more tightly bound: binding energy per nucleon peaks at iron and falls on both sides.",
  ],
  semiconductors: [
    "Treating the depletion region as empty of charge — it has fixed ionised dopants, which is what creates the built-in field.",
    "Assuming both carriers respond the same way to a field: holes behave as positive carriers and drift in the opposite direction to electrons.",
  ],
  "mathematical-physics": [
    "Presenting a mathematical solution without checking it against a physical limit — an answer that violates energy conservation is wrong no matter how elegant the algebra.",
    "Using Fourier analysis on a nonlinear system and expecting superposition to hold: it does not, and the failure is the physics.",
  ],
  "advanced-electrodynamics": [
    "Assuming a uniformly moving charge radiates: only accelerated charges radiate, which is why the Liénard formula contains the acceleration explicitly.",
    "Using the non-relativistic Larmor formula for a fast charge — the γ⁴ (or γ⁶) factor is not a correction, it is the answer.",
  ],
  "tensor-basics": [
    "Reading components as if they were coordinate-independent — only invariants (trace, determinant, eigenvalues) have physical meaning on their own.",
    "Assuming every array of nine numbers is a tensor: the transformation rule is the definition, and not every matrix obeys it.",
  ],
  "problem-solving-masterclass": [
    "Rushing into algebra before identifying the conserved quantity — more equations is not more insight.",
    "Never checking a limiting case: a formula that fails at small mass or large distance is wrong, and the check costs ten seconds.",
  ],
  "olympiad-lab-experiments": [
    "Recording only derived quantities and losing the raw data needed for an error budget.",
    "Quoting an answer with no uncertainty — the experimental section awards marks for the uncertainty, not for the value alone.",
  ],
  "engineering-physics": [
    "Designing for the nominal load instead of the worst case; safety factors exist because tolerances and failures are real.",
    "Forgetting that resonance amplitude depends on damping: a lightly damped system's response is limited by damping, not by the driving force.",
  ],
  "lagrangian-mechanics": [
    "Confusing the Lagrangian with the energy — L = T − V, and the Hamiltonian H = T + V is the energy. They are equal numerically only in simple cases.",
    "Forgetting that constrained coordinates can produce effective potentials, so a bead on a rotating wire feels a centrifugal term that no real force supplies.",
  ],
  "advanced-thermodynamics": [
    "Computing ΔS for an irreversible process by integrating dQ/T along the irreversible path — entropy is a state function, so choose a reversible path between the same endpoints.",
    "Assuming entropy always increases everywhere: the second law applies to the total entropy of an isolated system, and a subsystem can lower its entropy while increasing the surroundings'.",
  ],
  "advanced-networks": [
    "Applying the maximum power transfer theorem when the goal is efficiency — the two optima are at different loads.",
    "Forgetting that superposition applies only to linear elements; a diode in the network breaks it completely.",
  ],
};

export const EXTRA_TRICKS: Record<string, string[]> = {
  "math-coordinate-geometry": [
    "Any point on a circle of radius R is (R cos θ, R sin θ) — that substitution converts a two-unknown constraint into one angle, which is the single most common olympiad simplification.",
  ],
  "graphs-data-analysis": [
    "Log–log straight line means a power law and the slope is the exponent; semi-log straight line means an exponential and the slope is the rate. Learn to tell them apart on sight.",
  ],
  "scientific-notation-approximation": [
    "For a Fermi estimate, pick one characteristic length and let the rest cancel. The answer within a factor of three is a success.",
  ],
  "math-differential-equations": [
    "For a second-order linear equation with constant coefficients, try x = e^{λt} immediately: the equation collapses to a quadratic in λ, and the roots give you everything.",
  ],
  "centre-of-mass": [
    "In any explosion or collision with no external force, the centre of mass keeps doing exactly what it was doing before. Solve the CM motion first, then worry about the pieces.",
  ],
  elasticity: [
    "Energy stored per unit volume is ½ × stress × strain, so the area under a stress–strain curve is the energy density — which is how you read toughness off a graph.",
  ],
  "equilibrium-flexibility": [
    "In a statics problem, choose the pivot so that as many unknown forces as possible pass through it. One good choice removes three unknowns at once.",
  ],
  "fluid-statics": [
    "For a floating body, the weight of the object equals the weight of the displaced fluid — so the submerged fraction is simply the density ratio.",
  ],
  "fluid-dynamics": [
    "For a tank with a small hole, Torricelli's v = √(2gh) is Bernoulli with the surface speed neglected; the ratio of the areas tells you when that neglect is justified.",
  ],
  "surface-tension": [
    "Work done to create a surface is T × ΔA, so any problem about splitting a drop or inflating a bubble is energy conservation with a surface term.",
  ],
  "thermal-expansion": [
    "For a bimetallic strip the curvature grows with the difference of the expansion coefficients, not with their sum — a small mismatch produces a large bend.",
  ],
  "kinetic-theory": [
    "At the same temperature, all gases have the same average kinetic energy per molecule. Compare speeds by mass ratio, never by temperature.",
  ],
  "heat-transfer": [
    "A composite wall is a resistance network: R = L/kA, added in series. If you can do resistors, you can do insulation.",
  ],
  "electric-potential": [
    "Work done moving a charge between two points is qΔV, regardless of the path — which is the reason you can ignore the path entirely and compute the potential difference.",
  ],
  "ohms-law-circuits": [
    "If a galvanometer reads zero, delete the branch. That is the whole Wheatstone trick, and it works for any balanced network.",
  ],
  "electrostatics-conductors": [
    "Charge concentrates where the surface curves most sharply — that is why lightning rods are pointed and why a sphere's charge is uniform.",
  ],
  "magnetic-materials": [
    "The area of a hysteresis loop is the energy lost per cycle per unit volume, so a transformer core wants the thinnest loop, and a permanent magnet wants the fattest.",
  ],
  "em-waves": [
    "For a plane wave, remember one number: B₀ = E₀/c. Everything else (intensity, pressure, energy density) follows from E₀².",
  ],
  "wave-optics": [
    "Fringe spacing β = λD/d is the whole experiment. To change the spacing, change D or d; to change the colour pattern, change λ.",
  ],
  diffraction: [
    "Missing orders happen when a double-slit fringe coincides with a single-slit minimum: d/a equals an integer. That ratio answers most grating questions too.",
  ],
  polarisation: [
    "Between two crossed polarisers, an intermediate polariser at 45° restores transmission — not because it rotates light, but because it projects the polarisation onto a new axis.",
  ],
  atoms: [
    "Use hc = 1240 eV·nm and the whole hydrogen spectrum becomes arithmetic: λ(nm) = 1240/ΔE(eV).",
  ],
  nuclei: [
    "Half-life problems are exponential decay, so count half-lives rather than integrating: after n half-lives, 1/2ⁿ remains.",
  ],
  semiconductors: [
    "The diode's exponential makes the current triple for every ~30 mV of forward bias; use that as a mental scale instead of computing exponentials.",
  ],
  "mathematical-physics": [
    "When a problem is linear, solve it for a delta-function input and then superpose — that is Green's function reasoning, and it removes most of the algebra.",
  ],
  "advanced-electrodynamics": [
    "For any radiation problem, first identify the accelerating charge and its power, then ask where the radiation goes. Beaming is a factor of 1/γ cone, not a detail.",
  ],
  "tensor-basics": [
    "Diagonalise the tensor and the physics becomes obvious: principal axes, principal stresses, principal moments. Nine components collapse to three numbers.",
  ],
  "problem-solving-masterclass": [
    "If the problem asks for a quantity at a point, try conservation between that point and one where the quantity is known. The two-point energy argument is the most reused technique in olympiad physics.",
  ],
  "olympiad-lab-experiments": [
    "Time many oscillations and divide: a fixed reaction-time error is divided by the number of swings. It is the cheapest precision you will ever buy.",
  ],
  "engineering-physics": [
    "Deflection goes as L³ and as 1/I, so span and cross-section dominate every beam design. Taller sections beat wider ones because I grows with the cube of depth.",
  ],
  "lagrangian-mechanics": [
    "If L does not contain a coordinate, its conjugate momentum is conserved. Finding the cyclic coordinate is often faster than any force analysis.",
  ],
  "advanced-thermodynamics": [
    "For an entropy change between two states, invent a reversible path — isothermal plus isochoric plus isobaric segments — and add the pieces. Entropy is a state function, so the path is yours to choose.",
  ],
  "advanced-networks": [
    "An infinite ladder is self-similar: R_in = R_series + (R_shunt ∥ R_in). That one equation solves every ladder problem in one line.",
  ],
};
