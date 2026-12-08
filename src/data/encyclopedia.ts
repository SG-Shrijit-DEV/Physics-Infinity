export interface Entry {
  id: string;
  term: string;
  short: string;
  body: string[];
  chapterIds: string[];
  category: string;
  related: string[];
}

export const ENTRIES: Entry[] = [
  {
    id: "noether",
    term: "Noether's theorem",
    short: "Every continuous symmetry of the laws of physics produces a conservation law.",
    category: "Deep ideas",
    chapterIds: ["lagrangian-mechanics", "momentum-collisions", "work-energy-power"],
    related: ["symmetry", "angular-momentum", "lagrangian"],
    body: [
      "Emmy Noether's 1918 result is arguably the most important theorem in physics. It states that for every continuous symmetry of the action there is a corresponding conserved quantity.",
      "Translation symmetry in space gives conservation of momentum. Translation in time gives conservation of energy. Rotational symmetry gives conservation of angular momentum. Gauge symmetry gives conservation of electric charge.",
      "This inverts the usual school framing. Conservation laws are not facts about nature that we discovered by experiment; they are consequences of the symmetries of space and time themselves. The reason momentum is conserved is that empty space looks the same here as it does two metres to the left.",
      "The theorem is the reason physicists search for symmetry in every new theory. If a proposed theory has a symmetry, it automatically has a conserved quantity — and a candidate for a new observed law.",
    ],
  },
  {
    id: "symmetry",
    term: "Symmetry",
    short: "A transformation that leaves something unchanged — and the organising principle of modern physics.",
    category: "Deep ideas",
    chapterIds: ["electrostatics", "rotation", "lagrangian-mechanics"],
    related: ["noether", "gauss-law"],
    body: [
      "In physics, a symmetry is a change you can make without changing anything physical. Charge the inside of a shell any way you like: the field outside is the same. Rotate an isolated system: nothing about its motion changes.",
      "Symmetry is not just a computational shortcut, though it is the best one we have. It is how we decide which variables matter. A problem with cylindrical symmetry cannot have an answer that depends on the azimuthal angle; that single observation can eliminate half the algebra before it starts.",
      "Every conservation law, every selection rule in quantum mechanics, and every 'forbidden' decay is a statement about symmetry. When physicists say a theory is beautiful, they usually mean it has a large symmetry group.",
    ],
  },
  {
    id: "entropy",
    term: "Entropy",
    short: "A measure of how many microscopic arrangements produce the same macroscopic state.",
    category: "Deep ideas",
    chapterIds: ["thermodynamics", "advanced-thermodynamics"],
    related: ["second-law", "boltzmann"],
    body: [
      "Entropy is often described as 'disorder', which is misleading. It is a count: the number of microstates consistent with the observed macrostate. Boltzmann's formula S = k ln Ω is carved on his gravestone because it is the bridge between mechanics and thermodynamics.",
      "The second law says entropy of a closed system never decreases. This is not a force or a rule imposed from outside — it is a statement about probability. There are vastly more ways for energy to be spread out than concentrated, so a system wanders into high-entropy states with overwhelming likelihood.",
      "The arrow of time comes from this. The laws of mechanics are reversible, but entropy is not. A broken cup does not reassemble because the number of microstates corresponding to 'broken' vastly exceeds those corresponding to 'whole'.",
    ],
  },
  {
    id: "gauss-law",
    term: "Gauss's law",
    short: "The flux of the electric field through any closed surface depends only on the charge enclosed.",
    category: "Field theory",
    chapterIds: ["electrostatics", "electrostatics-conductors"],
    related: ["symmetry", "maxwell"],
    body: [
      "Gauss's law is Coulomb's law rewritten in a way that makes symmetry visible: ∮E·dA = Q_enc/ε₀. The remarkable part is that the surface can have any shape at all — the flux depends only on how much charge is inside.",
      "Its power is computational. For a sphere, cylinder or infinite plane, you can choose a surface on which the field is constant and perpendicular, and the integral becomes a product. That is how you get the field of a line charge, a shell, or an infinite sheet in one line.",
      "It is also conceptually deep: it is one of Maxwell's four equations. The magnetic analogue, ∮B·dA = 0, is the statement that magnetic monopoles do not exist.",
    ],
  },
  {
    id: "equivalence-principle",
    term: "Equivalence principle",
    short: "A uniform gravitational field is locally indistinguishable from acceleration.",
    category: "Relativity",
    chapterIds: ["gravitation", "relativity"],
    related: ["relativity", "time-dilation"],
    body: [
      "Einstein's 'happiest thought' was that a person in a closed lift cannot tell whether the floor presses up because the lift is accelerating or because the lift is sitting on a planet. Inertial mass and gravitational mass are the same quantity.",
      "The consequence is that light must bend in a gravitational field: in the accelerating lift, a beam crossing the cabin appears to curve downward. The 1919 eclipse expedition confirmed this deflection and made Einstein famous.",
      "The deeper consequence is that gravity is not a force at all but the geometry of spacetime. Objects follow the straightest available paths — geodesics — through a geometry that mass and energy have curved.",
    ],
  },
  {
    id: "time-dilation",
    term: "Time dilation",
    short: "A clock moving relative to you runs slow compared with your own clock.",
    category: "Relativity",
    chapterIds: ["relativity"],
    related: ["equivalence-principle", "lorentz"],
    body: [
      "If a clock moves at speed v relative to you, you measure its ticks to be spaced by γ = 1/√(1−v²/c²) times longer than your own. At everyday speeds γ ≈ 1 + v²/2c², which is why nobody noticed for two centuries.",
      "It is symmetric: each observer sees the other's clock running slow. This is not a paradox; the observers disagree about which events are simultaneous, and that disagreement resolves it.",
      "The most familiar confirmation is the GPS constellation. Satellite clocks are corrected for both special-relativistic slowing (about −7 μs/day) and gravitational blueshift (about +45 μs/day). Without those corrections, positions would drift by kilometres per day.",
    ],
  },
  {
    id: "lorentz",
    term: "Lorentz transformation",
    short: "The rule for converting space and time coordinates between inertial frames.",
    category: "Relativity",
    chapterIds: ["relativity", "mathematical-physics"],
    related: ["time-dilation", "four-vectors"],
    body: [
      "Before 1905, Lorentz had already written the equations that leave Maxwell's equations unchanged between frames. Einstein's contribution was to take them literally: space and time themselves transform, not just the mathematics of the fields.",
      "x' = γ(x − vt) and t' = γ(t − vx/c²). The second equation is the shocking one: time depends on position. Two events simultaneous in one frame (Δt = 0) are not simultaneous in another (Δt' = −γvΔx/c²).",
      "In four-vector language, the transformation is a rotation in spacetime. That is why the invariant interval s² = c²t² − x² plays the role that distance plays in ordinary geometry.",
    ],
  },
  {
    id: "four-vectors",
    term: "Four-vectors",
    short: "Space and time packaged into a single object that all inertial frames agree about.",
    category: "Relativity",
    chapterIds: ["relativity", "tensor-basics"],
    related: ["lorentz", "tensor"],
    body: [
      "A four-vector has one time component and three space components and transforms under the Lorentz transformation in a fixed way. The position four-vector is (ct, x, y, z); the momentum four-vector is (E/c, pₓ, p_y, p_z).",
      "The power of the formalism is invariance. Just as rotating a stick does not change its length, changing frames does not change the 'length' of a four-vector — the Minkowski norm. For momentum, that norm gives E² − p²c² = m²c⁴, valid in every frame.",
      "Almost every olympiad relativity problem is fastest when solved by identifying the invariant and evaluating it in the two frames that make it trivial.",
    ],
  },
  {
    id: "tensor",
    term: "Tensor",
    short: "A quantity whose components transform in a specified way under coordinate changes.",
    category: "Mathematics",
    chapterIds: ["tensor-basics", "mathematical-physics"],
    related: ["four-vectors", "stress"],
    body: [
      "A scalar is a rank-0 tensor, a vector is rank-1, and a matrix of components that transforms with two copies of the transformation rule is rank-2. The definition is entirely about transformation behaviour.",
      "Physics is full of rank-2 tensors: the stress tensor, the strain tensor, the inertia tensor, the conductivity tensor of an anisotropic crystal, and the metric tensor of spacetime. Their common property is that the physical statement they encode cannot depend on the coordinates you chose.",
      "The practical tool is diagonalisation. Any symmetric tensor can be rotated to principal axes where it becomes diagonal — which is why any rigid body has three principal moments of inertia, and why any stress state has three principal directions.",
    ],
  },
  {
    id: "stress",
    term: "Stress tensor",
    short: "The complete state of internal force at a point, as a 3×3 array.",
    category: "Materials",
    chapterIds: ["tensor-basics", "elasticity"],
    related: ["tensor"],
    body: [
      "Stress is not a single number because the force across a surface depends on the surface's orientation. To know the state fully, you need, for each of three coordinate planes, the three components of force: nine numbers in all.",
      "The array is symmetric (σ_ij = σ_ji), so only six components are independent. Diagonalise it and you get principal stresses — the three mutually perpendicular directions on which the force is purely normal.",
      "Failure criteria in engineering are written in terms of these principal stresses: von Mises for ductile yielding, Mohr–Coulomb for brittle fracture. The reason a crack propagates in a particular direction is that the stress tensor has a particular orientation.",
    ],
  },
  {
    id: "boltzmann",
    term: "Boltzmann factor",
    short: "The relative probability of occupying a state falls exponentially with its energy.",
    category: "Statistical physics",
    chapterIds: ["advanced-thermodynamics", "kinetic-theory"],
    related: ["entropy", "partition-function"],
    body: [
      "At temperature T, the probability of finding a system in a state of energy E is proportional to e^{−E/kT}. k is Boltzmann's constant, 1.381 × 10⁻²³ J/K.",
      "The factor explains an enormous range of phenomena: why reaction rates rise steeply with temperature, why semiconductors conduct when heated, why the atmosphere thins with altitude, and why nuclear fusion needs millions of kelvin.",
      "Its practical use is the ratio trick: the population ratio between two states is exp(−ΔE/kT). Every laser, every NMR measurement and every two-level system calculation begins there.",
    ],
  },
  {
    id: "partition-function",
    term: "Partition function",
    short: "The sum over all states that generates every thermodynamic quantity.",
    category: "Statistical physics",
    chapterIds: ["advanced-thermodynamics"],
    related: ["boltzmann", "entropy"],
    body: [
      "Z = Σ e^{−E_i/kT} encodes all the accessible states of a system and their Boltzmann weights. Once you can write Z, thermodynamics follows by differentiation.",
      "The Helmholtz free energy is F = −kT ln Z; entropy, pressure and heat capacity are its derivatives. This is why statistical mechanics is powerful: a single sum replaces a page of thermodynamic identities.",
      "For a two-state system with energies 0 and Δ, Z = 1 + e^{−Δ/kT}. Every result — heat capacity, magnetisation, population difference — comes from differentiating that one expression.",
    ],
  },
  {
    id: "schrodinger",
    term: "Schrödinger equation",
    short: "The wave equation whose solutions give the allowed states of a quantum system.",
    category: "Quantum",
    chapterIds: ["quantum-intro"],
    related: ["uncertainty", "wavefunction"],
    body: [
      "The time-independent form is −(ħ²/2m)ψ'' + Vψ = Eψ. It is an eigenvalue problem: the allowed energies E are exactly those for which the wave function satisfies the boundary conditions.",
      "For an infinite well of width L, the boundary conditions force ψ to vanish at both walls, which permits only standing waves with L = nλ/2. That single constraint produces quantised energy E_n = n²h²/8mL².",
      "The equation is not derived in elementary treatments because there is nothing more fundamental to derive it from. Its justification is that it works — to spectacular precision, across atoms, molecules, nuclei and semiconductors.",
    ],
  },
  {
    id: "uncertainty",
    term: "Uncertainty principle",
    short: "Position and momentum cannot both be sharply defined.",
    category: "Quantum",
    chapterIds: ["quantum-intro"],
    related: ["schrodinger", "wavefunction"],
    body: [
      "ΔxΔp ≥ ħ/2. This is not a statement about clumsy instruments; it is a property of the state itself. A state with a very narrow position spread is necessarily a superposition of many momenta.",
      "The principle explains why atoms have a minimum size: squeezing an electron closer to the nucleus lowers its potential energy but raises its kinetic energy faster, so there is an optimal radius.",
      "It also explains why the ground state of a well has non-zero energy, why a particle cannot sit at the bottom of a potential with zero motion, and why the classical limit is recovered for heavy objects.",
    ],
  },
  {
    id: "wavefunction",
    term: "Wave function",
    short: "The mathematical object whose squared modulus gives probability densities.",
    category: "Quantum",
    chapterIds: ["quantum-intro"],
    related: ["schrodinger", "uncertainty"],
    body: [
      "In quantum mechanics, the state of a particle is described by a complex function ψ(x, t). |ψ|² gives the probability density of finding the particle at x.",
      "The function carries phase, and phase is not decoration: interference between amplitudes is what produces every quantum effect. Two paths that lead to the same outcome add as amplitudes, then get squared.",
      "The function must be normalised so that total probability is one, single-valued, and continuous with continuous derivative wherever the potential is finite. These conditions are precisely what produce quantisation.",
    ],
  },
  {
    id: "maxwell",
    term: "Maxwell's equations",
    short: "Four equations that contain all of classical electricity, magnetism and light.",
    category: "Field theory",
    chapterIds: ["em-waves", "advanced-electrodynamics"],
    related: ["gauss-law", "poynting"],
    body: [
      "Gauss's law for electricity, Gauss's law for magnetism, Faraday's law of induction and Ampère's law with the displacement current. Together they determine the fields from the charges and currents.",
      "Maxwell added one term — the displacement current — to make the equations self-consistent. The consequence was the prediction of electromagnetic waves travelling at c = 1/√(μ₀ε₀), which is how light became an electromagnetic phenomenon.",
      "In covariant form the equations compress into two: ∂_μF^{μν} = μ₀J^ν and ∂_μF̃^{μν} = 0. This is why they survive relativity — they were relativistic before relativity existed.",
    ],
  },
  {
    id: "poynting",
    term: "Poynting vector",
    short: "The direction and rate of electromagnetic energy flow: S = E×B/μ₀.",
    category: "Field theory",
    chapterIds: ["advanced-electrodynamics", "em-waves"],
    related: ["maxwell"],
    body: [
      "Energy in an electromagnetic field flows at a rate given by S = E×B/μ₀. Integrate it over a surface and you have the power crossing that surface.",
      "The result has a counterintuitive consequence: in a simple DC circuit, the energy does not travel inside the copper wire. It flows through the space around the wire, from the battery to the resistor, with the wire merely guiding the fields.",
      "For a plane wave in vacuum, |S| = (1/2)ε₀cE₀², which is the intensity. Divide by c to get the radiation pressure that powers solar sails and limits laser cooling.",
    ],
  },
  {
    id: "second-law",
    term: "Second law of thermodynamics",
    short: "Heat flows spontaneously from hot to cold; entropy of a closed system never decreases.",
    category: "Thermodynamics",
    chapterIds: ["thermodynamics", "heat-transfer"],
    related: ["entropy", "carnot"],
    body: [
      "The Kelvin–Planck form: no process can convert heat completely into work in a cycle. The Clausius form: no process can move heat from cold to hot with no other effect.",
      "The law forbids a perfect engine (which would need a cold reservoir at 0 K) and a perfect refrigerator (which would need zero work input). Both are literally impossible, not just difficult.",
      "Statistically it is a statement about probability, and it is the only fundamental law of physics that distinguishes the future from the past. Time's arrow is entropy's arrow.",
    ],
  },
  {
    id: "carnot",
    term: "Carnot cycle",
    short: "The most efficient possible engine between two temperatures.",
    category: "Thermodynamics",
    chapterIds: ["thermodynamics"],
    related: ["second-law", "entropy"],
    body: [
      "Two isotherms and two adiabats, all reversible. Efficiency η = 1 − T_c/T_h depends only on the two reservoir temperatures — not on the working substance.",
      "The result is a hard ceiling. No engine — steam, diesel, nuclear or biological — can exceed it between given temperatures. Real engines fall short because they run irreversibly.",
      "Run backward, the same cycle is a refrigerator or heat pump. Its coefficient of performance is COP = T_c/(T_h − T_c), which is why heat pumps move far more heat than the work they consume.",
    ],
  },
  {
    id: "angular-momentum",
    term: "Angular momentum",
    short: "The rotational analogue of momentum, conserved when external torque vanishes.",
    category: "Mechanics",
    chapterIds: ["rotation", "momentum-collisions"],
    related: ["noether", "torque"],
    body: [
      "L = Iω for a rigid body, r×p for a particle. It is conserved whenever external torque is zero, which is why a figure skater speeds up when pulling her arms in and why a gyroscope keeps its axis fixed.",
      "Conservation of angular momentum explains planetary orbits more directly than forces do: Kepler's equal-area law is exactly L = constant.",
      "In quantum mechanics the same quantity is quantised in units of ħ. That quantisation is the reason atomic spectra have discrete lines.",
    ],
  },
  {
    id: "torque",
    term: "Torque",
    short: "The rotational effect of a force: τ = r×F.",
    category: "Mechanics",
    chapterIds: ["rotation", "equilibrium-flexibility"],
    related: ["angular-momentum"],
    body: [
      "Torque is the cross product of the position vector and the force, so only the component of force perpendicular to r matters. A force through the pivot produces no rotation at all.",
      "The rotational second law τ = Iα follows from applying Newton's second law to each mass element. For a rigid body, the internal forces produce zero net torque, which is why only external torques matter.",
      "In equilibrium problems, choosing the pivot for the torque equation to pass through an unknown force eliminates it immediately — the single most useful trick in statics.",
    ],
  },
  {
    id: "differentiation",
    term: "Derivative as a rate",
    short: "The instantaneous rate of change of one quantity with respect to another.",
    category: "Mathematics",
    chapterIds: ["math-calculus-1", "kinematics-1d"],
    related: ["integration"],
    body: [
      "The derivative is the limit of a ratio of small changes: dy/dx as Δx → 0. In physics the notation carries meaning: dv/dt is acceleration, dx/dt is velocity, dq/dt is current.",
      "The chain rule is what makes physics work across variables. a = dv/dt = (dv/dx)(dx/dt) = v dv/dx converts a time problem into a space problem, which is how every variable-force problem gets solved.",
      "Physically, a derivative is the answer to 'at this instant, how fast is this changing?' — the slope of the tangent, the reading on a speedometer, the steepness of a potential.",
    ],
  },
  {
    id: "integration",
    term: "Integral as accumulation",
    short: "The sum of infinitely many small contributions.",
    category: "Mathematics",
    chapterIds: ["math-calculus-2", "work-energy-power"],
    related: ["differentiation"],
    body: [
      "An integral adds up contributions: work is ∫F dx, charge is ∫λ dx, field is ∫dE. Each of these is an integral because the contributing quantity changes continuously across the region.",
      "Definite integrals also compute areas, which is why 'area under the F–x curve' and 'work done' are the same statement.",
      "The fundamental theorem connects the two operations: differentiation and integration are inverse. That is why you can compute an area by finding an antiderivative and evaluating it at the limits.",
    ],
  },
];

export function entry(id: string) {
  return ENTRIES.find((e) => e.id === id);
}

export const CATEGORIES = [...new Set(ENTRIES.map((e) => e.category))];
