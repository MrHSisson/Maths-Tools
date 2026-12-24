// The wording of the Dimensional Analysis exam bank (dimExamBank.ts): at least ten hand-written ways of saying each thing, each a
// complete natural sentence, and the invented (simulated) settings. Nothing here does any maths.
// Invented settings are only ever fictional devices: a made-up law is never attached to a real thing a student might remember it for.

/** an invented object: "a hover drone", in a place that says it is invented */
export interface Gadget { where: string; thing: string }
export const GADGETS: Gadget[] = [
  { where: "In a video game", thing: "hover drone" },
  { where: "In a video game", thing: "grappling hook" },
  { where: "In a video game", thing: "glider cape" },
  { where: "In a video game", thing: "energy shield" },
  { where: "In a video game", thing: "jump pad" },
  { where: "In a computer simulation", thing: "plasma bolt" },
  { where: "In a computer simulation", thing: "robotic fish" },
  { where: "In a computer simulation", thing: "sand skimmer" },
  { where: "In a computer simulation", thing: "magnetic sled" },
  { where: "In a computer simulation", thing: "cargo pod" },
  { where: "In a science-fiction story", thing: "warp ring" },
  { where: "In a science-fiction story", thing: "solar kite" },
  { where: "In a science-fiction story", thing: "ion lantern" },
  { where: "In a science-fiction story", thing: "gravity anchor" },
  { where: "In a science-fiction story", thing: "mining laser" },
  { where: "In a fantasy game", thing: "levitation stone" },
  { where: "In a fantasy game", thing: "wind crystal" },
  { where: "In a fantasy game", thing: "enchanted catapult" },
  { where: "In a fantasy game", thing: "spinning rune disc" },
  { where: "In a robot-design game", thing: "climbing robot" },
  { where: "In a robot-design game", thing: "delivery crawler" },
  { where: "In a space-racing game", thing: "boost capsule" },
];

/** "hover drone" is "the drone" once it has been introduced */
export const shortName = (thing: string): string => thing.split(" ").pop()!;
export const aThing = (thing: string): string => `${/^[aeiou]/i.test(thing) ? "an" : "a"} ${thing}`;
/** who is using the object, to suit the setting */
export const userOf = (where: string): string => (/story/.test(where) ? "a crew relies on" : /simulation/.test(where) ? "the program models" : "a player uses");

/** what a quantity is, for an invented object: [symbol, phrase]. "#" stands for the object's name. */
export const TARGET_PHRASES: Record<string, [string, string]> = {
  time: ["t", "the recharge time $t$ of the #"],
  speed: ["v", "the top speed $v$ of the #"],
  acc: ["a", "the acceleration $a$ of the #"],
  len: ["d", "the range $d$ of the #"],
  force: ["F", "the resistance force $F$ on the #"],
  energy: ["E", "the energy $E$ released by the #"],
  power: ["P", "the power $P$ needed to drive the #"],
  press: ["p", "the pressure $p$ created by the #"],
  omega: ["ω", "the angular speed $\\omega$ of the #"],
  mom: ["p", "the momentum $p$ delivered by the #"],
};
export const FACTOR_PHRASES: Record<string, [string, string]> = {
  mass: ["m", "the mass $m$ of the #"],
  len: ["l", "the length $l$ of the #"],
  rad: ["r", "the radius $r$ of the #"],
  hgt: ["h", "the height $h$ from which the # is released"],
  time: ["τ", "the time $\\tau$ for which the # is charged"],
  speed: ["u", "the launch speed $u$ of the #"],
  acc: ["g", "the gravitational acceleration $g$ in that world"],
  area: ["A", "the surface area $A$ of the #"],
  vol: ["V", "the volume $V$ of the #"],
  dens: ["ρ", "the density $\\rho$ of the fluid around the #"],
  force: ["S", "the thrust force $S$ on the #"],
  energy: ["W", "the energy $W$ stored in the #"],
  power: ["Q", "the power $Q$ of the motor in the #"],
  press: ["q", "the pressure $q$ of the gas around the #"],
  omega: ["ω", "the angular speed $\\omega$ at which the # spins"],
  stiff: ["κ", "the stiffness $\\kappa$ of the spring inside the #"],
  visc: ["η", "the viscosity $\\eta$ of the fluid around the #"],
  surf: ["σ", "the surface tension $\\sigma$ of the liquid that the # rests on"],
};

type Slot = (a: string, b: string) => string;
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** (target, list): what depends on what */
export const DEPENDS: Slot[] = [
  (t, l) => `${cap(t)} is thought to depend on ${l}.`,
  (t, l) => `It is suggested that ${t} depends only on ${l}.`,
  (t, l) => `A student believes that ${t} depends on ${l}.`,
  (t, l) => `A model is needed for ${t}. The quantities thought to affect it are ${l}.`,
  (t, l) => `A designer wants a formula for ${t} and suspects that it involves ${l}.`,
  (t, l) => `Test runs show that ${t} changes with ${l}.`,
  (t, l) => `${cap(l)} are believed to be the only quantities that affect ${t}.`,
  (t, l) => `To predict ${t}, a programmer considers ${l}.`,
  (t, l) => `Priya is investigating ${t} and thinks that the only things that matter are ${l}.`,
  (t, l) => `${cap(t)} is to be modelled in terms of ${l}.`,
  (t, l) => `The rules state that ${t} is determined by ${l}.`,
  (t, l) => `Sam wants to predict ${t}, and decides that it must depend on ${l}.`,
];
/** (model, letters): the model, with k dimensionless */
export const MODEL: Slot[] = [
  (f, s) => `It is suggested that $${f}$, where $k$ is a dimensionless constant and ${s} are constants.`,
  (f, s) => `The proposed formula is $${f}$, where $k$ is a dimensionless constant and ${s} are constants.`,
  (f, s) => `A model of the form $${f}$ is proposed, in which $k$ has no dimensions and ${s} are constants.`,
  (f, s) => `The formula is assumed to be $${f}$. Here $k$ is a dimensionless constant, and ${s} are constants to be found.`,
  (f, s) => `Suppose that $${f}$, where ${s} are constants and $k$ is dimensionless.`,
  (f, s) => `One possible model is $${f}$, with $k$ a dimensionless constant and ${s} constants.`,
  (f, s) => `The relationship is modelled by $${f}$, where $k$ is a number with no dimensions and ${s} are constants.`,
  (f, s) => `This leads to the model $${f}$, where $k$, ${s} are constants and $k$ is dimensionless.`,
  (f, s) => `The formula takes the form $${f}$. The constant $k$ is dimensionless, and ${s} are also constants.`,
  (f, s) => `A first attempt at a formula is $${f}$, where $k$ is a dimensionless constant and ${s} are constants.`,
];
/** (letters): find the powers */
export const FIND: Array<(s: string) => string> = [
  (s) => `Use dimensional analysis to find the values of ${s}.`,
  (s) => `By considering dimensions, find ${s}.`,
  (s) => `Use dimensional analysis to determine ${s}.`,
  (s) => `Find the values of ${s} for which the formula is dimensionally consistent.`,
  (s) => `Determine ${s} so that the model is dimensionally consistent.`,
  (s) => `Using dimensions, work out the values of ${s}.`,
  (s) => `Hence find ${s} by dimensional analysis.`,
  (s) => `What values must ${s} take? Use dimensional analysis.`,
  (s) => `Use the dimensions of each quantity to find ${s}.`,
  (s) => `Find ${s}, showing your dimensional analysis clearly.`,
];
/** (what, symbol): state dimensions from knowledge */
export const STATE: Slot[] = [
  (n, s) => `State the dimensions of ${n} $${s}$.`,
  (n, s) => `Write down the dimensions of ${n} $${s}$.`,
  (n, s) => `What are the dimensions of ${n} $${s}$?`,
  (n, s) => `Give the dimensions of ${n} $${s}$ in terms of $M$, $L$ and $T$.`,
  (n, s) => `Express the dimensions of ${n} $${s}$ using $M$, $L$ and $T$.`,
  (n, s) => `State, in terms of $M$, $L$ and $T$, the dimensions of ${n} $${s}$.`,
  (n, s) => `Write ${n} $${s}$ in terms of the dimensions $M$, $L$ and $T$.`,
  (n, s) => `Determine the dimensions of ${n} $${s}$.`,
  (n, s) => `Find $[${s}]$, the dimensions of ${n}.`,
  (n, s) => `Before building a model, state the dimensions of ${n} $${s}$.`,
];
/** (symbol, dimensions): show that */
export const SHOW: Slot[] = [
  (s, d) => `Show that $${s}$ has dimensions $${d}$.`,
  (s, d) => `Show that the dimensions of $${s}$ are $${d}$.`,
  (s, d) => `Use dimensional analysis to show that $[${s}] = ${d}$.`,
  (s, d) => `Prove, using dimensions, that $${s}$ has dimensions $${d}$.`,
  (s, d) => `Verify that the dimensions of $${s}$ are $${d}$.`,
  (s, d) => `By considering dimensions, show that $[${s}] = ${d}$.`,
  (s, d) => `Explain, using dimensional analysis, why $${s}$ must have dimensions $${d}$.`,
  (s, d) => `Show clearly that $[${s}] = ${d}$.`,
  (s, d) => `Demonstrate that $${s}$ has the dimensions $${d}$.`,
  (s, d) => `Confirm, showing each step, that $[${s}] = ${d}$.`,
];
/** (symbol): find a constant's dimensions */
export const FIND_DIMS: Array<(s: string) => string> = [
  (s) => `Find the dimensions of $${s}$.`,
  (s) => `Use dimensional analysis to find the dimensions of $${s}$.`,
  (s) => `Determine the dimensions of $${s}$.`,
  (s) => `Work out the dimensions of $${s}$, giving your answer in terms of $M$, $L$ and $T$.`,
  (s) => `What are the dimensions of $${s}$?`,
  (s) => `By considering dimensions, find $[${s}]$.`,
  (s) => `For the formula to be consistent, what dimensions must $${s}$ have?`,
  (s) => `Deduce the dimensions of $${s}$.`,
  (s) => `Express $[${s}]$ in terms of $M$, $L$ and $T$.`,
  (s) => `Find, showing your reasoning, the dimensions of $${s}$.`,
];
/** (symbol) */
export const WHAT_IS: Array<(s: string) => string> = [
  (s) => `What does your answer to (a) tell you about $${s}$?`,
  (s) => `State what can be deduced about $${s}$ from your answer to (a).`,
  (s) => `What kind of quantity could $${s}$ be?`,
  (s) => `Suggest what $${s}$ represents.`,
  (s) => `Name a quantity that has the same dimensions as $${s}$.`,
  (s) => `Interpret your answer: what sort of quantity is $${s}$?`,
  (s) => `Which familiar quantity has the same dimensions as $${s}$?`,
  (s) => `Using part (a), describe the type of quantity that $${s}$ is.`,
  (s) => `Hence identify the kind of quantity represented by $${s}$.`,
  (s) => `What does this suggest that $${s}$ measures?`,
];
export const EXPLAIN_K: string[] = [
  "Explain what $[k] = 1$ means.",
  "The statement $[k] = 1$ is made about the constant $k$. What does it tell you?",
  "What is meant by $[k] = 1$?",
  "A textbook writes $[k] = 1$. Explain the meaning of this.",
  "Interpret the statement $[k] = 1$.",
  "State what $[k] = 1$ says about the constant $k$.",
  "In words, what does $[k] = 1$ tell you about $k$?",
  "Priya writes $[k] = 1$ in her working. Explain what she means.",
  "Describe the kind of constant for which $[k] = 1$.",
  "What can you conclude about $k$, given that $[k] = 1$?",
];
export const CONSISTENT: Array<(f: string) => string> = [
  (f) => `Use dimensional analysis to show that $${f}$ is dimensionally consistent. Fully justify your answer.`,
  (f) => `Show that the formula $${f}$ is dimensionally consistent. Fully justify your answer.`,
  (f) => `Verify, using dimensions, that $${f}$ is consistent. Show all your reasoning.`,
  (f) => `By considering the dimensions of each term, show that $${f}$ is dimensionally consistent.`,
  (f) => `A student writes $${f}$. Prove that the formula is dimensionally consistent.`,
  (f) => `Check that $${f}$ is dimensionally consistent, justifying each step.`,
  (f) => `Explain fully why the formula $${f}$ is dimensionally consistent.`,
  (f) => `Demonstrate that every term of $${f}$ has the same dimensions.`,
  (f) => `The formula $${f}$ has been proposed. Show that it is dimensionally consistent.`,
  (f) => `Confirm by dimensional analysis that $${f}$ could be correct. Justify your answer fully.`,
];
export const REJECT: string[] = [
  "By considering dimensions, explain which model should be rejected.",
  "Use dimensional analysis to decide which of the two models cannot be right. Give a reason.",
  "One of these models should be rejected. Which one, and why?",
  "Explain, using dimensions, which student is wrong.",
  "Which model is not supported by dimensional analysis? Justify your choice.",
  "Show that one of the two models must be rejected.",
  "Decide which suggestion to discard, using a dimensional argument.",
  "Only one of these models is worth keeping. Use dimensions to explain which.",
  "Determine, with a reason based on dimensions, which model to reject.",
  "Using dimensional analysis, explain which of the students should think again.",
];
export const CIRCLE_DIM: Array<(n: string) => string> = [
  (n) => `Circle the dimensions of ${n}.`,
  (n) => `Which of these are the dimensions of ${n}? Circle your answer.`,
  (n) => `Circle the correct dimensions for ${n}.`,
  (n) => `The dimensions of ${n} are one of the following. Circle your answer.`,
  (n) => `Identify the dimensions of ${n}. Circle your answer.`,
  (n) => `Which expression gives the dimensions of ${n}? Circle your answer.`,
  (n) => `Select the dimensions of ${n} by circling your answer.`,
  (n) => `One of these is correct for ${n}. Circle it.`,
  (n) => `In terms of $M$, $L$ and $T$, what are the dimensions of ${n}? Circle your answer.`,
  (n) => `From the list, circle the dimensions of ${n}.`,
];
export const CIRCLE_FORMULA: string[] = [
  "Circle the formula that is dimensionally consistent.",
  "Which one of these formulae is dimensionally consistent? Circle your answer.",
  "Only one of these formulae could be correct. Circle it.",
  "Circle the one formula whose terms have matching dimensions.",
  "Use dimensions to pick out the consistent formula. Circle your answer.",
  "Identify the dimensionally consistent formula. Circle your answer.",
  "Which formula passes a dimensional check? Circle your answer.",
  "Three of these formulae are dimensionally wrong. Circle the one that is not.",
  "Select the formula that is dimensionally consistent by circling it.",
  "A student has written four formulae. Circle the one that is dimensionally consistent.",
];
