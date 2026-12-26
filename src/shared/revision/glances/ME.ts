// Centres of mass and moments (Further Mechanics ME). Sources: specs/knowledge/reruns/ME.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Centres of mass and moments",
  idea: "A body's weight can be treated as acting at one point, its centre of mass. Find that point, and hanging, balancing, toppling and support forces all become questions about moments: force × perpendicular distance.",
  words: [
    ["Moment", "Turning effect about a point: force × perpendicular distance, in N m."],
    ["Couple", "Forces with no resultant but a moment, the same about every point."],
    ["Uniform", "Same density everywhere, so symmetry can be used."],
    ["Lamina", "A flat shape with no thickness."],
    ["Freely suspended", "Free to swing, so it settles with the centre of mass directly below the point."],
  ],
  know: { title: "Positions of centres of mass", rows: [
    ["particles", "x̄ = Σmx ÷ Σm"],
    ["uniform triangle lamina", "average of the corners"],
    ["semicircular lamina, from the centre", "4r/3π"],
    ["solid hemisphere, from the centre", "3r/8"],
    ["solid cone, from the base", "h/4"],
    ["lamina under y = f(x)", "x̄ = ∫xy dx ÷ ∫y dx"],
    ["solid of revolution", "x̄ = ∫xy² dx ÷ ∫y² dx"],
  ], note: "For a lamina, ȳ = ∫½y² dx ÷ ∫y dx. All are for uniform bodies." },
  jobsTitle: "Four jobs",
  jobs: [
    {
      name: "A composite shape, then hang it",
      steps: ["Split into simple parts.", "Take moments of the areas in each direction.", "Hanging: draw the line from the pivot to G and call it vertical."],
      example: ["An L: 6 × 2 along the bottom, 2 × 4 on its left end.", "G = (2.2, 2.2) from the bottom left corner", "Hung from the top left corner (0, 6): tan θ = 2.2 ÷ 3.8", "Left edge is 30.1° to the vertical"],
    },
    {
      name: "A solid by integration",
      steps: ["Write the volume integral ∫πy² dx.", "Write the moment integral ∫πxy² dx.", "Divide."],
      example: ["Rotate y = √x, 0 ≤ x ≤ 4, about the x-axis.", "volume = 8π", "moment = 64π/3", "x̄ = 8/3 from the origin"],
    },
    {
      name: "Toppling or sliding",
      steps: ["Sliding starts when friction = μR.", "Toppling starts when the reaction is at the edge.", "Find both, and see which comes first."],
      example: ["A uniform block 2 wide and 4 tall on a slope that is tilted.", "topples when tan α = 1 ÷ 2", "with μ = 0.4 it slides when tan α = 0.4", "It slides first"],
    },
    {
      name: "A body at rest",
      steps: ["Draw every force.", "Take moments where the unknown forces cross.", "Then resolve."],
      example: ["20 kg uniform 4 m beam on end supports, 10 kg at 1 m from A.", "About A: 4R = 20g(2) + 10g(1)", "R at B = 122.5 N", "R at A = 30g − 122.5 = 171.5 N"],
    },
  ],
  signals: [
    ["“uniform”", "The weight acts at the middle; symmetry gives one coordinate."],
    ["“smooth” contact", "Only a force at right angles to the surface."],
    ["“freely hinged”", "A force in any direction, but no moment at the hinge."],
    ["“on the point of toppling”", "The reaction acts at the edge."],
    ["“on the point of sliding”", "F = μR."],
    ["“state an assumption”", "Uniform, particle, rigid, light, or a lamina."],
  ],
  takeaways: [
    "Equilibrium needs both: no resultant force and no resultant moment.",
    "Moments need a named point, a direction and a perpendicular distance.",
    "A removed piece counts as negative mass.",
    "For the hanging angle, measure both distances from the pivot.",
  ],
};

export default glance;
