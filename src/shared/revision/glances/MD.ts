// Circular motion (Further Mechanics MD). Sources: specs/knowledge/reruns/MD.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Circular motion",
  idea: "Anything moving in a circle is always accelerating towards the centre, even at constant speed. Whatever real forces act (tension, friction, a reaction, weight), together they must supply mv²/r towards the centre. In a vertical circle the speed changes too, and energy tells you how.",
  words: [
    ["Angular speed, ω", "Radians turned each second."],
    ["Period", "Time for one full turn: 2π/ω."],
    ["Towards the centre (radial)", "The direction of the acceleration at constant speed."],
    ["Conical pendulum", "A mass on a string moving in a horizontal circle, so the string sweeps out a cone."],
  ],
  know: { title: "Worth knowing by heart", rows: [
    ["speed", "v = rω"],
    ["acceleration", "v²/r = rω²"],
    ["resultant force", "mv²/r = mrω²"],
    ["rev per minute to rad s⁻¹", "× 2π ÷ 60"],
    ["string of length l at angle θ", "r = l sin θ"],
    ["string or inside a track: full circle", "u² ≥ 5gr"],
    ["rod or wire: full circle", "u² > 4gr"],
  ], note: "u is the speed at the lowest point. There is no extra “centripetal force”: it is the name for the resultant." },
  jobsTitle: "Three jobs",
  jobs: [
    {
      name: "A flat horizontal circle",
      steps: ["Turn the speed into v or ω.", "Name the force pointing to the centre.", "Set it equal to mv²/r or mrω²."],
      example: ["0.5 kg on a string, r = 2 m, ω = 3 rad s⁻¹ on a smooth table.", "v = 6 m s⁻¹", "T = 0.5 × 2 × 3²", "T = 9 N"],
    },
    {
      name: "A string at an angle", level: "A level",
      steps: ["Vertically: the forces balance.", "Horizontally: resultant = mrω².", "Use r = l sin θ."],
      example: ["0.5 kg, l = 1 m, θ = 60° from the vertical.", "T cos 60° = 0.5g, so T = 9.8 N", "T sin 60° = 0.5 (sin 60°) ω²", "ω² = 19.6, ω ≈ 4.43 rad s⁻¹"],
    },
    {
      name: "A vertical circle", level: "A level",
      steps: ["Use energy to find the speed at the point.", "Then resolve towards the centre there.", "For “just completes” or “goes slack”, set T (or R) = 0."],
      example: ["0.5 kg on a 1 m string, 7 m s⁻¹ at the bottom.", "Top: v² = 7² − 4g = 9.8", "T + 0.5g = 0.5 × 9.8 ÷ 1", "T = 0 at the top: it only just gets round"],
    },
  ],
  signals: [
    ["“about to slip” or “greatest speed without skidding”", "Friction is at its largest (μR at A level)."],
    ["“the string is about to break”", "T is at its largest."],
    ["“leaves the surface”", "R = 0."],
    ["“goes slack”", "T = 0; after that it is a projectile."],
    ["“light rod”", "It can push as well as pull, so it only needs to keep moving at the top."],
    ["“smooth ring threaded on the string”", "Same tension on both sides."],
    ["a position vector in sin and cos", "Differentiate twice; the acceleration points back to the centre."],
  ],
  takeaways: [
    "Draw only real forces, then point the equation at the centre.",
    "The radius is the radius of the circle, not the length of the string.",
    "Vertical circle: energy for the speed, the radial equation for the force.",
    "Constant-acceleration formulae never work round a curve.",
  ],
};

export default glance;
