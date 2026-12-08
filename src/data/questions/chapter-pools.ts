import type { ChapterGeneratorSpec } from "./generators";

/* ────────────────────────────────────────────────────────────────
   The full chapter × stage pool plan.

   Stages 5, 6, 8 and 10 are pure numerical stages, so every chapter gets at
   least one *relevant* solved-numerical generator in each of them. The
   reasoning stages (4, 7, 9, 11, 12) also get the chapter's own concept
   bank, declared here with the pseudo-key `concept`.

   Keys are chosen per chapter by what the chapter actually teaches — a
   syllabus-heavy chapter is not wired to a Doppler generator just to fill
   a cell.
   ──────────────────────────────────────────────────────────────── */

const S = (...stages: number[]) => stages;

export const CHAPTER_POOLS: Record<string, ChapterGeneratorSpec[]> = {
  /* ── Foundations ── */
  "units-dimensions": [
    { key: "dimensional_check", stages: S(4, 5, 8) },
    { key: "percentage_error", stages: S(5, 6, 8) },
    { key: "sci_order_of_magnitude", stages: S(5, 6, 8) },
    { key: "sci_percentage_change", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "error-analysis": [
    { key: "percentage_error", stages: S(5, 6, 8, 10) },
    { key: "vernier_lc", stages: S(5, 8, 11) },
    { key: "least_squares_slope", stages: S(9, 10, 12) },
    { key: "sci_percentage_change", stages: S(6, 8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "math-trigonometry": [
    { key: "trig_resultant", stages: S(5, 6, 8) },
    { key: "trig_max_sin", stages: S(6, 8, 10) },
    { key: "trig_height_small_angle", stages: S(5, 6) },
    { key: "trig_law_cosines", stages: S(5, 8, 10) },
    { key: "calc_velocity_from_s", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "math-coordinate-geometry": [
    { key: "coord_line_distance", stages: S(5, 6, 8) },
    { key: "coord_slope_perp", stages: S(5, 6, 8) },
    { key: "cg_distance", stages: S(4, 5, 6) },
    { key: "graph_slope", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "math-calculus-1": [
    { key: "calc_derivative_velocity", stages: S(5, 6, 8) },
    { key: "calc_velocity_from_s", stages: S(5, 6, 8, 10) },
    { key: "binomial_approx", stages: S(6, 8) },
    { key: "exp_decay_fraction", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "math-calculus-2": [
    { key: "calc_work_variable", stages: S(5, 6, 8) },
    { key: "calc_integral_area", stages: S(5, 6, 8) },
    { key: "calc_definite_integral", stages: S(5, 6, 8, 10) },
    { key: "vector_work_dot", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  vectors: [
    { key: "trig_resultant", stages: S(4, 5, 6, 8) },
    { key: "vec_dot", stages: S(5, 6, 8) },
    { key: "vec_cross_magnitude", stages: S(6, 8, 10) },
    { key: "trig_law_cosines", stages: S(5, 6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "graphs-data-analysis": [
    { key: "graph_slope_value", stages: S(4, 5, 6) },
    { key: "graph_log_slope", stages: S(8, 10) },
    { key: "graph_slope", stages: S(4, 5, 6, 8) },
    { key: "least_squares_slope", stages: S(9, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "scientific-notation-approximation": [
    { key: "sci_order_of_magnitude", stages: S(4, 5, 6) },
    { key: "sci_percentage_change", stages: S(5, 6, 8) },
    { key: "binomial_approx", stages: S(4, 5, 6, 8) },
    { key: "phrase_estimate_order", stages: S(8, 9, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "math-differential-equations": [
    { key: "ode_terminal_velocity", stages: S(6, 8, 10) },
    { key: "ode_damped_frequency", stages: S(8, 10, 11) },
    { key: "exp_decay_fraction", stages: S(5, 6, 8) },
    { key: "half_life_fraction", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Mechanics ── */
  "kinematics-1d": [
    { key: "suvat_velocity", stages: S(4, 5, 6, 8) },
    { key: "suvat_distance", stages: S(5, 6, 8, 10) },
    { key: "suvat_brake_distance", stages: S(4, 5, 6) },
    { key: "suvat_stop_time", stages: S(6, 8, 10) },
    { key: "graph_slope", stages: S(5, 8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "kinematics-2d": [
    { key: "projectile_range", stages: S(5, 6, 8, 10) },
    { key: "projectile_time", stages: S(4, 5, 6) },
    { key: "projectile_max_height", stages: S(5, 6, 8) },
    { key: "river_crossing_time", stages: S(6, 8, 10) },
    { key: "vec_cross_magnitude", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "newtons-laws": [
    { key: "atwood", stages: S(5, 6, 8) },
    { key: "lift_apparent_weight", stages: S(4, 5, 6) },
    { key: "suvat_velocity", stages: S(4) },
    { key: "friction_required_force", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  friction: [
    { key: "friction_incline", stages: S(5, 6, 8, 10) },
    { key: "friction_required_force", stages: S(4, 5, 6, 8) },
    { key: "friction_angle_repose", stages: S(6, 8, 10, 11) },
    { key: "atwood", stages: S(6, 9) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "circular-motion": [
    { key: "centripetal", stages: S(4, 5, 6) },
    { key: "banker", stages: S(6, 8, 10) },
    { key: "conical_pendulum", stages: S(8, 10, 11) },
    { key: "lever_advantage", stages: S(5) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "work-energy-power": [
    { key: "work_energy", stages: S(5, 6, 8) },
    { key: "spring_energy", stages: S(4, 5, 6) },
    { key: "power_force_velocity", stages: S(4, 5, 6, 8) },
    { key: "vector_work_dot", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "centre-of-mass": [
    { key: "com_two_particles", stages: S(4, 5, 6, 8) },
    { key: "momentum_inelastic", stages: S(6, 8, 10) },
    { key: "work_energy", stages: S(5) },
    { key: "elastic_collision_v1", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "momentum-collisions": [
    { key: "momentum_inelastic", stages: S(4, 5, 6, 8) },
    { key: "elastic_collision_v1", stages: S(6, 8, 10, 11) },
    { key: "calc_definite_integral", stages: S(5) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  rotation: [
    { key: "roll_incline", stages: S(6, 8, 10, 11) },
    { key: "rotation_torque_alpha", stages: S(4, 5, 6) },
    { key: "mi_rod_center", stages: S(4, 5, 6, 8) },
    { key: "angular_momentum_conservation", stages: S(8, 10, 11) },
    { key: "spring_energy", stages: S(5) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  gravitation: [
    { key: "orbital_speed", stages: S(5, 6, 8) },
    { key: "escape_velocity", stages: S(4, 5, 6) },
    { key: "satellite_period", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  shm: [
    { key: "shm_period_spring", stages: S(4, 5, 6) },
    { key: "pendulum", stages: S(4, 5, 6, 8) },
    { key: "shm_total_energy", stages: S(6, 8, 10) },
    { key: "shm_velocity_at_x", stages: S(8, 10, 11) },
    { key: "de_omega", stages: S(5, 6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  waves: [
    { key: "wave_speed", stages: S(4, 5, 6) },
    { key: "beats", stages: S(4, 5, 6) },
    { key: "doppler", stages: S(6, 8, 10) },
    { key: "string_wave_speed", stages: S(5, 6, 8) },
    { key: "standing_wave_fundamental", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  elasticity: [
    { key: "elasticity_young", stages: S(4, 5, 6) },
    { key: "youngs_elongation", stages: S(5, 6, 8, 10) },
    { key: "conduction", stages: S(8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "equilibrium-flexibility": [
    { key: "lever_advantage", stages: S(4, 5, 6, 8) },
    { key: "atwood", stages: S(5, 6, 8) },
    { key: "friction_incline", stages: S(6, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Fluids & thermal ── */
  "fluid-statics": [
    { key: "pressure_depth", stages: S(4, 5, 6) },
    { key: "buoyancy", stages: S(5, 6, 8) },
    { key: "hydraulic_press", stages: S(4, 5, 6, 8) },
    { key: "torricelli_speed", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "fluid-dynamics": [
    { key: "bernoulli", stages: S(5, 6, 8, 10) },
    { key: "torricelli_speed", stages: S(5, 6, 8) },
    { key: "venturi_drop", stages: S(6, 8, 10) },
    { key: "pressure_depth", stages: S(4) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "surface-tension": [
    { key: "capillary_rise", stages: S(4, 5, 6, 8) },
    { key: "excess_pressure_bubble", stages: S(5, 6, 8, 10) },
    { key: "pressure_depth", stages: S(4, 6) },
    { key: "buoyancy", stages: S(8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "thermal-expansion": [
    { key: "linear_expansion", stages: S(4, 5, 6, 8) },
    { key: "calorimetry", stages: S(5, 6, 8) },
    { key: "conduction", stages: S(6, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "kinetic-theory": [
    { key: "ideal_gas", stages: S(4, 5, 6) },
    { key: "rms_speed", stages: S(5, 6, 8) },
    { key: "calf_pressure", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  thermodynamics: [
    { key: "carnot", stages: S(4, 5, 6) },
    { key: "ideal_gas", stages: S(5, 6) },
    { key: "carnot_efficiency", stages: S(6, 8, 10) },
    { key: "adiabatic_work", stages: S(8, 10, 11) },
    { key: "thermo_work_isobaric", stages: S(5, 6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "heat-transfer": [
    { key: "conduction", stages: S(4, 5, 6) },
    { key: "conduction_rate", stages: S(5, 6, 8, 10) },
    { key: "stefan_luminosity", stages: S(6, 8, 10, 11) },
    { key: "calorimetry", stages: S(5) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Electricity ── */
  electrostatics: [
    { key: "coulomb", stages: S(4, 5, 6) },
    { key: "coulomb_force", stages: S(5, 6, 8) },
    { key: "field", stages: S(5, 6, 8) },
    { key: "field_between_plates", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "electric-potential": [
    { key: "potential", stages: S(4, 5, 6) },
    { key: "electric_potential_point", stages: S(5, 6, 8) },
    { key: "field_between_plates", stages: S(6, 8, 10) },
    { key: "field", stages: S(8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  capacitance: [
    { key: "capacitance", stages: S(4, 5, 6) },
    { key: "parallel_plate_capacitance", stages: S(5, 6, 8) },
    { key: "capacitors_series", stages: S(4, 5, 6) },
    { key: "energy_stored_capacitor", stages: S(6, 8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "current-electricity": [
    { key: "resistance", stages: S(4, 5, 6) },
    { key: "ohms_law_current", stages: S(4, 5, 6, 8) },
    { key: "resistivity_wire", stages: S(5, 6, 8) },
    { key: "power_dissipated", stages: S(6, 8, 10) },
    { key: "drift_velocity", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "ohms-law-circuits": [
    { key: "emf_internal", stages: S(5, 6, 8) },
    { key: "kirchhoff_parallel_currents", stages: S(5, 6, 8) },
    { key: "power_dissipated", stages: S(6, 8) },
    { key: "networks_current_divider", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "electrostatics-conductors": [
    { key: "field", stages: S(5, 6, 8) },
    { key: "potential", stages: S(4, 5, 6) },
    { key: "coulomb_force", stages: S(6, 8, 10) },
    { key: "parallel_plate_capacitance", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Magnetism ── */
  "magnetic-effects": [
    { key: "biot_savart_wire", stages: S(4, 5, 6) },
    { key: "force_on_wire", stages: S(4, 5, 6, 8) },
    { key: "solenoid_field", stages: S(6, 8, 10) },
    { key: "lorentz_radius", stages: S(6, 8, 10) },
    { key: "cyclotron_radius", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "magnetic-materials": [
    { key: "solenoid_field", stages: S(4, 5, 6) },
    { key: "biot_savart_wire", stages: S(5, 6, 8) },
    { key: "force_on_wire", stages: S(6, 8, 10) },
    { key: "cyclotron_radius", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  emi: [
    { key: "motional_emf", stages: S(4, 5, 6) },
    { key: "mutual_inductance", stages: S(5, 6, 8) },
    { key: "ac_impedance_rl", stages: S(6, 8, 10) },
    { key: "lc_resonance", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "alternating-current": [
    { key: "reactance", stages: S(4, 5) },
    { key: "ac_impedance_rl", stages: S(5, 6, 8) },
    { key: "lc_resonance", stages: S(6, 8, 10, 11) },
    { key: "power_dissipated", stages: S(6) },
    { key: "rlc_damping", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "em-waves": [
    { key: "em_wave_relation", stages: S(4, 5, 6, 8) },
    { key: "wave_speed", stages: S(4, 5) },
    { key: "lc_resonance", stages: S(6, 8) },
    { key: "photon_energy", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Optics ── */
  "ray-optics": [
    { key: "lens_focal", stages: S(4, 5, 6) },
    { key: "snell_angle", stages: S(4, 5, 6) },
    { key: "critical_angle", stages: S(5, 6, 8) },
    { key: "mirror_image_distance", stages: S(5, 6, 8) },
    { key: "lens_power", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "wave-optics": [
    { key: "ydse_fringe", stages: S(4, 5, 6) },
    { key: "ydse_fringe_width", stages: S(5, 6, 8) },
    { key: "critical_angle", stages: S(4) },
    { key: "diffraction_minimum", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  diffraction: [
    { key: "diffraction_slit_width", stages: S(5, 6, 8) },
    { key: "ydse_fringe", stages: S(4, 5) },
    { key: "diffraction_minimum", stages: S(6, 8, 10) },
    { key: "diffraction_grating_orders", stages: S(8, 9, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  polarisation: [
    { key: "polarisation_malus", stages: S(4, 5, 6) },
    { key: "malus_intensity", stages: S(5, 6, 8) },
    { key: "critical_angle", stages: S(5, 6) },
    { key: "snell_angle", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Modern ── */
  photoelectric: [
    { key: "photoelectric", stages: S(4, 5, 6) },
    { key: "photon_energy", stages: S(4, 5, 6) },
    { key: "photoelectric_stopping", stages: S(5, 6, 8) },
    { key: "de_broglie", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  atoms: [
    { key: "bohr_energy", stages: S(4, 5, 6) },
    { key: "bohr_energy_level", stages: S(5, 6, 8) },
    { key: "hydrogen_photon", stages: S(6, 8, 10) },
    { key: "photoelectric", stages: S(5) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  nuclei: [
    { key: "half_life", stages: S(4, 5, 6) },
    { key: "half_life_fraction", stages: S(5, 6, 8) },
    { key: "mass_defect_energy", stages: S(6, 8, 10) },
    { key: "nuclei_binding_energy", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  semiconductors: [
    { key: "band_gap_wavelength", stages: S(4, 5, 6) },
    { key: "semiconductors_diode_current", stages: S(5, 6, 8) },
    { key: "power_dissipated", stages: S(4, 5) },
    { key: "resistivity_wire", stages: S(6, 8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],

  /* ── Advanced ── */
  "mathematical-physics": [
    { key: "calc_definite_integral", stages: S(5, 6, 8) },
    { key: "binomial_approx", stages: S(5, 6) },
    { key: "exp_decay_fraction", stages: S(6, 8) },
    { key: "least_squares_slope", stages: S(8, 10) },
    { key: "de_omega", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "advanced-electrodynamics": [
    { key: "field_between_plates", stages: S(5, 6, 8) },
    { key: "coulomb_force", stages: S(5, 6) },
    { key: "em_wave_relation", stages: S(8, 10, 11) },
    { key: "lc_resonance", stages: S(6, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "tensor-basics": [
    { key: "tensor_inertia_diagonal", stages: S(5, 6, 8) },
    { key: "mi_rod_center", stages: S(4, 5, 6) },
    { key: "reduced_mass", stages: S(6, 8) },
    { key: "lorentz_factor", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "problem-solving-masterclass": [
    { key: "atwood", stages: S(5, 6, 8) },
    { key: "momentum_inelastic", stages: S(6, 8) },
    { key: "virial_estimate", stages: S(8, 10, 11) },
    { key: "reduced_mass", stages: S(6, 10) },
    { key: "phrase_estimate_order", stages: S(9, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "olympiad-lab-experiments": [
    { key: "percentage_error", stages: S(4, 5, 6) },
    { key: "vernier_lc", stages: S(4, 5, 6) },
    { key: "least_squares_slope", stages: S(6, 8, 10, 11) },
    { key: "sci_percentage_change", stages: S(5, 6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "engineering-physics": [
    { key: "roll_incline", stages: S(5, 6) },
    { key: "rlc_damping", stages: S(5, 6, 8) },
    { key: "quality_factor", stages: S(6, 8, 10) },
    { key: "conduction_rate", stages: S(8, 10) },
    { key: "carnot_efficiency", stages: S(6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "lagrangian-mechanics": [
    { key: "lagrangian_energy", stages: S(5, 6, 8) },
    { key: "conjugate_momentum", stages: S(5, 6, 8) },
    { key: "shm_total_energy", stages: S(6, 8) },
    { key: "pendulum", stages: S(5, 6) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "advanced-thermodynamics": [
    { key: "atd_entropy_isothermal", stages: S(8, 10, 11) },
    { key: "partition_two_level", stages: S(5, 6, 8) },
    { key: "ideal_gas", stages: S(4, 5, 6) },
    { key: "adiabatic_work", stages: S(6, 8) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "advanced-networks": [
    { key: "networks_current_divider", stages: S(5, 6, 8) },
    { key: "kirchhoff_parallel_currents", stages: S(4, 5, 6) },
    { key: "rlc_damping", stages: S(6, 8, 10) },
    { key: "lc_resonance", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  relativity: [
    { key: "lorentz_factor", stages: S(4, 5, 6) },
    { key: "time_dilation", stages: S(5, 6, 8) },
    { key: "time_dilation_lifetime", stages: S(6, 8, 10) },
    { key: "relativistic_mass_energy", stages: S(5, 6, 8) },
    { key: "relativity_energy", stages: S(8, 10, 11) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
  "quantum-intro": [
    { key: "de_broglie", stages: S(4, 5, 6) },
    { key: "photon_energy", stages: S(4, 5, 6) },
    { key: "quantum_well", stages: S(6, 8, 10) },
    { key: "partition_two_level", stages: S(8, 10) },
    { key: "concept", stages: S(4, 7, 9, 11, 12) },
  ],
};
