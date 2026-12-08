export interface SimMeta {
  slug: string;
  title: string;
  blurb: string;
  chapterIds: string[];
  hue: "plasma" | "photon" | "gluon" | "quark" | "tachyon";
  tags: string[];
}

export const SIMS: SimMeta[] = [
  {
    slug: "projectile",
    title: "Projectile Lab",
    blurb: "Launch a projectile and watch the trajectory, range and apex respond live to angle and speed.",
    chapterIds: ["kinematics-2d"],
    hue: "photon",
    tags: ["kinematics", "parabola", "range"],
  },
  {
    slug: "shm",
    title: "Oscillator Bench",
    blurb: "A mass on a spring with live energy bars — see kinetic and potential energy exchange in real time.",
    chapterIds: ["shm"],
    hue: "quark",
    tags: ["SHM", "energy", "springs"],
  },
  {
    slug: "waves",
    title: "Wave Superposition",
    blurb: "Two travelling waves interfere. Change their frequencies to produce beats and standing patterns.",
    chapterIds: ["waves"],
    hue: "plasma",
    tags: ["superposition", "beats", "standing waves"],
  },
  {
    slug: "ydse",
    title: "Interference Screen",
    blurb: "Young's double slit with adjustable wavelength and slit separation — fringes redraw as you tune it.",
    chapterIds: ["wave-optics"],
    hue: "gluon",
    tags: ["interference", "fringes", "wavelength"],
  },
  {
    slug: "pendulum",
    title: "Damped Pendulum",
    blurb: "A pendulum with adjustable damping and length. Watch how the envelope decays and the period shifts.",
    chapterIds: ["shm"],
    hue: "quark",
    tags: ["pendulum", "damping", "period"],
  },
  {
    slug: "orbit",
    title: "Orbit Designer",
    blurb: "Place a satellite at a given speed and see whether it crashes, circles or escapes.",
    chapterIds: ["gravitation"],
    hue: "plasma",
    tags: ["orbits", "escape velocity", "Kepler"],
  },
  {
    slug: "field",
    title: "Electric Field Studio",
    blurb: "Two charges you can move. The field vectors and equipotentials update as you drag.",
    chapterIds: ["electrostatics", "electric-potential"],
    hue: "photon",
    tags: ["field lines", "potential", "dipole"],
  },
  {
    slug: "lens",
    title: "Ray Optics Bench",
    blurb: "Move the object and change the focal length — the ray diagram, image position and magnification update.",
    chapterIds: ["ray-optics"],
    hue: "gluon",
    tags: ["lens", "image", "magnification"],
  },
  {
    slug: "gas",
    title: "Kinetic Theory Box",
    blurb: "A box of molecules. Raise the temperature and watch the speed distribution widen.",
    chapterIds: ["kinetic-theory"],
    hue: "tachyon",
    tags: ["molecular motion", "temperature", "pressure"],
  },
  {
    slug: "relativity",
    title: "Light Clock",
    blurb: "A photon bouncing between mirrors on a moving ship. The observed tick rate reveals time dilation.",
    chapterIds: ["relativity"],
    hue: "tachyon",
    tags: ["time dilation", "Lorentz", "clocks"],
  },
];

export function sim(slug: string) {
  return SIMS.find((s) => s.slug === slug);
}
