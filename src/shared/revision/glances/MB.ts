// Momentum and collisions (Further Mechanics MB). Sources: specs/knowledge/reruns/MB.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Momentum and collisions",
  idea: "Momentum is mass × velocity, so it has a direction. A force acting for a time (an impulse) changes it. When two bodies collide and nothing outside pushes them, their total momentum stays the same, and how bouncy the collision is gives a second equation.",
  words: [
    ["Momentum", "mv. Units N s or kg m s⁻¹."],
    ["Impulse", "The change in momentum that a force produces: I = mv − mu."],
    ["Coefficient of restitution, e", "Speed of separation ÷ speed of approach, from 0 to 1."],
    ["Coalesce", "Stick together and move as one body."],
    ["Smooth", "No friction, so a wall or sphere can only push at right angles to its surface."],
  ],
  know: { title: "Worth knowing by heart", rows: [
    ["constant force", "I = Ft"],
    ["changing force", "I = ∫F dt"],
    ["force–time graph", "I = area"],
    ["momentum", "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂"],
    ["restitution", "v₂ − v₁ = e(u₁ − u₂)"],
    ["off a fixed wall", "speed after = e × speed before"],
  ], note: "The restitution formula works when every velocity carries its sign." },
  jobsTitle: "Four jobs",
  jobs: [
    {
      name: "Bodies that stick together or split",
      steps: ["Choose a positive direction (or keep i and j).", "Total momentum before = total momentum after."],
      example: ["3 kg at 4 m s⁻¹ meets 2 kg at 1 m s⁻¹ head on; they coalesce.", "3(4) + 2(−1) = 5v", "v = 2 m s⁻¹, the way the 3 kg was going"],
    },
    {
      name: "A direct collision",
      steps: ["Draw before and after, with arrows.", "Write the momentum equation.", "Write the restitution equation.", "Solve them together."],
      example: ["2 kg at 5 m s⁻¹ hits 3 kg at rest, e = 0.5.", "10 = 2v₁ + 3v₂", "v₂ − v₁ = 2.5", "v₁ = 0.5 and v₂ = 3 m s⁻¹"],
    },
    {
      name: "A force that changes",
      steps: ["Integrate the force between the two times.", "Set it equal to mv − mu."],
      example: ["F = 6t² N acts for 0 ≤ t ≤ 2 on 2 kg moving at 1 m s⁻¹.", "I = ∫ 6t² dt = 16 N s", "16 = 2(v − 1)", "v = 9 m s⁻¹"],
    },
    {
      name: "Hitting a smooth wall at an angle", level: "A level",
      steps: ["Split the velocity along the wall and into the wall.", "Along the wall: unchanged.", "Into the wall: reversed and multiplied by e.", "Recombine."],
      example: ["10 m s⁻¹ with 8 along the wall and 6 into it, e = 0.5.", "After: 8 along, 3 away", "speed √73 ≈ 8.54 m s⁻¹ at 20.6° to the wall"],
    },
  ],
  signals: [
    ["“rebounds” or “reverses”", "The sign of the velocity changes, so the speeds add in mv − mu."],
    ["“perfectly elastic”", "e = 1: no kinetic energy is lost."],
    ["“they move together”", "One combined mass, e = 0."],
    ["“find the range of values of e”", "Turn the condition into an inequality, then keep 0 ≤ e ≤ 1."],
    ["“they collide again”", "The one behind must end up faster than the one in front."],
    ["“explain why the sphere may be modelled as a particle” or “smooth”", "Say what it lets you ignore: size, spin or friction."],
  ],
  takeaways: [
    "Impulse and momentum are vectors: decide the positive direction before writing anything.",
    "Momentum is kept in a collision between the bodies; kinetic energy usually is not.",
    "A wall is not free to move, so the ball's momentum alone is not conserved.",
    "Collisions come one at a time: finish one before starting the next.",
  ],
};

export default glance;
