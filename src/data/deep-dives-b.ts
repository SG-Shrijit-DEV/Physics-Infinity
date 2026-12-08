/* Deep dives, second batch — thermal, electricity, magnetism, optics, modern, advanced. */

export const DEEP_DIVES_B: Record<string, string> = {
  "thermal-expansion": `Almost nothing in engineering is designed for the temperature it will be at. Bridges have expansion joints because steel grows by a millimetre per metre per fifty degrees, and over a kilometre that is half a metre. Railway lines buckle for the same reason, and a bimetallic strip is a thermometer made of the same fact.

The physics is that the interatomic potential is not symmetric. Pull two atoms apart and the restoring force is weaker than when you push them together, so as thermal vibration grows, the average separation grows with it. That asymmetry is why nearly every material expands when heated, and why water is the famous exception below 4 °C — hydrogen bonding changes the packing.

The examinable content is the compensation of two expansions. A pendulum clock runs slow in summer; a compensated pendulum uses metals with different coefficients. A bimetallic strip bends because the two metals expand by different amounts. Every one of these is a linear-superposition argument, and once you see it that way the formulae are almost unnecessary.`,

  "kinetic-theory": `Kinetic theory is where thermodynamics becomes mechanics. Pressure is not a primitive quantity; it is momentum transfer per unit area per unit time, and the derivation from a box of bouncing molecules gives PV = (1/3)Nm⟨v²⟩. Set that equal to nRT and you have derived the ideal gas law from Newton's laws.

The deeper result is that temperature is average kinetic energy per molecule — and it is the same for all gases at the same temperature, regardless of mass. That is why hydrogen and oxygen in the same room have the same mean kinetic energy but very different speeds: v_rms ∝ 1/√M, so hydrogen is four times faster than oxygen.

The distribution is Maxwell's, and its shape carries the physics. The tail is populated even at low mean speeds, which is why evaporation cools a liquid, why chemical reactions have a threshold, and why the atmosphere does not retain hydrogen. Every statistical statement about a gas is an integral over that distribution.`,

  thermodynamics: `Thermodynamics is the most robust theory in physics because it makes almost no assumptions about what matter is made of. Its four laws hold for steam engines, black holes and living cells alike. That generality is what makes it powerful and what makes it hard: there is nothing to picture.

The first law is energy accounting — ΔU = Q − W — and the sign conventions matter more than the physics. The second law is the one with content: entropy of an isolated system never decreases, heat flows from hot to cold, and no engine exceeds Carnot efficiency. All three statements are equivalent, and being able to show that equivalence is a genuinely good test of understanding.

The practical skill is reading a P–V diagram. Work is the area under the curve, internal energy depends only on the endpoints, and heat is whatever makes the first law balance. Every cycle question reduces to those three observations, and every efficiency question is a ratio of two areas.`,

  "heat-transfer": `Heat transfer has three mechanisms and one organising principle: heat flows down a temperature gradient, and the rate depends on the mechanism. Conduction is molecular collision, convection is bulk motion, radiation is electromagnetic emission.

Conduction is Fourier's law, and the important consequence is that the rate scales with area and inversely with thickness. That is why insulation works better when thicker, why double-glazing needs the air gap rather than the glass, and why a thermos uses a vacuum. It also explains the thermal resistance of a composite wall, which is the sum of layer resistances in exactly the way series resistors add.

Radiation is the one every student underestimates. Stefan–Boltzmann gives P = εσAT⁴, and the fourth power means the numbers change fast: doubling temperature multiplies radiated power by sixteen. Wien's law places the peak wavelength, which is how we read the temperature of a star, and the greenhouse effect is a statement about which wavelengths get out and which do not.`,

  electrostatics: `Electrostatics is the chapter where the field concept is born. Instead of saying "charge A pulls charge B", you say "charge A creates a field, and the field acts on charge B", and that rewording is what allows fields to exist independently of the charges that made them — which is the whole of electromagnetic radiation.

Coulomb's law is the starting point, and Gauss's law is the version you actually use. For any symmetric distribution, choosing the right surface makes the flux integral trivial, so a line charge, an infinite sheet, a sphere and a coaxial cylinder all fall in one or two lines. Without symmetry, Gauss's law gives you a true statement and no way to solve it.

The superposition principle is what makes the whole subject computable. Fields add linearly, so any distribution is a sum of point charges — which is an integral for a continuous body. Discretising that integral is exactly what every field solver in engineering does, which is why the analytic cases are worth knowing as sanity checks.`,

  "electric-potential": `Potential is the single most useful scalar in electrodynamics, because it replaces a vector field with a number. You can add potentials as ordinary numbers, and then take one gradient to recover the field. Every circuit problem is a potential problem.

The definition is work per unit charge, which is why potential is meaningful only up to a constant. Choosing infinity as zero works for finite distributions; choosing the shell at zero works for a conductor; choosing the negative terminal at zero works for a circuit. That arbitrariness is a feature, not a bug, and choosing well removes terms immediately.

Equipotential surfaces then give you the geometry of the field for free: field lines are perpendicular to them, and they crowd where the field is strong. That is why a conductor's surface is an equipotential, and why charge piles up at sharp points — the surface has to be at one potential and the field has to be perpendicular, which forces the density to rise with curvature.`,

  capacitance: `A capacitor is two conductors and the field between them, and the whole chapter is about how that geometry stores energy. Capacitance is purely geometric for a fixed dielectric — C = ε₀A/d for a parallel plate — which is why it is the easiest circuit component to design and to compute.

The energy is ½CV², and the half is not arbitrary. It is the work done integrating V dq as the charge builds up from zero. Every time you write it without the half, you have implicitly assumed the capacitor was charged at constant voltage, which it never is.

Dielectrics then change the story. A dielectric polarises, its bound charges reduce the internal field by the factor K, and the capacitance rises by the same factor. If the capacitor is isolated, the charge is fixed and the voltage falls; if it is connected to a battery, the voltage is fixed and more charge flows. Getting that distinction right is the difference between a correct answer and a plausible sign error.`,

  "current-electricity": `Current electricity is where physics becomes engineering, and the first casualty is the distinction between current and drift velocity. Electrons drift at fractions of a millimetre per second; the light comes on instantly because the electric field propagates at nearly the speed of light. Confusing the two is the classic error.

Ohm's law is not a law. It is an empirical statement that holds for metals over a range of conditions, and it fails for diodes, gases, electrolytes and anything with a nonlinear response. The physically meaningful statement is the Drude picture: the field accelerates electrons, collisions slow them, and the balance gives a drift velocity proportional to the field, hence a current proportional to voltage.

Then there is the circuit craft. Kirchhoff's laws are conservation of charge and energy, and any network is solvable with them — but the art is in the simplification: series and parallel reduction, symmetry, the Wheatstone balance, and the recognition that a galvanometer reading zero means a branch can be deleted entirely.`,

  "ohms-law-circuits": `A circuit diagram is a graph, and circuit analysis is the art of reducing it without losing the physics. Two rules do nearly all the work: elements in series share a current, and elements in parallel share a voltage.

The potentiometer, the Wheatstone bridge and the metre bridge are all the same idea — balance two potential differences so that no current flows in the measuring branch, and read the ratio instead of the value. That is why the null method is so precise: a galvanometer detecting zero current is far more sensitive than an ammeter reading a value.

The deeper lesson is about internal resistance. Every real source has it, and it changes the answer to almost every circuit question. Maximum power transfer occurs when the load equals it, but at that point the efficiency is only 50% — which is why power grids are not designed for maximum power transfer. They are designed for maximum efficiency, at low internal resistance.`,

  "electrostatics-conductors": `A conductor in electrostatics is defined by one property: charges are free to move, so the field inside must be zero in equilibrium. Everything else follows, and it follows quickly.

The field is zero inside, so the potential is constant throughout the volume, so the surface is an equipotential. The field just outside must be perpendicular to that surface — any tangential component would push charges along it. The field just outside is σ/ε₀, and this is where the factor of two differs from a thin sheet: a conductor has no field behind the surface, so all the flux exits one face.

Shielding follows. A hollow conductor with no charge inside has zero field in the cavity regardless of what is happening outside, which is why a car protects you from lightning and a Faraday cage protects a sensitive amplifier. The converse — a charge inside a hollow conductor — is what makes the field outside independent of its position inside, and that is the reason the inside of a conductor can be a perfect screening room for a source.`,

  "magnetic-effects": `Magnetism is electricity seen from a moving frame. A current-carrying wire and a moving charge feel magnetic forces, and special relativity explains them as electrostatic forces viewed in a different frame. That is not a curiosity; it is the reason the two subjects are one.

The force law F = qv×B has three consequences worth internalising. The force is always perpendicular to velocity, so it does no work and cannot change speed — only direction. The force is linear in v, so a particle in a uniform field executes circular motion with radius mv/qB. And the force reverses with the sign of the charge, which is what makes the cyclotron work for both species in opposite senses.

The field from a current is described by Biot–Savart for arbitrary loops and Ampère for symmetric ones. Ampère's law is the analogue of Gauss and gives the field of a straight wire, a solenoid and a toroid in one line each. The solenoid result, B = μ₀nI, is the reason electromagnets have many turns.`,

  "magnetic-materials": `Matter responds to magnetic fields in three ways, and the differences are all about the size of the atomic magnetic moment and whether it can align.

Diamagnetism is universal and tiny: every atom has induced currents that oppose the applied field, giving χ of order −10⁻⁵. It is the only contribution in atoms with no unpaired electrons, which is why water, copper and bismuth are diamagnetic. Superconductors are the extreme case with χ = −1, expelling the field completely.

Paramagnetism is Curie's law: moments align against thermal agitation, giving χ ∝ 1/T. Ferromagnetism is entirely different — the moments align spontaneously in domains because of quantum exchange, and the material magnetises itself. Domains explain everything: why iron is not magnetic until magnetised, why a hard magnet keeps its state, and why heating above the Curie point destroys the order.

The hysteresis loop is the engineering summary. Its area is energy dissipated per cycle, which is why transformer cores want the thinnest loop available and permanent magnets want the fattest.`,

  emi: `Electromagnetic induction is the most consequential chapter in the syllabus, because without it there is no generator, no transformer, no motor and no electrical grid. Faraday's observation was that a changing magnetic flux through a loop drives a current, and everything else is the consequences.

Two phenomena wear the same name. Motional emf comes from a conductor moving in a field: charges experience qv×B, they separate, and a potential difference appears. Transformer emf comes from a changing field with nothing moving: the induced field curls around the changing flux. Faraday's law covers both, and Lenz's law fixes the sign — the induced effect always opposes the change that caused it.

Lenz's law is where the physics bites. It is a statement of energy conservation: if the induced current aided the change, you would get free energy. That is why a magnet falling down a copper pipe slows down, and why a generator is harder to turn when it is delivering current. Self-inductance then gives circuits inertia: current cannot change instantaneously, which is why an inductor sparks when you break a circuit.`,

  "alternating-current": `AC is where a circuit becomes complex, literally. Voltages and currents are sinusoids with phase, and adding them requires vectors or complex numbers. Once you accept phasors, the whole subject collapses into impedance arithmetic.

The crucial insight is that a capacitor's current leads its voltage by 90°, an inductor's lags by 90°, and a resistor's is in phase. In series, those phases add as vectors, which gives Z = √(R² + (X_L − X_C)²). Resonance is the point where the reactances cancel, the impedance drops to R, and the current peaks — which is why a radio tunes by changing C.

Power is the second half. Instantaneous power oscillates; average power is V_rms I_rms cos φ, and the power factor cos φ is why industry cares about phase. The transformer completes the picture: it trades voltage for current at nearly constant power, which is why power is transmitted at high voltage and low current — the losses go as I²R.`,

  "em-waves": `Maxwell's equations predict that a changing electric field produces a magnetic field and vice versa, and the two can sustain each other in empty space. The speed of that propagation is 1/√(μ₀ε₀), which comes out at 3×10⁸ m/s, and that is the whole discovery: light is an electromagnetic wave.

The structure of the wave is fixed by the equations. E and B are perpendicular to each other and to the direction of travel, they oscillate in phase, and their magnitudes are in the ratio B = E/c. There is no medium needed, which was the great scandal of the nineteenth century and the doorway to relativity.

The applications run from radio to X-rays, and the only difference is frequency. Radio propagates by diffraction around obstacles, microwaves by reflection, infrared is felt as heat, visible is absorbed by retinal molecules, ultraviolet ionises, X-rays pass through soft tissue, and gamma rays break nuclei. The same four equations cover every one of these, which is why Maxwell's work is often ranked with Newton's.`,

  "ray-optics": `Ray optics is the limit of short wavelengths, and it is astonishingly effective for a theory that throws away the wave nature of light. Five rules — propagation, reflection, refraction, dispersion, absorption — generate every lens, mirror and prism calculation you will ever do.

The crucial convention is the sign convention. Every formula in geometric optics has a sign that encodes whether the object is real or virtual, whether the image is on the transmitted or incident side. Students who learn the geometry rather than the formulae never lose marks to signs, because they can see where the image is.

Spherical mirrors are where the approximation enters. The mirror equation assumes paraxial rays, which fails visibly with spherical aberration at wide apertures. That is why real telescopes use parabolas rather than spheres — and why the sign convention, which is exact in the paraxial limit, is worth learning properly rather than memorising.`,

  "wave-optics": `Wave optics is where light shows its true nature. Interference is the demonstration: two coherent beams add as amplitudes, and the intensity depends on their phase difference.

Young's experiment is the canonical case and it is worth doing properly. The path difference is d sin θ, constructive interference demands an integer wavelength, and in the small-angle limit the fringes are equally spaced at λD/d. Every result follows from those three lines, and every one of them is a factor you can tune on a bench.

Coherence is the condition and the limitation. Laser light is coherent over metres; a filament lamp is coherent over microns, which is why its fringes wash out. That is also why the experiment was so hard to do before lasers, and why the fact that it was done with sunlight in 1801 is remarkable.`,

  diffraction: `Diffraction is the failure of ray optics, and it sets a hard limit on every optical instrument. When light passes an aperture or an edge, it spreads, and the spreading is unavoidable.

Single-slit diffraction has a distinctive signature: a bright central maximum twice as wide as the secondary maxima, with intensity falling off sharply. The envelope that modulates the fringes of a double slit is exactly this pattern, which is why a double-slit experiment with wide slits shows "missing orders" where a fringe coincides with a slit minimum.

The resolution limit follows directly. Two point sources are resolvable when the peak of one falls on the first minimum of the other, giving θ = 1.22λ/D for a circular aperture. That is why a bigger telescope sees finer detail, why a microscope cannot resolve an atom, and why lithography in semiconductor manufacturing uses ever-shorter wavelengths.`, 

  polarisation: `Polarisation is the one property of light that a wave description allows and a ray description cannot express, because it is about the orientation of the oscillation rather than its direction of travel.

Light is a transverse wave, so its electric field oscillates perpendicular to the direction of propagation. That leaves a plane of freedom: unpolarised light has a random orientation, polarised light does not, and a polariser selects one component. Malus's law then gives the transmitted intensity as cos²θ, and the reason is that the amplitude projects as cos θ.

Three commonplace phenomena are polarisation in disguise. Polaroid sunglasses cut the horizontally polarised glare from horizontal surfaces. Brewster's angle gives complete polarisation on reflection when the reflected and refracted rays are perpendicular, and the reason is geometric rather than magical. Birefringence splits a beam in a crystal, which is where the whole field of polarised optics and liquid-crystal displays comes from.`, 

  photoelectric: `The photoelectric effect is the cleanest evidence for photons, because it breaks a wave theory that can be refuted in three measurements. Intensity does not raise the maximum energy, frequency does. The threshold frequency is instantaneous, not a gradual build-up. The stopping potential is linear in frequency with slope h/e — for every metal.

Einstein's explanation is almost embarrassingly simple: light arrives in quanta of energy hν, one quantum ejects one electron, and the electron's maximum kinetic energy is the quantum energy minus the work function. That single equation won him the Nobel Prize, and it introduced the photon as a real object rather than a bookkeeping device.

The wider significance is the collapse of the classical picture. A wave's energy is spread continuously over its front; a quantum's is concentrated. Millikan verified the equation precisely, and in doing so hardened the evidence that light is genuinely quantised — including the fact that the electrons are emitted with no delay, and that a photon with slightly less than the work function does nothing at all.`,

  atoms: `The atom is where the quantum enters chemistry. Before Bohr, an electron in an orbit should radiate its energy away in a nanosecond and spiral in. The fact that it does not is the first hint that classical electrodynamics cannot describe atoms.

Bohr's postulate was that angular momentum is quantised in units of ħ, which forced the allowed radii, the allowed energies, and hence the discrete spectrum of hydrogen. The energy scale E = −13.6 eV/n² is the number that explains everything from the size of atoms to the mechanism of a neon sign. The Rydberg formula then gives the spectral series as an arithmetic pattern.

The modern explanation is the Schrödinger equation, of which Bohr's orbits are an approximation. The electron does not orbit; it occupies a probability distribution, and the quantisation comes from boundary conditions rather than a postulate. The spectra are identical, but the pictures are not, and it is worth knowing that the successful one is the later one.`,

  nuclei: `The nucleus is the one object in physics where the competition between two forces determines the size of everything. Strong force binds, Coulomb repulsion pushes apart, and the balance produces a curve of binding energy that peaks around iron — which is why fusion powers light stars, fission powers heavy ones, and iron is the end of the road for both.

The binding energy curve is worth knowing qualitatively. It rises steeply to iron, flattens, and declines slowly, which means the energy released by fusion falls as mass increases, and fission becomes favourable past the peak. That single shape explains nuclear power, stellar nucleosynthesis, and why the heavy elements can only be made in supernovae.

Radioactive decay is a purely probabilistic process, and that is why half-life is the right language. It is a first-order process, so the activity is proportional to the number of nuclei, and the decays are independent. That is precisely what makes radiocarbon dating, nuclear medicine and reactor control possible — and it is why quantum mechanical certainty was forced into the heart of physics.`,

  semiconductors: `Semiconductors are where quantum mechanics becomes the entire modern economy. Silicon has a band gap of 1.1 eV, which is small enough that thermal energy can promote a few electrons at room temperature and large enough that it is not a conductor.

Doping is the key idea: a group V atom donates an electron, a group III atom accepts one, and either way the conductivity rises by orders of magnitude while the crystal stays neutral overall. The asymmetry between holes and electrons then produces almost everything else — p-n junction diodes, bipolar transistors, solar cells, photodetectors — because the two carrier types respond in opposite directions to a field.

The diode is the emblematic device. The depletion region has a built-in field that stops diffusion; forward bias lowers it and current flows exponentially; reverse bias widens it and current stops. That single exponential makes rectification possible, and it is why every electronic device in the world still contains a piece of doped silicon.`,

  "mathematical-physics": `Physics is applied mathematics with a reality check, and this chapter is where the mathematics is made explicit so that the checking can be done. A model that is consistent and has the wrong boundary conditions is a wrong answer, however elegant.

The three great tools are differential equations, Fourier analysis and complex numbers. Differential equations turn local laws into global behaviour. Fourier analysis puts any complicated function into sinusoids, which is why linear systems are solvable at all. Complex numbers make oscillation arithmetic — a phase shift becomes multiplication by e^{iφ}, and impedance arithmetic is exactly this.

The discipline that separates good physics from good mathematics is dimensional analysis, limits, and limiting cases. Always check that the answer has the right dimensions. Always check that it reduces to a known result in a known limit. And always ask whether the answer is physically possible before checking whether it is correct.`,

  "advanced-electrodynamics": `The full Maxwell theory is a relativistic field theory, and the four equations in their differential form are the clearest statement of that. Gauss's law and the magnetic divergence law encode charge and the absence of monopoles; Faraday's law and the Ampère–Maxwell law couple the fields to their own time variation.

The consequence is the electromagnetic wave, and the Poynting vector is the energy flow. For a plane wave in vacuum it is E×B/μ₀, its magnitude is ε₀cE₀²/2, and dividing by c gives radiation pressure. Those three lines are enough to compute why a solar sail works and why laser cooling can bring atoms close to absolute zero.

Then there is the radiation of accelerated charges. A charged particle in uniform motion does not radiate; an accelerating one does, and the Liénard formula gives the power as proportional to γ⁶ in the transverse case and γ⁸ in the longitudinal case. That beaming is why synchrotron light sources are so bright and why a relativistic charge emits into a narrow forward cone — a directional and temporal consequence of a simple set of equations.`,
};
