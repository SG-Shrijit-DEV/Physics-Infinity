/* Long-form deep dives. Chapters without an inline `deepDive` fall back to these. */

export const DEEP_DIVES_A: Record<string, string> = {
  "error-analysis": `Every number you will ever report is an admission of ignorance with a size attached. That is what an error bar is: not a confession of failure, but a statement of how well you know the answer. A student who writes "g = 9.8 m/s²" has said almost nothing. A student who writes "g = 9.8 ± 0.2 m/s²" has told you about their apparatus, their method, their timing, and their honesty.

The arithmetic of errors is where most marks are lost. For a quantity built from products and powers, fractional errors add in quadrature, and each exponent becomes a multiplier: if z = a²b/c then Δz/z = √((2Δa/a)² + (Δb/b)² + (Δc/c)²). Adding them linearly is wrong, but it is safe — it overestimates, and examiners rarely penalise an overestimate as harshly as a confident wrong answer.

The deeper lesson is that error analysis tells you where to spend effort. If the reaction time of your hand contributes 3% and your ruler contributes 0.1%, buying a better ruler is a waste of money. Experimental physics is the discipline of finding the dominant term and attacking only that. The same habit transfers directly to problem solving: find the term that matters, and ignore the rest with justification rather than by accident.`,

  "math-trigonometry": `Trigonometry in physics is not about triangles. It is the language of anything that repeats, anything that rotates, and anything that resolves into components — which is to say, nearly everything.

The first reason it appears everywhere is resolution. A force at an angle is two forces in disguise, and the disguise is (cos θ, sin θ). Choosing the axes is therefore a physics decision with mathematical consequences: put one axis along the acceleration and the trigonometry collapses; put it along the slope and the geometry collapses. The best students choose axes before writing a single equation.

The second reason is that sine and cosine are the solutions to the two most important differential equations in physics — simple harmonic motion and the wave equation. Every oscillation, every wave, every AC circuit and every quantum state is built from these. That is why the same function that gives you the horizontal component of a velocity also gives you the displacement of a pendulum a second later. Understanding that they are the same object is the difference between doing trigonometry and using it.`,

  "math-coordinate-geometry": `Coordinate geometry is the bridge between a picture and an equation, and physics lives on that bridge. A trajectory is a parabola; a circular orbit is x² + y² = R²; a field line is a curve whose tangent is the field vector. Every time you draw a diagram you are doing geometry, and every time you compute you are doing algebra — coordinate geometry is what lets you move between the two without losing information.

The practical payoff is that geometry can eliminate algebra. If a problem has a symmetry, the equation must respect it, which usually kills half the terms before you write them. If a point lies on a circle, its coordinates are (R cos θ, R sin θ) and the constraint is automatic — you have traded two unknowns for one angle. This is the single most common transformation in olympiad mechanics.

The deeper idea is that coordinates are a choice, not a fact. The physics is coordinate-free; the equations are not. Choosing well is a skill, and it is the skill that separates a two-line solution from a two-page one.`,

  "math-calculus-1": `Physics without calculus is a collection of special cases. Physics with calculus is a set of general laws. That is not an exaggeration: the definition of velocity as dx/dt is what allows velocity to exist at an instant at all, and the definition of acceleration as dv/dt is what allows forces to change motion continuously rather than in jumps.

The step that matters most is the chain rule, in the form a = v dv/dx. It converts a time problem into a space problem. Almost every problem where the force depends on position — springs, gravity, electric fields — is unsolvable in the time variable and trivial in the space variable, and that single identity is the reason. Students who memorise the SUVAT equations without it hit a wall the moment acceleration stops being constant.

There is also a conceptual payoff. A derivative is a rate, and rates are what physics is about: charge per second, energy per metre, decay per year. Once you see every derivative as "how fast is this changing with respect to that", the notation stops being a formalism and becomes a sentence.`,

  "math-calculus-2": `Integration is accumulation, and accumulation is how physics builds large things out of small ones. A rod's mass is the sum of its elements; the work done is the sum of force times displacement; the charge on a plate is the sum of charge density times area. Every one of those is an integral, and every one of them is the same idea wearing different units.

The fundamental theorem is the reason this is practical rather than merely conceptual: you can compute an accumulated quantity by finding an antiderivative and evaluating it at two limits. That is why the area under a force–displacement graph equals the work done, and why the area under a velocity–time graph equals the displacement. Areas in physics are never just areas.

Definite integrals also carry physical limits that indefinite ones do not. The limits are usually where the interesting physics is: from the surface to infinity, from the centre to the rim, from t = 0 to the moment of impact. Choosing them correctly is half the problem, and forgetting them is the most common error in an exam.`,

  vectors: `A vector is not "a quantity with direction". That definition is memorised and useless. A vector is a quantity whose components mix in a specific way when you rotate your axes — which is to say, a quantity that exists independently of the coordinate system you happen to be using.

That distinction has consequences. Force is a vector, so writing "F = 10 N" is incomplete until you say along what. Momentum is a vector, so two momenta can cancel. Angular momentum is a pseudovector, which is why it behaves oddly under reflection and why the cross product is needed at all. Even the electric field is a vector, which is the reason a charged particle's acceleration depends on the direction it is already moving in a magnetic field.

The practical skill is decomposition. Any vector problem is either easier in one basis or the other, and choosing the basis is the whole art. Resolve along the incline rather than horizontally; resolve along the string rather than along the rod. Then recombine, and check that your answer is independent of the choice you made — that check is what proves you understood it.`,

  "graphs-data-analysis": `A graph is an argument, not decoration. Slope and area are its two claims, and between them they answer almost every kinematics question ever asked: slope of x–t gives velocity, area under v–t gives displacement, slope of v–t gives acceleration.

The highest-value skill in experimental physics is linearisation. Almost every relationship you will meet is not linear in the raw variables — T = 2π√(L/g), pV = nRT, λ = hc/E — but they all become straight lines under the right transformation. Plot T² against L and the slope is 4π²/g. Plot ln p against ln V and the slope is −γ. A straight line through the origin is the easiest thing in science to fit and to evaluate, so the whole game is finding the transformation that produces one.

The second skill is reading a graph honestly. A curved region, an intercept that should not be there, a point that disagrees with its neighbours — all of these are information, usually about a systematic error. The students who learn to look at the deviations rather than only the fit become the experimentalists.`,

  "scientific-notation-approximation": `Estimation is not a shortcut for people who cannot calculate. It is the first line of defence against nonsense. If your exact answer for the mass of the atmosphere comes out at 5 kg, no amount of algebra will save you — but a thirty-second Fermi estimate would have caught it immediately.

The core skill is choosing the right scale and the right one or two factors. How many atoms in your body? Volume is about 10⁻¹ m³, atomic spacing about 10⁻¹⁰ m, so number density is 10³⁰ m⁻³, giving 10²⁹ atoms. Everything cancels and the answer is right to within a factor of a few. That is not luck; it is the method working.

Fermi estimation also teaches you which quantities in a formula matter. If the dominant term is a ratio of 10⁸, you can ignore a factor of 2. If the answer lives on the edge of possibility, as in the classic "can a human-powered helicopter fly?", the estimate is a genuine scientific result and not a warm-up. NSEP and INPhO both reward exactly this habit.`,

  "math-differential-equations": `Almost every nontrivial law of physics is a differential equation, because physics relates a quantity to its own rate of change. Newton's second law, the wave equation, Schrödinger's equation, the heat equation, the RC circuit, radioactive decay — the list is essentially the whole subject.

The reason is locality. A force at a point determines how velocity changes at that point, not where the particle will be tomorrow. Determinism is the claim that knowing the state now plus the rule of change determines the state later, and a differential equation is precisely that rule. Solving it is the business of turning a local rule into a global trajectory.

In practice you solve three kinds. Separable first-order equations give exponentials — decay, RC charging, terminal velocity. Second-order linear equations with constant coefficients give sines, cosines and damped oscillations. Everything else is a numerical problem. Knowing which of the three you are facing takes thirty seconds and saves an hour of algebra that cannot work.`,

  "kinematics-1d": `Kinematics is the study of motion without asking why, and that deliberate refusal is what makes it powerful. Before you can ask what force causes an acceleration, you need to know what acceleration means — and that requires separating description from explanation.

The heart of the chapter is the four kinematic quantities and their mutual relations: position, velocity, acceleration and time, connected by differentiation and integration. The SUVAT equations are not the physics; they are the special case where acceleration is constant, and they are derivable in three lines from the definitions. Students who know that never misremember a sign, because they can rebuild any of them.

The deeper idea is relative motion. There is no absolute velocity, so every velocity is a difference, and choosing the frame is a physical act. A collision is a simple exchange of momentum in the centre-of-mass frame and a messy tangle in the lab frame. Choosing the frame in which the problem is simple is the skill that carries through all of mechanics.`,

  "kinematics-2d": `Two dimensions is where motion stops being a straight line and starts being interesting. The single idea that unlocks it is independence: horizontal and vertical motions do not talk to each other, because the force of gravity acts only vertically.

That independence is what makes the projectile a parabola. The horizontal velocity is constant, the vertical velocity changes linearly, and eliminating time gives y = x tan θ − gx²/(2u²cos²θ). Every result about range, apex and complementary angles follows from that one elimination, and none of them needs to be memorised.

The chapter also introduces the vector habit that the rest of physics depends on: decompose, solve each component separately, then recombine. Uniform circular motion is the first case where that habit fails if used naively, because the acceleration is perpendicular to the velocity and the components rotate. Recognising when the frame itself is rotating — and when you need a pseudo-force — is the transition from kinematics to dynamics.`,

  "newtons-laws": `Newton's second law is not F = ma. It is F = dp/dt, and the difference matters the moment anything's mass changes: a rocket, a leaking cart, a chain falling onto a table. F = ma is the special case of constant mass, and it is the case that everyone remembers.

The three laws together are a claim about determinism. The first law defines the frames in which the second law holds, which is why it is not a special case of the second. The third law guarantees that internal forces cancel, which is why you can treat a complicated object as a single particle. Remove any one and the structure collapses.

What the chapter really teaches is the craft of the free-body diagram. Every force that acts on the body, no force that does not, and the components chosen so that the acceleration is along one axis. Ninety percent of mechanics errors are diagram errors — a missing normal force, an assumed tension, a friction direction guessed rather than deduced from the impending motion.`,

  friction: `Friction is the first place where physics asks you to accept something it cannot fully derive. The laws of dry friction — the force is proportional to the normal force, independent of contact area, and opposes impending motion — are empirical. They work remarkably well, and they are not fundamental.

Working with them requires care about the two regimes. Static friction is a constraint, not a formula: it takes whatever value up to μₛN is needed to prevent sliding. That is why a block on a slope stays put at 20° and at 30° with the same coefficient, and why the answer to "what is the friction force" is often "whatever balances the other forces". Kinetic friction is a fixed μₖN once sliding begins.

The chapter also introduces the incline, which is the single most useful laboratory in elementary mechanics. Rotate the axes and mg becomes mg sin θ along the slope and mg cos θ into it, which is where the classic tan θ = μ makes its first appearance. That angle — the angle of repose — is one of the few results in physics you can measure with a ruler and a book.`,

  "circular-motion": `Motion in a circle at constant speed is the first case where velocity changes without speed changing. That apparent paradox is the whole chapter: the acceleration is perpendicular to the velocity, pointing at the centre, and its magnitude is v²/R.

The consequence is that "centripetal force" is not a force. It is a role. Gravity plays it for a satellite, tension for a whirling stone, friction for a car on a bend, the normal force for a loop-the-loop rider. Naming the role instead of the cause is the most common conceptual failure in the topic, and it produces the familiar error of drawing a centripetal force as well as gravity.

Then there is the vertical circle, where the required centripetal force changes with position and the normal force can vanish. The minimum speed at the top of a loop, √(gR) for a ball on a track, is really a statement about when contact is lost. Understanding it as a boundary condition rather than a formula is what makes the problem tractable.`,

  "work-energy-power": `Energy is the most useful accounting system in physics because it is a scalar. Forces are vectors and have to be resolved; energy adds as a number. For any problem where you care about speeds and positions but not about times or directions, energy is the shortest route by a wide margin.

The insight that makes it work is conservative forces. For gravity, springs and electrostatics, the work done depends only on the endpoints, so you can define a potential energy. That is not a definition you can make for friction, and the reason is physically meaningful: friction converts ordered motion into heat, and you cannot get it back, so there is no function of position whose difference gives the work.

Power then ties energy to time, and to engineering. A car's acceleration is limited by power, not force, once it is fast enough — which is why acceleration feels weaker at speed. The energy viewpoint also gives you the work–energy theorem, which is often the fastest way to find a speed without ever writing a differential equation.`,

  "centre-of-mass": `The centre of mass is the answer to a surprising question: why can you treat a complicated extended object as a single point? The answer is that internal forces cancel in pairs by Newton's third law, so the motion of the centre of mass depends only on external forces. A bomb exploding mid-air follows exactly the parabola its centre of mass would have followed anyway.

That theorem is why the concept is worth a chapter. It converts an n-particle problem into one-particle problem plus internal bookkeeping. It also gives you a reference point for computing torques, and it explains why a high jumper adopts the "Fosbury flop": the centre of mass can pass under the bar while the body does not.

Finding it is an integral for a continuous body, and the answers for standard shapes are worth knowing. But the more examinable skill is the qualitative one: a body's centre of mass can lie outside the body entirely, which is why a ring rolls and a bent wire can balance in a place with no material.`,

  "momentum-collisions": `Momentum is conserved because space is uniform — that is Noether's theorem, and it is the deepest statement in the chapter. Practically, though, momentum's power is that collisions happen too fast for external forces to matter. During the 1 ms of a bat hitting a ball, gravity's impulse is negligible, so the total momentum just before equals the total just after.

That gives you a tool that energy often cannot. Energy is not conserved in an inelastic collision — it goes into deformation and heat, which you usually cannot compute. Momentum always is, independent of what the materials do. That is why ballistic pendulums, recoil problems and explosions all start with momentum and only use energy when the collision is stated to be elastic.

The centre-of-mass frame then makes everything transparent. In that frame a two-body collision is symmetric: the particles approach with equal and opposite momenta and recede the same way, with only the magnitude changed by the coefficient of restitution. Transforming back to the lab frame is bookkeeping. That is the entire theory of two-body collisions in one sentence.`,

  gravitation: `Gravitation is the first inverse-square law you meet and the one that teaches you what an inverse-square law means. The field falls off as 1/r², the potential as −1/r, and the force is the negative gradient of the potential. Those three statements are the same physics in three languages, and fluency in moving between them is the real content of the chapter.

The shell theorem is the non-obvious result: inside a uniform spherical shell the gravitational field is exactly zero, and outside the shell behaves as if all the mass were at the centre. Newton delayed publishing the Principia partly because he needed to prove it. The consequence is that the field inside the Earth grows linearly with radius, which is where the 84-minute oscillation through the Earth comes from.

Then there are the orbits. Circular orbits follow from a single force balance, but ellipses require the full two-body solution, and Kepler's three laws follow from it. The energy of an orbit — negative for bound, zero for parabolic, positive for hyperbolic — determines its type without any integration. That classification is one of the most elegant results in classical mechanics.`,

  shm: `Simple harmonic motion is the most important differential equation in physics, and the reason is that it is universal. Any system near a stable equilibrium behaves as an oscillator, because any smooth potential looks like a parabola near its minimum. That single fact covers pendulums, springs, floating cylinders, molecular vibrations, LC circuits and the lattice of a solid.

The equation is ẍ = −ω²x, and its solution is a sine. The period depends only on the restoring force and the inertia, never on the amplitude — that is what defines SHM, and it is why pendulum clocks worked for three centuries. Break the linearity, as a large-amplitude pendulum does, and the period starts to depend on amplitude, which is the first anharmonic correction.

Energy is the fast way into most problems. Total energy is ½kA², and the split between kinetic and potential is a function of position alone. Damping adds a decaying envelope and shifts the frequency; driving adds resonance. The whole of vibrations is those three ideas, and every one of them is examinable.`,

  waves: `A wave is a pattern that moves without matter moving with it, and that distinction is the first thing to understand. The medium oscillates locally; the disturbance propagates globally. A water wave does not carry water from one shore to another, and light does not need a medium at all.

The wave equation gives you the speed, v = fλ, and the medium gives you the speed, so frequency is what the source decides and wavelength is what adjusts. That is why a sound's pitch does not change when it enters a warmer room but its wavelength does. It is also why refraction is a wavelength effect, not a frequency effect.

Superposition is the second half. Two waves add, and addition produces beats when frequencies are close, standing waves when they travel in opposite directions, and interference patterns when they arrive at different phases. The mathematics of superposition is linear, which is why Fourier analysis works and why every complicated waveform is a sum of sines. Almost all of optics, acoustics and quantum mechanics is standing on this one property.`,

  elasticity: `Elasticity is where a solid stops being rigid and starts being a material. The idealised rigid body of mechanics is a fiction; real objects deform under load, and the way they deform tells you about their internal structure.

The key relationship is stress proportional to strain, and its validity is limited. Hooke's law holds up to the yield point, beyond which a material deforms permanently, and further still it fails. Engineers care about all three regimes; physicists care mostly about the first, because the constant of proportionality — Young's modulus — is a property of the material and nothing else.

The more interesting quantity is the energy stored, which is ½ × stress × strain per unit volume. That is why a spring stores energy and why a bone under load is a store of elastic energy. It also explains why a wire stretches less than you expect under its own weight — the deformation is distributed, and the effective stretch is half of what a uniform-tension calculation would give.`,

  "equilibrium-flexibility": `Equilibrium is the condition for nothing happening, and it turns out to be surprisingly rich. A body is in translational equilibrium when the net force is zero and in rotational equilibrium when the net torque is zero. Taken together, the two conditions give you the three equations of 2D statics.

The skill is choosing where to take torques. Any point works, but only one or two choices make the unknown forces drop out. Taking torques about the contact point removes the normal and friction at that point; taking them about a hinge removes the reaction at the hinge. This is not a trick, it is the same physics viewed from a convenient origin, and it is worth doing deliberately rather than by trial.

Flexibility enters through the word "equilibrium" being ambiguous. Static equilibrium is a state; stable equilibrium is a property. A ladder against a wall can be in equilibrium and still be on the edge of slipping, so the interesting question is not whether the equations are satisfied but whether small perturbations are restored. That is where the coefficient of friction re-enters and where most marks live.`,

  "fluid-statics": `A fluid at rest still has physics, and it is all pressure. Pressure is isotropic, it increases with depth as ρgh, and it acts perpendicular to every surface. Those three statements generate archimedes' principle, the hydraulic press, the barometer and the whole of hydrostatics.

The most important idea is that pressure is a scalar. It has no direction, which is why a diver's eardrum and a submarine hull feel the same pressure in every orientation at a given depth. The force, by contrast, is a vector, obtained by multiplying the pressure by the area and pointing along the normal.

Archimedes' principle then follows from a pressure difference between the top and bottom of an immersed body. That is worth deriving once rather than quoting, because the derivation immediately shows why the buoyant force acts at the centre of the displaced volume — the centre of buoyancy — and not at the centre of mass of the object. That offset is the source of every stability problem for ships and balloons.`,

  "fluid-dynamics": `Once a fluid moves, the subject becomes genuinely difficult, and the honest chapter is the one that admits it. Euler's equation, Bernoulli's equation and the continuity equation are exact only under specific assumptions: inviscid, incompressible, steady, along a streamline.

Bernoulli's equation is energy conservation per unit volume, and that framing tells you exactly when it fails. Across a vortex, no single streamline connects the two points, so the constant differs. Through a shock, the flow is not isentropic. In a viscous pipe, energy is dissipated, and the pressure drop is not recoverable. Every one of those failures is a place examiners love to test.

Continuity is simpler and more robust: what goes in must come out, so Av is constant for an incompressible fluid. That single statement explains why a river speeds up in a narrow channel, why a nozzle accelerates water, and why a hose's jet is narrower than the hose. Viscosity then adds a new layer entirely, culminating in Poiseuille's eighth-power law, which is why a small artery narrowing is so dangerous.`,

  "surface-tension": `Surface tension is the physics of small things. Pushing a needle to float, water climbing a straw, a droplet forming a sphere, a soap film spanning a wire loop — all of these are consequences of the fact that a liquid's surface costs energy.

The mechanism is molecular. A molecule at the surface has fewer neighbours than one in the bulk, so it is at higher energy, and the surface therefore minimises its area. That is why a free droplet is a sphere: the sphere is the shape with the smallest area for a given volume, and it is a minimisation, not a force.

Laplace pressure then follows, and its two versions are worth distinguishing. A liquid drop has one surface and excess pressure 2T/R; a soap bubble has two and 4T/R. Capillary rise is the balance between the pressure drop across a curved meniscus and the weight of the column. Every one of these gives a number you can check with a straw and a ruler, which is why it is the best first experiment in physics.`,
};
