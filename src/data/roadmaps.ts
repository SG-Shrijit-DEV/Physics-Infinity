export interface Milestone {
  label: string;
  detail: string;
  chapterIds: string[];
}

export interface Roadmap {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  audience: string;
  promise: string;
  milestones: Milestone[];
  weeklyLoad: string;
  warning?: string;
}

export const ROADMAPS: Roadmap[] = [
  {
    slug: "class10-to-boards",
    title: "Class 10 → Boards, with depth",
    subtitle: "Finish the board syllabus properly, then bridge into real physics",
    duration: "6 months",
    hue: "gluon",
    audience: "Class 9–10 students",
    promise: "Look beyond the textbook level while staying ahead of your board syllabus.",
    weeklyLoad: "4–5 hours",
    milestones: [
      { label: "Measurement & graph fluency", detail: "Units, errors, graphs. Non-negotiable before any numerical work.", chapterIds: ["units-dimensions", "graphs-data-analysis", "math-trigonometry"] },
      { label: "Light & optics", detail: "Ray optics with sign conventions handled properly, plus the eye.", chapterIds: ["ray-optics", "math-coordinate-geometry"] },
      { label: "Electricity", detail: "Circuits, Ohm's law, power and household electricity.", chapterIds: ["current-electricity", "ohms-law-circuits"] },
      { label: "Magnetic effects", detail: "Field patterns, the motor effect and induction intuition.", chapterIds: ["magnetic-effects", "magnetic-materials", "emi"] },
      { label: "Bridge into Class 11", detail: "Vectors and kinematics at the level Class 11 will assume.", chapterIds: ["vectors", "kinematics-1d", "kinematics-2d"] },
    ],
  },
  {
    slug: "class10-to-jee-main",
    title: "Class 10 → JEE Main",
    subtitle: "Two years of steady coverage with PYQ drilling from year one",
    duration: "24 months",
    hue: "plasma",
    audience: "Class 10 finishing students",
    promise: "Full syllabus at JEE Main depth, with mock-test stamina built early.",
    weeklyLoad: "6–8 hours",
    milestones: [
      { label: "Foundations (months 1–2)", detail: "Measurement, vectors, trigonometry, calculus and graphs.", chapterIds: ["units-dimensions", "error-analysis", "vectors", "math-trigonometry", "math-calculus-1", "graphs-data-analysis"] },
      { label: "Mechanics (months 3–8)", detail: "The largest block — kinematics through rotation and gravitation.", chapterIds: ["kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion", "work-energy-power", "momentum-collisions", "rotation", "gravitation"] },
      { label: "Waves & thermal (months 9–13)", detail: "Oscillations, waves, fluids, thermal physics and thermodynamics.", chapterIds: ["shm", "waves", "fluid-statics", "fluid-dynamics", "kinetic-theory", "thermodynamics", "heat-transfer"] },
      { label: "Electromagnetism (months 14–19)", detail: "Electrostatics to AC, plus EM waves.", chapterIds: ["electrostatics", "electric-potential", "capacitance", "current-electricity", "ohms-law-circuits", "magnetic-effects", "magnetic-materials", "emi", "alternating-current", "em-waves"] },
      { label: "Optics & modern (months 20–22)", detail: "Ray and wave optics, then quanta and semiconductors.", chapterIds: ["ray-optics", "wave-optics", "photoelectric", "atoms", "nuclei", "semiconductors"] },
      { label: "Revision & full mocks (months 23–24)", detail: "Ten years of PYQs chapter-wise, then full timed papers.", chapterIds: ["math-calculus-2", "elasticity", "surface-tension"] },
    ],
  },
  {
    slug: "class10-to-jee-adv",
    title: "Class 10 → JEE Advanced",
    subtitle: "The full tree, with advanced problem-solving woven in early",
    duration: "24 months",
    hue: "quark",
    audience: "Students targeting AIR < 1000",
    promise: "Every chapter taken to JEE Advanced depth, plus olympiad-grade problem techniques.",
    weeklyLoad: "10–14 hours",
    warning: "This is a heavy track. Do not start it unless you can realistically hold 10+ hours per week for two years.",
    milestones: [
      { label: "Foundations + calculus (months 1–2)", detail: "Do not skip calculus. Advanced mechanics is unreadable without it.", chapterIds: ["units-dimensions", "error-analysis", "vectors", "math-calculus-1", "math-calculus-2", "math-differential-equations", "scientific-notation-approximation"] },
      { label: "Mechanics to olympiad depth (months 3–9)", detail: "Every mechanics chapter plus the hardness layer on top.", chapterIds: ["kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion", "work-energy-power", "centre-of-mass", "momentum-collisions", "rotation", "equilibrium-flexibility", "gravitation"] },
      { label: "Oscillations, waves, fluids (months 10–14)", detail: "SHM, physical pendulums, wave superposition, Bernoulli and viscosity.", chapterIds: ["shm", "waves", "elasticity", "fluid-statics", "fluid-dynamics", "surface-tension"] },
      { label: "Thermal physics (months 15–16)", detail: "Includes entropy and the second law at exam depth.", chapterIds: ["thermal-expansion", "kinetic-theory", "thermodynamics", "heat-transfer"] },
      { label: "Electromagnetism (months 17–21)", detail: "Gauss, potential, capacitors, networks, fields, induction, AC.", chapterIds: ["electrostatics", "electric-potential", "capacitance", "electrostatics-conductors", "current-electricity", "ohms-law-circuits", "magnetic-effects", "magnetic-materials", "emi", "alternating-current", "em-waves"] },
      { label: "Optics & modern (months 22–23)", detail: "Including diffraction and polarisation, which many students skip.", chapterIds: ["ray-optics", "wave-optics", "diffraction", "polarisation", "photoelectric", "atoms", "nuclei", "semiconductors"] },
      { label: "Advanced integration (month 24)", detail: "Multi-concept sets, matrix-match and integer formats, full mocks.", chapterIds: ["problem-solving-masterclass"] },
    ],
  },
  {
    slug: "class10-to-nsep",
    title: "Class 10 → NSEP",
    subtitle: "Breadth, estimation and intuition for the first olympiad filter",
    duration: "12–18 months",
    hue: "photon",
    audience: "Class 9–11 olympiad aspirants",
    promise: "NSEP rewards reasoning speed and physical intuition more than formula recall.",
    weeklyLoad: "6–8 hours",
    milestones: [
      { label: "Measurement & estimation", detail: "Dimensional analysis and Fermi reasoning are examinable skills here.", chapterIds: ["units-dimensions", "error-analysis", "scientific-notation-approximation", "graphs-data-analysis"] },
      { label: "Complete mechanics", detail: "Everything up to rotation and gravitation, with conceptual depth.", chapterIds: ["vectors", "kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion", "work-energy-power", "momentum-collisions", "rotation", "gravitation"] },
      { label: "Waves & thermal", detail: "SHM, waves, fluids and thermodynamics at olympiad depth.", chapterIds: ["shm", "waves", "fluid-statics", "fluid-dynamics", "kinetic-theory", "thermodynamics"] },
      { label: "Electricity & magnetism", detail: "Including conductor shielding and induction.", chapterIds: ["electrostatics", "electric-potential", "capacitance", "current-electricity", "magnetic-effects", "magnetic-materials", "emi"] },
      { label: "Optics & modern", detail: "Interference and the photoelectric effect carry many marks.", chapterIds: ["ray-optics", "wave-optics", "photoelectric", "atoms", "nuclei"] },
      { label: "NSEP drilling", detail: "Ten years of papers under timed conditions, plus estimation challenges.", chapterIds: ["relativity", "semiconductors"] },
    ],
  },
  {
    slug: "class10-to-inpho",
    title: "Class 10 → INPhO",
    subtitle: "Long-form olympiad problems and a real experimental section",
    duration: "24 months",
    hue: "tachyon",
    audience: "Students aiming for the INPhO medal list",
    promise: "Structured solution writing, error budgets and the mathematical methods the exam assumes.",
    weeklyLoad: "12–16 hours",
    milestones: [
      { label: "Foundations & calculus", detail: "Calculus, differential equations and approximation before olympiad mechanics.", chapterIds: ["units-dimensions", "error-analysis", "vectors", "math-calculus-1", "math-calculus-2", "math-differential-equations"] },
      { label: "Mechanics to olympiad level", detail: "Rotation, angular momentum and rigid-body dynamics are heavily examined.", chapterIds: ["kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion", "work-energy-power", "centre-of-mass", "momentum-collisions", "rotation", "gravitation", "lagrangian-mechanics"] },
      { label: "Oscillations, waves, fluids", detail: "Including damped/driven oscillators and wave superposition.", chapterIds: ["shm", "waves", "fluid-statics", "fluid-dynamics", "surface-tension", "elasticity"] },
      { label: "Thermodynamics", detail: "The first and second laws plus statistical ideas.", chapterIds: ["kinetic-theory", "thermodynamics", "heat-transfer", "advanced-thermodynamics"] },
      { label: "Electromagnetism", detail: "Gauss, capacitance, networks, induction and Maxwell's picture.", chapterIds: ["electrostatics", "electric-potential", "capacitance", "current-electricity", "ohms-law-circuits", "magnetic-effects", "magnetic-materials", "emi", "alternating-current", "advanced-electrodynamics"] },
      { label: "Optics, modern & relativity", detail: "Wave optics, quanta, Bohr, nuclei, and special relativity.", chapterIds: ["ray-optics", "wave-optics", "photoelectric", "atoms", "nuclei", "relativity", "quantum-intro"] },
      { label: "Experimental mastery", detail: "Error budgets, least-squares fitting and lab reporting.", chapterIds: ["olympiad-lab-experiments", "problem-solving-masterclass", "mathematical-physics"] },
    ],
  },
  {
    slug: "class10-to-ipho",
    title: "Class 10 → IPhO",
    subtitle: "The longest road, taken seriously",
    duration: "30–36 months",
    hue: "tachyon",
    audience: "Students aiming for the international team",
    promise: "Everything in the INPhO track, plus university mathematics and advanced theory.",
    weeklyLoad: "16–20 hours",
    warning: "IPhO selection is extremely competitive. This roadmap assumes olympiad-level commitment from Class 9 onward.",
    milestones: [
      { label: "Mathematics first", detail: "Vector calculus, series, complex numbers and differential equations.", chapterIds: ["math-calculus-1", "math-calculus-2", "math-differential-equations", "mathematical-physics", "vectors"] },
      { label: "Classical mechanics complete", detail: "Including Lagrangian methods and advanced rigid-body dynamics.", chapterIds: ["kinematics-1d", "kinematics-2d", "newtons-laws", "friction", "circular-motion", "work-energy-power", "centre-of-mass", "momentum-collisions", "rotation", "gravitation", "lagrangian-mechanics", "problem-solving-masterclass"] },
      { label: "Oscillations & waves", detail: "Coupled oscillators, standing waves and the wave equation.", chapterIds: ["shm", "waves", "elasticity"] },
      { label: "Fluids & thermal", detail: "Including statistical mechanics and free energy.", chapterIds: ["fluid-statics", "fluid-dynamics", "surface-tension", "kinetic-theory", "thermodynamics", "heat-transfer", "advanced-thermodynamics"] },
      { label: "Electrodynamics", detail: "Maxwell's equations, Poynting vector and radiation.", chapterIds: ["electrostatics", "electric-potential", "capacitance", "current-electricity", "magnetic-effects", "magnetic-materials", "emi", "alternating-current", "em-waves", "advanced-electrodynamics"] },
      { label: "Optics", detail: "Interference, diffraction, polarisation and resolving power.", chapterIds: ["ray-optics", "wave-optics", "diffraction", "polarisation"] },
      { label: "Modern physics", detail: "Relativity, quantum mechanics and nuclear physics.", chapterIds: ["photoelectric", "atoms", "nuclei", "relativity", "quantum-intro", "semiconductors"] },
      { label: "Tensors & experiment", detail: "Tensor methods plus a full experimental skill set.", chapterIds: ["tensor-basics", "olympiad-lab-experiments"] },
    ],
  },
  {
    slug: "class10-to-engineering",
    title: "Class 10 → Engineering Physics",
    subtitle: "Straight into the university curriculum",
    duration: "30 months",
    hue: "plasma",
    audience: "Students heading to IIT or an engineering programme",
    promise: "Map school physics onto the first-year engineering syllabus so nothing is new.",
    weeklyLoad: "8 hours",
    milestones: [
      { label: "School physics complete", detail: "Mechanics, waves, thermal and electricity at Class 12 depth.", chapterIds: ["kinematics-1d", "kinematics-2d", "newtons-laws", "work-energy-power", "rotation", "shm", "waves", "thermodynamics", "electrostatics", "current-electricity", "magnetic-effects"] },
      { label: "Calculus & mathematics", detail: "The mathematics engineering physics assumes.", chapterIds: ["math-calculus-1", "math-calculus-2", "math-differential-equations", "mathematical-physics", "vectors"] },
      { label: "Optics & modern", detail: "Lasers, interference, quanta and semiconductors.", chapterIds: ["ray-optics", "wave-optics", "diffraction", "photoelectric", "semiconductors", "atoms", "nuclei"] },
      { label: "Engineering bridge", detail: "Machine dynamics, losses, resonance and real devices.", chapterIds: ["engineering-physics", "advanced-networks", "tensor-basics"] },
      { label: "Advanced electives", detail: "Electrodynamics and quantum theory for later semesters.", chapterIds: ["advanced-electrodynamics", "quantum-intro", "relativity"] },
    ],
  },
];

export function roadmap(slug: string) {
  return ROADMAPS.find((r) => r.slug === slug);
}
