import type { Formula } from "./curriculum/types";

/* Extra formulas for the chapters whose formula tray was thin. */

export const EXTRA_FORMULAS: Record<string, Formula[]> = {
  "graphs-data-analysis": [
    { name: "Uncertainty of a mean", latex: "\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{N}}", note: "Random error falls as √N — average more, not better." },
    { name: "Error in a slope", latex: "\\delta g = g\\left(\\frac{\\delta m}{m}\\right)", note: "Fractional error in the slope is the fractional error in g." },
    { name: "Log–log slope", latex: "\\log y = n\\log x + \\log k", note: "A straight line on log–log axes means y = kxⁿ." },
    { name: "Goodness of fit", latex: "R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}", note: "Near 1 means the model explains the scatter." },
  ],
  "surface-tension": [
    { name: "Force on a wire", latex: "F = 2Tl", note: "Two surfaces pull on the sliding wire of a soap film." },
    { name: "Work to blow a bubble", latex: "W = 8\\pi r^2 T", note: "Surface area of a spherical film is 4πr², twice that of the sphere it encloses." },
    { name: "Excess pressure (bubble)", latex: "\\Delta p = \\frac{4T}{r}", note: "Two surfaces — double the drop result." },
    { name: "Capillary rise in a tube of radius r", latex: "h = \\frac{2T\\cos\\theta}{\\rho g r}", note: "θ > 90° gives depression, as with mercury." },
  ],
  "electrostatics-conductors": [
    { name: "Field near a curved conductor", latex: "E \\propto \\frac{1}{r}", note: "Charge density rises as the radius of curvature falls." },
    { name: "Capacitance of an isolated sphere", latex: "C = 4\\pi\\epsilon_0 R", note: "The reference case for capacitance." },
    { name: "Potential of a charged shell (inside)", latex: "V = \\frac{kQ}{R}", note: "Constant inside, so the field is zero there." },
    { name: "Force between capacitor plates", latex: "F = \\frac{\\sigma^2 A}{2\\epsilon_0}", note: "Half the field acts on the other plate." },
    { name: "Boundary condition", latex: "E_{1n} = E_{2n}\\cdot\\frac{\\epsilon_2}{\\epsilon_1}", note: "D is continuous across an interface, E is not." },
  ],
  "magnetic-materials": [
    { name: "Field inside a solenoid", latex: "B = \\mu_0\\mu_r n I", note: "The core multiplies the vacuum value." },
    { name: "Hysteresis loss", latex: "P = f\\,A_{loop}", note: "Energy lost per cycle per unit volume is the loop area." },
    { name: "Curie law", latex: "\\chi = \\frac{C}{T}", note: "Paramagnetic susceptibility falls as 1/T." },
    { name: "Magnetic moment of a current loop", latex: "m = NIA", note: "The reason a coil behaves like a bar magnet." },
    { name: "Torque on a magnet", latex: "\\tau = mB\\sin\\theta", note: "Zero when the moment aligns with the field." },
  ],
  "polarisation": [
    { name: "Unpolarised through one polariser", latex: "I = \\frac{I_0}{2}", note: "No cos² factor until the second sheet." },
    { name: "Brewster angle", latex: "\\theta_B = \\tan^{-1} n", note: "Reflected and refracted rays are perpendicular." },
    { name: "Specific rotation", latex: "\\theta = [\\alpha]\\,l\\,c", note: "Optical activity of a sugar solution." },
    { name: "Path difference in a wave plate", latex: "\\Delta = (n_e - n_o)t", note: "A quarter-wave plate needs Δ = λ/4." },
    { name: "Degree of polarisation", latex: "P = \\frac{I_{max} - I_{min}}{I_{max} + I_{min}}", note: "One for fully polarised light, zero for unpolarised." },
  ],
  "advanced-networks": [
    { name: "Thevenin equivalent", latex: "V_{Th} = V_{oc},\\; R_{Th} = \\frac{V_{oc}}{I_{sc}}", note: "Replace everything left of the terminals with one source." },
    { name: "Maximum power transfer", latex: "P_{max} = \\frac{V_{s}^2}{4R_s}", note: "Occurs at R_load = R_s, and only 50% efficient." },
    { name: "Wheatstone balance", latex: "\\frac{R_1}{R_2} = \\frac{R_3}{R_4}", note: "The bridge arm carries no current when balanced." },
    { name: "RC time constant", latex: "\\tau = RC", note: "63% charge in one τ, 99% in five." },
    { name: "Q factor", latex: "Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 RC}", note: "Higher Q means a sharper resonance." },
  ],
};
