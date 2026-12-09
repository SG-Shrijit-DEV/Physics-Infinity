/* Deep dives, third batch — the chapters where a longer essay does the most work. */

export const DEEP_DIVES_C: Record<string, string> = {
  "tensor-basics": `A tensor is not a matrix with more indices. It is a quantity that stays the same object when you change coordinates, while its components change in a prescribed way. That definition sounds like pedantry until you notice that every physical law must be expressible without reference to the coordinates you happened to choose — which is exactly what tensors guarantee.

The stress tensor is the best entry point. Stress is not a number, because the force across a surface depends on how the surface is oriented. To know the state fully you need, for each of three coordinate planes, the three components of force on it: nine numbers in all, and they form a rank-2 tensor. It is symmetric, so only six are independent. Diagonalise it and you get the principal stresses — three mutually perpendicular directions along which the force is purely normal.

That diagonalisation is the whole practical content of the subject. Any symmetric tensor can be rotated into a basis where it is diagonal, which is why any rigid body has three principal moments of inertia, why any stress state has three principal directions, and why the conductivity of an anisotropic crystal is described by three numbers rather than nine. The physics is not in the components; it is in the invariants — trace, determinant, and the eigenvalues.

Then there is the metric tensor, which is where tensors stop being a notation and become geometry. In Minkowski spacetime the invariant interval is ds² = c²dt² − dx² − dy² − dz², and the object that computes it is η = diag(1, −1, −1, −1). Curvature, in general relativity, is the statement that this tensor is no longer constant. Gravity becomes geometry, and the mathematics that makes the statement precise is exactly the tensor algebra in this chapter.`,

  "problem-solving-masterclass": `There is no technique that solves olympiad problems, but there are habits that reliably produce solutions, and this chapter is about those habits.

The first is to identify what is conserved before you identify what is unknown. Most hard problems are hard because there are more unknowns than equations, and the way out is not more algebra but a better choice of conserved quantity. Momentum, energy, angular momentum, charge, action — one of them almost always collapses the problem to one line. If you find yourself with five equations in five unknowns, you have probably missed a conservation law.

The second habit is dimensional analysis before calculation. If the answer must have units of time, then your candidate expression must too, and that eliminates most wrong routes instantly. Beyond units, scaling arguments tell you how the answer depends on the parameters: if a period depends on mass, stiffness and amplitude, and the problem is linear, then the amplitude cannot appear.

The third is the limiting case. Any correct answer must reduce sensibly when one parameter goes to zero or infinity. A pendulum's period must reduce to 2π√(L/g) at small amplitude. An orbit's energy must give the circular result when the eccentricity vanishes. If your formula fails a limit, the algebra is wrong, and you know it before the examiner does.

The fourth is to write the solution as you go. Olympiad marking rewards structure, and the act of writing forces you to state assumptions — which is where most marks are actually lost. A solution that says "assuming the string stays taut" and then justifies it earns more than a correct answer with no such statement.

Finally, learn to recognise the problem you have already solved. A block on a moving wedge, a bead on a rotating hoop, a charge between two plates — each is a family, and the family's trick is worth memorising while the specific answer is not.`,

  "olympiad-lab-experiments": `The experimental section is where Indian students lose the olympiad, and it is entirely avoidable. The skills required are few and old-fashioned: measure carefully, record honestly, plot properly, and state the uncertainty of everything.

Start with the instrument. Every measuring device has a least count, and every reading has an uncertainty of at least half of it. A vernier calliper reads to 0.1 mm, a screw gauge to 0.01 mm, and a travelling microscope to 0.01 mm. The first thing you write in any observation table is that number, because every subsequent uncertainty flows from it.

Then the table. Every column needs a unit and an uncertainty, and every row needs to be a real measurement, not a derived number. The most common mistake is to record only the derived quantity — the period rather than the time for twenty oscillations — which loses the information needed to analyse the error.

Then the graph. Plot the linearised relationship, never the raw one. T² against L, not T against L. V against I, not P against I². The slope and intercept are then physically meaningful, and the deviations from the fit line are the best evidence you will get about systematic error. A line through the origin that misses by a constant offset is telling you about a zero error, not about noise.

The error budget is the last step and it is where marks are awarded. State the dominant uncertainty, show how it propagates, and compare the final uncertainty with the discrepancy from the accepted value. If your result is 9.6 ± 0.3 and the accepted value is 9.81, you have agreed with theory within uncertainty. If it is 9.6 ± 0.02 and the accepted value is 9.81, you have a systematic error and you must say what it is.

The experimental questions at INPhO and APhO level are graded on exactly this reasoning, not on whether your value is close. A beautifully reasoned answer with a value 5% off will beat a lucky value with no error analysis, every time.`,

  "engineering-physics": `Engineering physics is the same physics asked a different question. Not "what is the answer" but "how sensitive is the answer to the inputs, and what happens when one of them is at its limit".

That reframing changes what matters. In a textbook problem, a factor of two is a factor of two. In an engineering problem, a factor of two in a safety margin is the difference between a design and a failure. So engineers care about worst cases, tolerances, and the derivative of the answer with respect to every parameter.

Resonance is the emblematic example. A driven oscillator has an amplitude that peaks near ω₀, and the peak height is inversely proportional to damping. A small damping gives a huge response, which is why a bridge can be destroyed by a modest wind and why a machine must never be operated at its natural frequency. The same mathematics appears in a vibrating beam, an electrical filter and a musical instrument.

Rotational dynamics is the other half. Flywheels store energy as ½Iω², which is why they are used to smooth the torque of a single-cylinder engine: the wheel absorbs energy during the power stroke and returns it during compression. It does not create power — it redistributes it in time. That distinction is exactly the kind of thing engineering physics makes explicit and school physics glosses over.

Then there is the bending of beams, where the deflection goes as FL³/48EI. The length appears cubed, which is why spans grow slowly and why girders are tall rather than wide: the second moment of area grows with the cube of the height. That single exponent explains the shape of every bridge you have ever seen, and it is a better lesson in physics than any exam question.`,

  "advanced-thermodynamics": `Classical thermodynamics tells you what is possible. Statistical mechanics tells you why. The bridge is Boltzmann's formula S = k ln Ω, and crossing it is the most intellectually satisfying move in undergraduate physics.

The idea is that a macroscopic state corresponds to many microscopic arrangements. A gas with all its molecules in one half of a box is a valid microstate, but there are vastly fewer such microstates than there are spread out evenly. The second law is then not a law of force but a statement of probability: the system evolves toward the macrostate with the most microstates, and for 10²³ particles that is not a tendency but a certainty.

The Boltzmann factor follows: the probability of occupying a state of energy E is proportional to e^{−E/kT}. From that one expression you get reaction rates, semiconductor carrier populations, the atmosphere's density profile, NMR signal strength and the temperature dependence of every chemical equilibrium. It is the most reused formula in statistical physics.

Then the free energies, and the reason they exist. At fixed T and V, the system minimises the Helmholtz energy F = U − TS. At fixed T and P it minimises the Gibbs energy G = U − TS + PV. Choosing the right potential for the constraints is not a formality: using the wrong one gives the wrong equilibrium, and understanding the difference is what separates someone who has memorised the definitions from someone who can use them.`,

  "advanced-networks": `Circuit analysis is graph theory with physics attached, and the craft is in the reductions that avoid solving the full system.

Kirchhoff's laws are the two conservation statements. Current conservation at a node, energy conservation around a loop. Together they give enough equations for any network, and for a network with n nodes that is n equations. The skill is to reduce the network before writing them.

Symmetry is the most powerful reduction. If two branches are identical and connected to the same nodes, they carry identical currents, and you can merge or delete them at will. The infinite ladder is the extreme case: the network beyond the first section is identical to the whole network, so the input resistance satisfies a quadratic and you can solve it in one line. That trick — self-similarity — appears again in transmission lines and in fractal circuits.

Then there are the standard theorems, each of which is a way of cutting the algebra. Thevenin and Norton replace any linear network with a single source and a single resistor. Superposition splits a multi-source network into one source at a time. The maximum power transfer theorem tells you the optimum load, and the fact that it occurs at only 50% efficiency is the reason power grids are designed for efficiency rather than maximum power.

The non-obvious gem is the Wheatstone bridge. When it balances, no current flows in the measuring branch, so the branch can be deleted entirely and the network solves itself. That condition of zero flow is the basis of every precise measurement technique in the subject, because detecting nothing is far more sensitive than measuring something.`,

  "quantum-intro": `Quantum mechanics begins with a single experimental fact that cannot be explained by anything classical: an electron in an atom does not radiate its energy away, and the light it emits comes out at discrete frequencies.

The escape route was to quantise. Planck quantised the energy of oscillators to explain blackbody radiation; Einstein quantised the light field to explain the photoelectric effect; Bohr quantised angular momentum to explain the hydrogen spectrum. Each was a patch, and each worked spectacularly, and none explained why.

Schrödinger's equation is the explanation, and it is an equation for a wave rather than a particle. The wave function ψ has no direct physical meaning; its squared modulus gives the probability density of finding the particle somewhere. The allowed states are those for which the wave satisfies the boundary conditions, and that is where quantisation comes from — a standing wave in a box can only have wavelengths λ = 2L/n, and that discreteness is the whole phenomenon.

The uncertainty principle is the price. Position and momentum are Fourier conjugates, so a narrow position distribution requires a broad momentum distribution and vice versa. That is not a limitation of instruments; it is a property of waves. It is also what keeps atoms from collapsing, because squeezing an electron closer to the nucleus raises its kinetic energy faster than its potential energy falls.

The conceptual shift is the hardest part of the syllabus. Students want the electron to be a small ball with a definite position, and the theory refuses. The probability amplitude interferes with itself, which is what produces the two-slit pattern one electron at a time. Learning to think in amplitudes rather than trajectories is the actual content of this chapter, and it takes longer than the equations do.`,
};
