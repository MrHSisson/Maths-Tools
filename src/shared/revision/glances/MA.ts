// Dimensional analysis (Further Mechanics MA). Sources: specs/knowledge/reruns/MA.
import type { Glance } from "../GlancePage";

const words: Glance["words"] = [
  ["Dimensions", "What kind of quantity something is, built from mass M, length L and time T."],
  ["[ ]", "“The dimensions of”. [area] = L²."],
  ["Dimensionless", "No M, L or T left: numbers, angles, trig ratios, a length divided by a length. [k] = 1 says this."],
  ["Dimensionally consistent", "Every term has the same dimensions."],
];

const quantities: [string, string][] = [
  ["speed, velocity", "LT⁻¹"], ["acceleration, g", "LT⁻²"], ["force, weight, tension", "MLT⁻²"],
  ["momentum, impulse", "MLT⁻¹"], ["energy, work, moment", "ML²T⁻²"], ["power", "ML²T⁻³"],
  ["density", "ML⁻³"], ["pressure", "ML⁻¹T⁻²"],
];

const jobs: Glance["jobs"] = [
  {
    name: "Find the dimensions of something",
    steps: ["Pick an equation that contains it.", "Swap every other quantity for its dimensions.", "Rearrange."],
    example: ["F = Gm₁m₂ / r²", "[G] = [F][r²] / [m²]", "= MLT⁻² × L² ÷ M²", "[G] = M⁻¹L³T⁻²"],
  },
  {
    name: "Check a formula",
    steps: ["Work out each term on its own.", "Say that numbers are dimensionless.", "Compare, and state your conclusion."],
    example: ["v² = u² + 2as", "[v²] = [u²] = L²T⁻²", "[2as] = LT⁻² × L = L²T⁻²", "All match, so it is consistent."],
  },
  {
    name: "Predict a formula",
    steps: ["Write a product with unknown powers.", "Swap in dimensions.", "Match the powers of M, L and T, then solve."],
    example: ["t = k mᵃ lᵇ gᶜ", "T = Mᵃ Lᵇ⁺ᶜ T⁻²ᶜ", "a = 0, b + c = 0, −2c = 1", "t = k √(l / g)"],
  },
];

const signals: Glance["signals"] = [
  ["“k is a dimensionless constant”", "Leave k out of the dimensions."],
  ["A unit such as N m² kg⁻²", "Turn it into dimensions, using N = kg m s⁻²."],
  ["“does not depend on m”", "The power of m is 0."],
  ["Terms added or subtracted", "Each must have the same dimensions as the others."],
  ["cos(…) or sin(…)", "What is inside has no dimensions, and nor does the result."],
];

const glance: Glance = {
  title: "Dimensional analysis",
  idea: "Every quantity in mechanics is built from mass (M), length (L) and time (T). You can only add, subtract or equate things of the same kind. That is enough to test a formula, find what a constant measures, and work out the shape of a formula you do not know.",
  words,
  know: { title: "Worth knowing by heart", rows: quantities, note: "Forgotten one? Rebuild it from a formula you do know." },
  jobsTitle: "Three jobs",
  jobs,
  signals,
  takeaways: [
    "An inconsistent formula is definitely wrong. A consistent one is only possibly right.",
    "Dimensions cannot find a number such as ½ or 2π.",
    "Predicting works for products of powers, with three equations: one each for M, L and T.",
    "Angles have units but no dimensions.",
  ],
};

export default glance;
