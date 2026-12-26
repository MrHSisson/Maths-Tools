// Work, energy and power (Further Mechanics MC). Sources: specs/knowledge/reruns/MC.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Work, energy and power",
  idea: "Work is how energy moves in or out of a body. Keep account of the kinetic, gravitational and elastic energy, add what a driving force puts in, take off what friction or resistance removes, and you can find speeds and distances without knowing the time. Power is how fast that work is done.",
  words: [
    ["Work done", "Force × distance moved in the direction of the force, in joules."],
    ["Power", "Work done each second, in watts."],
    ["Natural length", "The length of a string or spring when nothing stretches it."],
    ["Modulus of elasticity, λ", "How stiff the material is, in newtons."],
    ["Taut / slack", "Stretched and pulling / loose, with no tension and no elastic energy."],
  ],
  know: { title: "Worth knowing by heart", rows: [
    ["work, constant force", "Fs (at an angle: Fs cos θ)"],
    ["work, changing force", "∫F dx"],
    ["kinetic energy", "½mv²"],
    ["gravitational energy", "mgh"],
    ["Hooke’s law", "T = λx/l = kx"],
    ["elastic energy", "λx²/2l = ½kx²"],
    ["power of a driving force", "P = Fv"],
  ], note: "x is the extension, not the length of the string." },
  jobsTitle: "Three jobs",
  jobs: [
    {
      name: "Energy without elastic",
      steps: ["Choose a start and an end.", "Write the energies at each.", "Add work put in; take off work against resistance.", "Solve."],
      example: ["From rest down a smooth slope, dropping 5 m.", "mg(5) = ½mv²", "v² = 98", "v ≈ 9.90 m s⁻¹"],
    },
    {
      name: "Vehicles and power",
      steps: ["Driving force = P ÷ v at that speed.", "Use resultant force = ma.", "At top speed a = 0, so the forces balance."],
      example: ["24 kW, resistance 800 N, mass 1200 kg.", "Top speed: 24000 ÷ v = 800, so v = 30 m s⁻¹", "At 20 m s⁻¹: 1200 − 800 = 1200a", "a ≈ 0.333 m s⁻²"],
    },
    {
      name: "Elastic strings and springs",
      steps: ["Find the extension at the start and the end.", "Include elastic energy at both.", "Friction acts over the distance moved, not the extension."],
      example: ["λ = 40 N, l = 2 m, stretched 1 m: T = 20 N, energy 10 J.", "0.5 kg released on a smooth table:", "10 = ½(0.5)v²", "v ≈ 6.32 m s⁻¹ as the string goes slack"],
    },
  ],
  signals: [
    ["“maximum speed”", "Acceleration is zero: the driving force balances resistance (and any weight down the slope)."],
    ["“greatest speed” on an elastic string", "Acceleration is zero: the tension balances the other forces. This is usually not the natural length."],
    ["“greatest extension” or “comes to rest”", "Speed is zero there."],
    ["“smooth”", "No friction term."],
    ["“constant speed up a slope”", "Driving force = resistance + mg sin θ."],
    ["“does it reach …?”", "Compare the energy it has with the energy it needs."],
    ["“state an assumption”", "Particle, light string, no air resistance, or a constant resistance, with its effect if asked."],
  ],
  takeaways: [
    "Energy needs no time and no constant acceleration, so use it on curves and with strings.",
    "A string only pulls; a spring can also push.",
    "Power changes the driving force as the speed changes: never reuse it at a new speed.",
    "Write the energy equation before putting numbers in, especially for a “show that”.",
  ],
};

export default glance;
